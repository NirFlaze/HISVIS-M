from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import schemas, crud, json
from database import SessionLocal
from sqlalchemy import text

router = APIRouter(prefix="/wars", tags=["wars"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/", response_model=List[schemas.War])
def read_wars(db: Session = Depends(get_db)):
    return crud.get_wars(db)

@router.get("/{war_id}", response_model=schemas.War)
def read_war(war_id: int, db: Session = Depends(get_db)):
    war = crud.get_war(db, war_id)
    if not war:
        raise HTTPException(status_code=404, detail="War not found")
    return war

@router.get("/{war_id}/fronts", response_model=List[schemas.Front])
def read_fronts(war_id: int, db: Session = Depends(get_db)):
    fronts = crud.get_fronts_by_war(db, war_id)
    if not fronts:
        raise HTTPException(status_code=404, detail="Fronts not found")
    return fronts

@router.get("/{war_id}/events")
def read_events(war_id: int, db: Session = Depends(get_db)):
    rows = db.execute(text("""
        SELECT id, war_id, title, description, event_date
        FROM events
        WHERE war_id = :war_id
        ORDER BY event_date
    """), {"war_id": war_id}).fetchall()

    if not rows:
        raise HTTPException(status_code=404, detail="Events not found")

    result = []
    for r in rows:
        result.append({
            "id": r.id,
            "war_id": r.war_id,
            "title": r.title,
            "description": r.description,
            "event_date": r.event_date,
        })
    return result

@router.get("/{war_id}/battles")
def read_battles(war_id: int, db: Session = Depends(get_db)):
    rows = db.execute(text("""
        SELECT b.id, b.event_id, b.name, b.description, b.result, b.attackers, b.defenders,
        ST_AsGeoJSON(b.location) AS geometry, e.event_date, b.members_att, b.members_def,
        b.casualties_att, b.casualties_def
        FROM battles b
        JOIN events e ON b.event_id = e.id
        WHERE e.war_id = :war_id
        ORDER BY e.event_date
    """), {"war_id": war_id}).fetchall()

    features = []
    for r in rows:
        features.append({
            "type": "Feature",
            "properties": {
                "id": r.id,
                "event_id": r.event_id,
                "name": r.name,
                "description": r.description,
                "result": r.result,
                "attackers": r.attackers,
                "defenders": r.defenders,
                "date": str(r.event_date),
                "members_att": r.members_att,
                "members_def": r.members_def,
                "casualties_att": r.casualties_att,
                "casualties_def": r.casualties_def
            },
            "geometry": json.loads(r.geometry)
        })
    return {
        "type": "FeatureCollection", "features": features
    }

@router.get("/{war_id}/territories")
def read_territories(war_id: int, db: Session = Depends(get_db)):
    rows = db.execute(text("""
        SELECT id, war_id, side, ST_AsGeoJSON(geom) AS geojson, date
        FROM territories
        WHERE war_id = :war_id
        ORDER BY date
    """), {"war_id": war_id}).fetchall()

    features = []
    for r in rows:
        features.append({
            "type": "Feature",
            "properties": {
                "id": r.id,
                "side": r.side,
                "date": str(r.date)
            },
            "geometry": json.loads(r.geojson)
        })
    return {
        "type": "FeatureCollection", "features": features
    }

@router.get("/{war_id}/details")
def read_war_details(war_id: int, db: Session = Depends(get_db)):
    war = db.execute(text("""
        SELECT id, name, start_date, end_date, description,
        info_1, info_2, info_3, info_4, info_5,
        image_1, image_2, image_3, image_4, image_5,
        source_1, source_2, source_3, source_4, source_5, image_war,
        title_1, title_2, title_3, title_4, title_5
        FROM wars
        WHERE id = :war_id
    """), {"war_id": war_id}).fetchone()

    if not war:
        raise HTTPException(status_code=404, detail="War not found")

    countries = db.execute(text("""
        SELECT id, name, side, leader, flag_url
        FROM countries
        WHERE war_id = :war_id
    """), {"war_id": war_id}).fetchall()

    events = db.execute(text("""
        SELECT id, name, description, event_date
        FROM events
        WHERE war_id = :war_id
        ORDER BY event_date
    """), {"war_id": war_id}).fetchall()

    consequences = db.execute(text("""
        SELECT id, type, description
        FROM consequences
        WHERE war_id = :war_id
    """), {"war_id": war_id}).fetchall()

    prerequisites = db.execute(text("""
        SELECT id, paragraph, description, image, title_image
        FROM prerequisites
        WHERE war_id = :war_id
        ORDER BY id ASC
    """), {"war_id": war_id}).fetchall()

    return {
        "war": {
            "id": war.id,
            "name": war.name,
            "start_date": war.start_date,
            "end_date": war.end_date,
            "description": war.description,
            "info_1": war.info_1,
            "info_2": war.info_2,
            "info_3": war.info_3,
            "info_4": war.info_4,
            "info_5": war.info_5,
            "image_1": war.image_1,
            "image_2": war.image_2,
            "image_3": war.image_3,
            "image_4": war.image_4,
            "image_5": war.image_5,
            "source_1": war.source_1,
            "source_2": war.source_2,
            "source_3": war.source_3,
            "source_4": war.source_4,
            "source_5": war.source_5,
            "image_war": war.image_war,
            "title_1": war.title_1,
            "title_2": war.title_2,
            "title_3": war.title_3,
            "title_4": war.title_4,
            "title_5": war.title_5
        },
        "countries": [
            {
                "id": c.id,
                "name": c.name,
                "side": c.side,
                "leader": c.leader,
                "flag_url": c.flag_url
            }
            for c in countries
        ],
        "events": [
            {
                "id": e.id,
                "name": e.name,
                "description": e.description,
                "event_date": e.event_date
            }
            for e in events
        ],
        "consequences": [
            {
                "id": con.id,
                "type": con.type,
                "description": con.description
            }
            for con in consequences
        ],
        "prerequisites": [
            {
                "id": pre.id,
                "paragraph": pre.paragraph,
                "description": pre.description,
                "image": pre.image,
                "title_image": pre.title_image
            }
            for pre in prerequisites
        ]
    }