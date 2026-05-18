import os
from datetime import datetime, date, timedelta
import requests
import json
from dotenv import load_dotenv
from fastapi import FastAPI, Depends, HTTPException, Header
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from fastapi.security import APIKeyHeader
from pydantic import BaseModel
from sqlalchemy.orm import Session
from sqladmin import Admin, ModelView
from sqladmin.authentication import AuthenticationBackend
from starlette.requests import Request
from starlette.middleware.trustedhost import TrustedHostMiddleware
from starlette.middleware.base import BaseHTTPMiddleware
from backend.database import SessionLocal, engine
from backend import models, schemas, crud
from backend.models import License, CacheQuizizz, CacheKahoot
load_dotenv()
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

API_KEY = os.getenv("API_KEY")
if not API_KEY:
    raise ValueError("API_KEY belum diset!")
ADMIN_USER = os.getenv("ADMIN_USER")
ADMIN_PASS = os.getenv("ADMIN_PASS")
if not ADMIN_USER or not ADMIN_PASS:
    raise ValueError("ADMIN_USER / ADMIN_PASS belum diset!")

api_key_header = APIKeyHeader(name="x-api-key")

models.Base.metadata.create_all(bind=engine)

class AdminAuth(AuthenticationBackend):
    async def login(self, request: Request) -> bool:
        form = await request.form()
        username = form.get("username")
        password = form.get("password")

        if username == ADMIN_USER and password == ADMIN_PASS:
            request.session.update({"user": username})
            return True
        return False

    async def logout(self, request: Request) -> bool:
        request.session.clear()
        return True

    async def authenticate(self, request: Request):
        return request.session.get("user")


def verify_api_key(x_api_key: str = Depends(api_key_header)):
    if x_api_key != API_KEY:
        raise HTTPException(status_code=403, detail="Unauthorized")
    
def get_license_status(lic):
    expiry = lic.expired
    now = date.today()

    if not lic.active:
        return "TIDAK AKTIF"
    elif expiry <= now:
        return "EXPIRED"
    return "AKTIF"

app = FastAPI(
    docs_url=None,     
    redoc_url=None,    
    openapi_url=None
)

ADMIN_BASE_PATH = os.getenv("ADMIN_BASE_PATH", "/admin")
ADMIN_SECRET = os.getenv("ADMIN_SECRET")

if not ADMIN_SECRET:
    raise ValueError("ADMIN_SECRET belum diset di environment!")

admin = Admin(
    app,
    engine,
    base_url=ADMIN_BASE_PATH,
    authentication_backend=AdminAuth(secret_key=ADMIN_SECRET)
)

class LicenseAdmin(ModelView, model=License):
    column_list = [License.code, License.owner, License.expired, License.active]
    name = "License"
    name_plural = "Licenses"

admin.add_view(LicenseAdmin)

class ProxyHeadersMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        if request.headers.get("x-forwarded-proto") == "https":
            request.scope["scheme"] = "https"
        response = await call_next(request)
        return response

app.add_middleware(ProxyHeadersMiddleware)
app.add_middleware(
    TrustedHostMiddleware, allowed_hosts=["*"]
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/")
def root():
    return FileResponse(os.path.join(BASE_DIR, "..", "frontend", "public", "api.html"))

@app.get("/favicon.ico")
def favicon():
    return FileResponse(os.path.join(BASE_DIR, "..", "frontend", "src", "ico", "favicon.ico"))

@app.get("/check/{token}", response_model=schemas.LicenseResponse)
def check_token(token: str, db: Session = Depends(get_db)):
    lic = crud.get_license(db, token)

    if not lic:
        raise HTTPException(status_code=404, detail="Token tidak valid")

    status = get_license_status(lic)

    return {
        "code": lic.code,
        "owner": lic.owner,
        "expired": lic.expired,
        "active": lic.active,
        "status": status
    }

@app.get("/api/admin/licenses")
def get_all(
    db: Session = Depends(get_db),
    _: str = Depends(verify_api_key)
):
    return crud.get_all_licenses(db)


class LicenseCreate(BaseModel):
    code: str
    owner: str
    expired: str
    active: bool

@app.post("/api/admin/create")
def create_license(
    data: LicenseCreate,
    db: Session = Depends(get_db),
    _: str = Depends(verify_api_key)
):
    existing = db.query(License).filter(License.code == data.code).first()
    if existing:
        raise HTTPException(status_code=400, detail="License sudah ada")
    

    lic = License(
        code=data.code,
        owner=data.owner,
        expired=datetime.strptime(data.expired, "%Y-%m-%d").date(),
        active=data.active
    )

    db.add(lic)
    db.commit()
    db.refresh(lic)

    return {"msg": "License berhasil ditambahkan"}

@app.delete("/api/admin/delete/{code}")
def delete_license(
    code: str,
    db: Session = Depends(get_db),
    _: str = Depends(verify_api_key)
):

    lic = db.query(License).filter(License.code == code).first()

    if not lic:
        raise HTTPException(status_code=404, detail="License tidak ditemukan")

    db.delete(lic)
    db.commit()

    return {"msg": "License dihapus"}

@app.put("/api/admin/update/{code}")
def update_license(
    code: str,
    data: LicenseCreate,
    db: Session = Depends(get_db),
    _: str = Depends(verify_api_key)
):

    lic = db.query(License).filter(License.code == code).first()

    if not lic:
        raise HTTPException(status_code=404, detail="License tidak ditemukan")

    lic.owner = data.owner
    lic.expired = datetime.strptime(data.expired, "%Y-%m-%d").date()
    lic.active = data.active

    db.commit()

    return {"msg": "License diupdate"}

cookie_token = os.getenv("CHEATNETWORK_TOKEN")
test_token = os.getenv("TEST_TOKEN")

CACHE_DURATION = 999999999

@app.get("/quizizz")
def proxy_quizizz(
    pin: str,
    authorization: str = Header(None),
    db: Session = Depends(get_db)
):
    if not authorization:
        raise HTTPException(status_code=401, detail="Unauthorized")

    token = authorization.replace("Bearer ", "")

    lic = crud.get_license(db, token)
    if not lic:
        raise HTTPException(status_code=404, detail="Token tidak valid")

    status = get_license_status(lic)
    if status != "AKTIF":
        raise HTTPException(
            status_code=403,
            detail="Token tidak aktif / expired"
        )

    cached = db.query(CacheQuizizz).filter(
        CacheQuizizz.pin == pin
    ).first()

    if cached:
        age = datetime.utcnow() - cached.updated_at
        if age < timedelta(seconds=CACHE_DURATION):
            return json.loads(cached.response_data)

    try:
        headers = {
            "Cookie": f"token={cookie_token}",
        }

        res = requests.get(
            f"https://api.cheatnetwork.eu/quizizz/{pin}/answers",
            headers=headers,
            timeout=(5, 15)
        )

        res.raise_for_status()
        data = res.json()

        if cached:
            cached.response_data = json.dumps(data)
            cached.updated_at = datetime.utcnow()
        else:
            new_cache = CacheQuizizz(
                pin=pin,
                response_data=json.dumps(data),
                updated_at=datetime.utcnow()
            )
            db.add(new_cache)

        db.commit()

        return data

    except requests.RequestException as e:
        raise HTTPException(
            status_code=500,
            detail=f"Gagal ambil data: {str(e)}"
        )


@app.get("/kahoot")
def proxy_kahoot(
    link: str,
    authorization: str = Header(None),
    db: Session = Depends(get_db)
):
    if not authorization:
        raise HTTPException(status_code=401, detail="Unauthorized")

    token = authorization.replace("Bearer ", "")
    lic = crud.get_license(db, token)

    if not lic:
        raise HTTPException(status_code=404, detail="Token tidak valid")

    status = get_license_status(lic)
    if status != "AKTIF":
        raise HTTPException(
            status_code=403,
            detail="Token tidak aktif / expired"
        )

    cached = db.query(CacheKahoot).filter(
        CacheKahoot.pin == link
    ).first()

    if cached:
        age = datetime.utcnow() - cached.updated_at
        if age < timedelta(seconds=CACHE_DURATION):
            return json.loads(cached.response_data)

    try:
        headers = {
            "Cookie": f"token={cookie_token}",
        }

        res = requests.get(
            f"https://api.cheatnetwork.eu/kahoot/{link}/answers",
            headers=headers,
            timeout=(5, 15)
        )

        res.raise_for_status()
        data = res.json()

        if cached:
            cached.response_data = json.dumps(data)
            cached.updated_at = datetime.utcnow()
        else:
            new_cache = CacheKahoot(
                pin=link,
                response_data=json.dumps(data),
                updated_at=datetime.utcnow()
            )
            db.add(new_cache)

        db.commit()

        return data

    except requests.RequestException as e:
        raise HTTPException(
            status_code=500,
            detail=f"Gagal ambil data: {str(e)}"
        )
    
@app.get("/status")
def status():
    try:
        headers = {
            "Authorization": f"Bearer {test_token}",
        }

        res = requests.get(
            "https://api-dithack.up.railway.app/quizizz?pin=56954785",
            headers=headers,
            timeout=5
        )
        return {"ok": res.status_code == 200}
    except:
        return {"ok": False}