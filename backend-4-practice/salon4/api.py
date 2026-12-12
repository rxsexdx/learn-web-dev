from pathlib import Path
import os
from fastapi import FastAPI, HTTPException
from sqlalchemy import select,func
from .database import Base,make_database
from .models import Master,Category,Service
from .schemas import ServiceCreate

def service_dict(s):
    return {'id':s.id,'categoryId':s.category_id,'title':s.title,'desc':s.description,'duration':s.duration,'price':float(s.price)}

def create_app(database_url: str | None = None):
    url=database_url or os.environ.get('SALON4_DATABASE_URL') or 'sqlite:///'+str(Path(__file__).resolve().parents[1]/'salon.db')
    engine,Session=make_database(url)
    Base.metadata.create_all(engine)
    with Session.begin() as session:
        for ident,name in enumerate(['Стрижки и укладки','Маникюр и педикюр','Брови и ресницы','Спа-процедуры'],1):
            if session.get(Category,ident) is None:session.add(Category(id=ident,name=name))
        if session.get(Master,1) is None:session.add(Master(id=1,name='Анна',specialization='Парикмахер'))
        if session.get(Master,2) is None:session.add(Master(id=2,name='Мария',specialization='Визажист'))
    app=FastAPI(title='ЛИНИЯ — услуги с валидацией',version='1.0.0')
    app.state.engine=engine
    def category_dict(c,session):
        count=session.scalar(select(func.count(Service.id)).where(Service.category_id==c.id))
        return {'id':c.id,'name':c.name,'servicesCount':count}
    @app.get('/categories')
    def list_categories():
        with Session() as session:return [category_dict(c,session) for c in session.scalars(select(Category).order_by(Category.id))]
    @app.get('/categories/{category_id}')
    def get_category(category_id:int):
        with Session() as session:
            c=session.get(Category,category_id)
            if c is None:raise HTTPException(404,'Category not found')
            return category_dict(c,session)

    @app.get('/masters')
    def list_masters(specialization: str | None = None):
        with Session() as session:
            query=select(Master).order_by(Master.id)
            if specialization is not None:
                query=query.where(Master.specialization==specialization)
            return [{'id':m.id,'name':m.name,'specialization':m.specialization} for m in session.scalars(query)]

    @app.get('/masters/{master_id}')
    def get_master(master_id: int):
        with Session() as session:
            master=session.get(Master,master_id)
            if master is None:
                raise HTTPException(status_code=404,detail='Master not found')
            return {'id':master.id,'name':master.name,'specialization':master.specialization}

    @app.get('/services')
    def list_services():
        with Session() as session:return [service_dict(s) for s in session.scalars(select(Service).order_by(Service.id))]
    @app.post('/services',status_code=201)
    def create_service(payload:ServiceCreate):
        with Session.begin() as session:
            if session.get(Category,payload.categoryId) is None:
                raise HTTPException(404,'Category not found')
            service=Service(category_id=payload.categoryId,title=payload.title,description=payload.desc,duration=payload.duration,price=payload.price)
            session.add(service)
            session.flush()
            return service_dict(service)
    return app
app=create_app()
