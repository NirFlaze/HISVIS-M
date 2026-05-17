from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import schemas, crud
from database import SessionLocal
from sqlalchemy import text

router = APIRouter(prefix="/events", tags=["events"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/", response_model=List[schemas.Event])
def read_events(db: Session = Depends(get_db)):
    return crud.get_events(db)

@router.get("/{event_id}", response_model=schemas.Event)
def read_event(event_id: int, db: Session = Depends(get_db)):
    event = crud.get_event(db, event_id)
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    return event

@router.get("/{event_id}/details")
def read_event_details(event_id: int, db: Session = Depends(get_db)):
    event = db.execute(text("""
        SELECT id, war_id, name, description, event_date,
        info_1, info_2, info_3, info_4, info_5, image_1, image_2, image_3, image_4, image_5,
        source_1, source_2, source_3, source_4, source_5, end_event_date, image_event,
        title_1, title_2, title_3, title_4, title_5
        FROM events
        WHERE id = :event_id
    """), {"event_id": event_id}).fetchone()

    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    return {
        "event": {
            "id": event.id,
            "war_id": event.war_id,
            "name": event.name,
            "description": event.description,
            "event_date": event.event_date,
            "info_1": event.info_1,
            "info_2": event.info_2,
            "info_3": event.info_3,
            "info_4": event.info_4,
            "info_5": event.info_5,
            "image_1": event.image_1,
            "image_2": event.image_2,
            "image_3": event.image_3,
            "image_4": event.image_4,
            "image_5": event.image_5,
            "source_1": event.source_1,
            "source_2": event.source_2,
            "source_3": event.source_3,
            "source_4": event.source_4,
            "source_5": event.source_5,
            "end_event_date": event.end_event_date,
            "image_event": event.image_event,
            "title_1": event.title_1,
            "title_2": event.title_2,
            "title_3": event.title_3,
            "title_4": event.title_4,
            "title_5": event.title_5
        }
    }