from pathlib import Path
import os
from fastapi import FastAPI, HTTPException
from sqlalchemy import select
from .database import Base,make_database
from .models import Master
CATEGORIES = [
    {'id':1,'name':'Стрижки и укладки','servicesCount':5},
    {'id':2,'name':'Маникюр и педикюр','servicesCount':5},
    {'id':3,'name':'Брови и ресницы','servicesCount':4},
    {'id':4,'name':'Спа-процедуры','servicesCount':4},
]

def create_app(database_url: str | None = None):
    url=database_url or os.environ.get('SALON3_DATABASE_URL') or 'sqlite:///'+str(Path(__file__).resolve().parents[1]/'salon.db')
    engine,Session=make_database(url)
    Base.metadata.create_all(engine)
    with Session.begin() as session:
        if session.get(Master,1) is None:session.add(Master(id=1,name='Анна',specialization='Парикмахер'))
        if session.get(Master,2) is None:session.add(Master(id=2,name='Мария',specialization='Визажист'))
    app=FastAPI(title='ЛИНИЯ — мастера',version='1.0.0')
    app.state.engine=engine
    @app.get('/categories')
    def list_categories():return CATEGORIES
    @app.get('/categories/{category_id}')
    def get_category(category_id:int):
        result=next((c for c in CATEGORIES if c['id']==category_id),None)
        if result is None:raise HTTPException(404,'Category not found')
        return result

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

    return app
app=create_app()
