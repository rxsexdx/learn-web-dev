from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker

class Base(DeclarativeBase):
    pass

def make_database(url: str):
    engine = create_engine(url,connect_args={'check_same_thread':False} if url.startswith('sqlite') else {})
    return engine, sessionmaker(bind=engine,expire_on_commit=False)
