from pathlib import Path
import sys,importlib.util,os
import pytest
from fastapi.testclient import TestClient

ROOT=Path(__file__).resolve().parents[1]
sys.path[:0]=[str(ROOT/'backend-3-practice'),str(ROOT/'backend-4-practice')]
def load(name,path):
    spec=importlib.util.spec_from_file_location(name,path);mod=importlib.util.module_from_spec(spec);sys.modules[name]=mod;spec.loader.exec_module(mod);return mod
b1=load('booking1',ROOT/'backend-1-practice/main.py')
b2=load('categories2',ROOT/'backend-2-practice/main.py')

@pytest.fixture
def tmp_path():
    # Default-permission workspace directory also works in restricted Windows sessions.
    import uuid
    result=ROOT/'tests'/'.test-data'/uuid.uuid4().hex
    result.mkdir(parents=True,exist_ok=True)
    return result

@pytest.fixture(autouse=True)
def clear_appointments():b1.appointments.clear()

@pytest.mark.parametrize('time,valid',[('07:59',False),('08:00',True),('20:00',True),('20:01',False),('00:00',False),('25:00',False),('8:00',False)])
def test_appointment_working_hours(time,valid):
    result=b1.create_appointment('Иванова А.А.',1,1,time)
    assert isinstance(result,b1.Appoinment)==valid
    assert len(b1.appointments)==int(valid)

def test_appointment_invalid_and_conflicts():
    for name,master,service in [('',1,1),('   ',1,1),('Иван',99,1),('Иван',1,99)]:assert b1.create_appointment(name,master,service,'10:00') is None
    assert b1.create_appointment('Иван',1,1,'10:00')
    assert b1.create_appointment('Пётр',1,2,'10:00') is None
    assert b1.create_appointment('Пётр',2,1,'10:00')
    assert len(b1.appointments)==2

def test_categories_api():
    with TestClient(b2.app) as c:
        assert c.get('/categories').status_code==200
        assert [x['servicesCount'] for x in c.get('/categories').json()]==[5,5,4,4]
        assert c.get('/categories/3').json()['name']=='Брови и ресницы'
        assert c.get('/categories/999').status_code==404

def test_masters_persist_filter_not_found(tmp_path,monkeypatch):
    url='sqlite:///'+str(tmp_path/'masters.db')
    monkeypatch.setenv('SALON3_DATABASE_URL',url)
    from salon3.api import create_app
    app=create_app(url)
    with TestClient(app) as c:
        assert len(c.get('/masters').json())==2
        filtered=c.get('/masters',params={'specialization':'Парикмахер'}).json()
        assert len(filtered)==1 and filtered[0]['name']=='Анна'
        assert c.get('/masters/1').json()['specialization']=='Парикмахер'
        assert c.get('/masters/999').status_code==404
    with TestClient(create_app(url)) as c:assert len(c.get('/masters').json())==2

@pytest.fixture
def service_client(tmp_path,monkeypatch):
    url='sqlite:///'+str(tmp_path/'services.db');monkeypatch.setenv('SALON4_DATABASE_URL',url)
    from salon4.api import create_app
    with TestClient(create_app(url)) as c:yield c

VALID={'categoryId':3,'title':'Наращивание ресниц','desc':'Огромные ресницы уже через 30 минут','duration':30,'price':1500.00}
def test_service_creation_persist(service_client):
    c=service_client;r=c.post('/services',json=VALID);assert r.status_code==201
    assert r.json()['id']==1 and r.json()['price']==1500
    assert len(c.get('/services').json())==1
    assert c.get('/categories/3').json()['servicesCount']==1

@pytest.mark.parametrize('field,value',[('price','бесплатно'),('price',0),('price',-1500),('duration',0),('duration',29),('duration',181),('duration',30.5),('title',''),('title',' '*3),('desc',''),('title','а'*101),('desc','б'*101),('categoryId',0)])
def test_service_validation_rejects_without_write(service_client,field,value):
    assert service_client.post('/services',json={**VALID,field:value}).status_code==422
    assert service_client.get('/services').json()==[]

@pytest.mark.parametrize('duration',[30,180])
def test_service_duration_boundaries(service_client,duration):
    assert service_client.post('/services',json={**VALID,'duration':duration}).status_code==201

def test_service_unknown_category(service_client):
    assert service_client.post('/services',json={**VALID,'categoryId':999}).status_code==404
    assert service_client.get('/services').json()==[]

def test_service_survives_app_restart(tmp_path,monkeypatch):
    url='sqlite:///'+str(tmp_path/'persist.db');monkeypatch.setenv('SALON4_DATABASE_URL',url)
    from salon4.api import create_app
    with TestClient(create_app(url)) as c:assert c.post('/services',json=VALID).status_code==201
    with TestClient(create_app(url)) as c:
        assert c.get('/services').json()[0]['title']==VALID['title']
        assert c.get('/categories/3').json()['servicesCount']==1
