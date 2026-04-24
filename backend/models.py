from sqlalchemy import Column, Integer, String, Boolean, Date
from backend.database import Base

class License(Base):
    __tablename__ = "licenses"

    id = Column(Integer, primary_key=True, index=True)
    code = Column(String(100), unique=True, index=True)
    owner = Column(String(100))
    expired = Column(Date)
    active = Column(Boolean)