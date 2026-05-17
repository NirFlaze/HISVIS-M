from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import schemas, crud
from database import SessionLocal
from sqlalchemy import text

router = APIRouter(prefix="/persons", tags=["persons"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/", response_model=List[schemas.Person])
def read_persons(db: Session = Depends(get_db)):
    return crud.get_persons(db)

@router.get("/{person_id}", response_model=schemas.Person)
def read_person(person_id: int, db: Session = Depends(get_db)):
    person = crud.get_person(db, person_id)
    if not person:
        raise HTTPException(status_code=404, detail="Person not found")
    return person

@router.get("/{person_id}/details")
def read_person_details(person_id: int, db: Session = Depends(get_db)):
    person = db.execute(text("""
        SELECT id, name, country_id, role, biography, birth_year, death_year,
        info_1, info_2, info_3, info_4, info_5, image_1, image_2, image_3, image_4, image_5,
        source_1, source_2, source_3, source_4, source_5
        FROM persons
        WHERE id = :person_id
    """), {"person_id": person_id}).fetchone()

    if not person:
        raise HTTPException(status_code=404, detail="Person not found")

    return {
        "person": {
            "id": person.id,
            "name": person.name,
            "country_id": person.country_id,
            "role": person.role,
            "biography": person.biography,
            "birth_year": person.birth_year,
            "death_year": person.death_year,
            "info_1": person.info_1,
            "info_2": person.info_2,
            "info_3": person.info_3,
            "info_4": person.info_4,
            "info_5": person.info_5,
            "image_1": person.image_1,
            "image_2": person.image_2,
            "image_3": person.image_3,
            "image_4": person.image_4,
            "image_5": person.image_5,
            "source_1": person.source_1,
            "source_2": person.source_2,
            "source_3": person.source_3,
            "source_4": person.source_4,
            "source_5": person.source_5
        }
    }