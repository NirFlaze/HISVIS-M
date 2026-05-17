from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import schemas, crud
from database import SessionLocal
from sqlalchemy import text

router = APIRouter(prefix="/technologies", tags=["technologies"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/", response_model=List[schemas.Technology])
def read_wars(db: Session = Depends(get_db)):
    return crud.get_technologies(db)

@router.get("/{technology_id}", response_model=schemas.Technology)
def read_technology(technology_id: int, db: Session = Depends(get_db)):
    technology = crud.get_technology(db, technology_id)
    if not technology:
        raise HTTPException(status_code=404, detail="Technology not found")
    return technology

@router.get("/{technology_id}/details")
def read_technology_details(technology_id: int, db: Session = Depends(get_db)):
    technology = db.execute(text("""
        SELECT id, name, description, invented_by, first_used,
        info_1, info_2, info_3, info_4, info_5, image_1, image_2, image_3, image_4, image_5,
        source_1, source_2, source_3, source_4, source_5
        FROM technologies
        WHERE id = :technology_id
    """), {"technology_id": technology_id}).fetchone()

    if not technology:
        raise HTTPException(status_code=404, detail="Technology not found")

    return {
        "technology": {
            "id": technology.id,
            "name": technology.name,
            "description": technology.description,
            "invented_by": technology.invented_by,
            "first_used": technology.first_used,
            "info_1": technology.info_1,
            "info_2": technology.info_2,
            "info_3": technology.info_3,
            "info_4": technology.info_4,
            "info_5": technology.info_5,
            "image_1": technology.image_1,
            "image_2": technology.image_2,
            "image_3": technology.image_3,
            "image_4": technology.image_4,
            "image_5": technology.image_5,
            "source_1": technology.source_1,
            "source_2": technology.source_2,
            "source_3": technology.source_3,
            "source_4": technology.source_4,
            "source_5": technology.source_5
        }
    }