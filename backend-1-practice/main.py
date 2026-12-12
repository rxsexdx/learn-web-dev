"""Задание 1: объект записи и проверка рабочего времени."""
from dataclasses import dataclass
from datetime import datetime
import re

@dataclass(frozen=True)
class Master:
    master_id: int
    name: str

@dataclass(frozen=True)
class Service:
    service_id: int
    title: str

@dataclass(frozen=True)
class Appoinment:
    # Написание Appoinment сохранено из условия задания.
    id: int
    client_name: str
    master_id: int
    service_id: int
    time: str

Appointment = Appoinment
masters = [Master(1, 'Анна'), Master(2, 'Мария')]
services = [Service(1, 'Стрижка'), Service(2, 'Укладка')]
appointments: list[Appoinment] = []

def get_master(master_id: int) -> Master | None:
    return next((m for m in masters if m.master_id == master_id), None)

def get_service(service_id: int) -> Service | None:
    return next((s for s in services if s.service_id == service_id), None)

def create_appointment(client_name: str, master_id: int, service_id: int,
                       time: str) -> Appoinment | None:
    if not isinstance(client_name, str) or not client_name.strip():
        return None
    if type(master_id) is not int or type(service_id) is not int:
        return None
    if get_master(master_id) is None or get_service(service_id) is None:
        return None
    if not isinstance(time, str) or not re.fullmatch(r'\d{2}:\d{2}', time):
        return None
    try:
        parsed = datetime.strptime(time, '%H:%M').time()
    except ValueError:
        return None
    if not datetime.strptime('08:00','%H:%M').time() <= parsed <= datetime.strptime('20:00','%H:%M').time():
        return None
    if any(a.master_id == master_id and a.time == time for a in appointments):
        return None
    result = Appoinment(len(appointments)+1, client_name.strip(), master_id, service_id, time)
    appointments.append(result)
    return result

if __name__ == '__main__':
    create_appointment('Иванова А.А.',1,1,'10:00')
    create_appointment('Петрова А.А.',1,1,'11:00')
    print('Список записей:')
    for appointment in appointments:
        print(appointment.client_name, appointment.time)
    print('Пустое имя:',create_appointment('',1,1,'12:00'))
    print('Нерабочее время:',create_appointment('Сидорова А.А.',1,1,'00:00'))
