from sqlalchemy.orm import Mapped, mapped_column
from sqlalchemy import String
from .database import Base

class Master(Base):
    __tablename__ = 'masters'
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(100),nullable=False)
    specialization: Mapped[str] = mapped_column(String(100),nullable=False)

from decimal import Decimal
from sqlalchemy import ForeignKey, Numeric

class Category(Base):
    __tablename__ = 'categories'
    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(String(100),nullable=False)

class Service(Base):
    __tablename__ = 'services'
    id: Mapped[int] = mapped_column(primary_key=True)
    category_id: Mapped[int] = mapped_column(ForeignKey('categories.id'),nullable=False)
    title: Mapped[str] = mapped_column(String(100),nullable=False)
    description: Mapped[str] = mapped_column(String(100),nullable=False)
    duration: Mapped[int] = mapped_column(nullable=False)
    price: Mapped[Decimal] = mapped_column(Numeric(12,2),nullable=False)
