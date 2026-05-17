from sqlalchemy.orm import Session
import models

def get_wars(db: Session):
    return db.query(models.War).all()

def get_war(db: Session, war_id: int):
    return db.query(models.War).filter(models.War.id == war_id).first()

def get_events(db: Session):
    return db.query(models.Event).all()

def get_event(db: Session, event_id: int):
    return db.query(models.Event).filter(models.Event.id == event_id).first()

def get_persons(db: Session):
    return db.query(models.Person).all()

def get_person(db: Session, person_id: int):
    return db.query(models.Person).filter(models.Person.id == person_id).first()

def get_technologies(db: Session):
    return db.query(models.Technology).all()

def get_technology(db: Session, technology_id: int):
    return db.query(models.Technology).filter(models.Technology.id == technology_id).first()

def get_fronts(db: Session):
    return db.query(models.Front).all()

def get_front(db: Session, front_id: int):
    return db.query(models.Front).filter(models.Front.id == front_id).first()

def get_fronts_by_war(db: Session, war_id: int):
    return db.query(models.Front).filter(models.Front.war_id == war_id).all()

def get_events_by_war(db: Session, war_id: int):
    return db.query(models.Event).filter(models.Event.war_id == war_id).all()