from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import schemas, crud, json
from database import SessionLocal
from sqlalchemy import text

router = APIRouter(prefix="/fronts", tags=["fronts"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/", response_model=List[schemas.Front])
def read_wars(db: Session = Depends(get_db)):
    return crud.get_fronts(db)

@router.get("/{front_id}", response_model=schemas.Front)
def read_front(front_id: int, db: Session = Depends(get_db)):
    front = crud.get_front(db, front_id)
    if not front:
        raise HTTPException(status_code=404, detail="Front not found")
    return front

@router.get("/{front_id}/keyframes")
def front_keyframes(front_id: int, until: str = None, db: Session = Depends(get_db)):
    if until:
        rows = db.execute(text("""
            SELECT id, front_id, key_date, ST_AsGeoJSON(geom) AS geojson
            FROM front_keyframes
            WHERE front_id = :f AND key_date <= :until
            ORDER BY key_date
        """), {"f": front_id, "until": until}).fetchall()
    else:
        rows = db.execute(text("""
            SELECT id, front_id, key_date, ST_AsGeoJSON(geom) AS geojson
            FROM front_keyframes
            WHERE front_id = :f
            ORDER BY key_date
        """), {"f": front_id}).fetchall()

    features = []
    for r in rows:
        features.append({
            "type": "Feature",
            "properties": {"id": r.id, "front_id": r.front_id, "date": str(r.key_date)},
            "geometry": json.loads(r.geojson)
        })
    return {"type": "FeatureCollection", "features": features}