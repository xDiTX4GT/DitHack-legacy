from sqlalchemy import Column, Integer, String, Boolean, Date, Text, DateTime
from backend.database import Base

class License(Base):
    __tablename__ = "licenses"

    id = Column(Integer, primary_key=True, index=True)
    code = Column(String(100), unique=True, index=True)
    owner = Column(String(100))
    expired = Column(Date)
    active = Column(Boolean)

class CacheQuizizz(Base):
    __tablename__ = "CacheQuizizz"

    id = Column(Integer, primary_key=True, index=True)
    pin = Column(String, unique=True, index=True)
    response_data = Column(Text)
    updated_at = Column(DateTime)

class CacheKahoot(Base):
    __tablename__ = "CacheKahoot"

    id = Column(Integer, primary_key=True, index=True)
    pin = Column(String, unique=True, index=True)
    response_data = Column(Text)
    updated_at = Column(DateTime)