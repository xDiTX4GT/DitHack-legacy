from sqlalchemy import Column, Integer, String, Boolean, Date, Text, DateTime
from sqlalchemy.sql import func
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


class SaleLog(Base):
    """Tracks every license sale / transaction."""
    __tablename__ = "sale_logs"

    id = Column(Integer, primary_key=True, index=True)
    license_code = Column(String(100), index=True)
    owner = Column(String(100))
    amount = Column(Integer, default=0)          # amount in IDR (or your currency)
    payment_method = Column(String(50))          # "Transfer", "DANA", "OVO", "GoPay", etc.
    notes = Column(Text, nullable=True)
    created_at = Column(DateTime, server_default=func.now())


class UsageLog(Base):
    """Tracks every API call made through /quizizz and /kahoot."""
    __tablename__ = "usage_logs"

    id = Column(Integer, primary_key=True, index=True)
    license_code = Column(String(100), index=True)
    endpoint = Column(String(50))               # "quizizz" or "kahoot"
    pin = Column(String(200))
    status_code = Column(Integer, default=200)
    created_at = Column(DateTime, server_default=func.now())