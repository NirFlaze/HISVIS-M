from pydantic import BaseModel
from typing import Optional
from datetime import date

class War(BaseModel):
    id: int
    name: str
    start_date: Optional[date]
    end_date: Optional[date]
    description: Optional[str]
    info_1: Optional[str]
    info_2: Optional[str]
    info_3: Optional[str]
    info_4: Optional[str]
    info_5: Optional[str]
    image_1: Optional[str]
    image_2: Optional[str]
    image_3: Optional[str]
    image_4: Optional[str]
    image_5: Optional[str]
    source_1: Optional[str]
    source_2: Optional[str]
    source_3: Optional[str]
    source_4: Optional[str]
    source_5: Optional[str]
    image_war: Optional[str]
    title_1: Optional[str]
    title_2: Optional[str]
    title_3: Optional[str]
    title_4: Optional[str]
    title_5: Optional[str]
    class Config:
        from_attributes = True

class Event(BaseModel):
    id: int
    war_id: Optional[int]
    name: str
    description: Optional[str]
    event_date: Optional[date]
    info_1: Optional[str]
    info_2: Optional[str]
    info_3: Optional[str]
    info_4: Optional[str]
    info_5: Optional[str]
    image_1: Optional[str]
    image_2: Optional[str]
    image_3: Optional[str]
    image_4: Optional[str]
    image_5: Optional[str]
    source_1: Optional[str]
    source_2: Optional[str]
    source_3: Optional[str]
    source_4: Optional[str]
    source_5: Optional[str]
    class Config:
        from_attributes = True

class Technology(BaseModel):
    id: int
    name: str
    description: Optional[str]
    invented_by: Optional[int]
    first_used: Optional[int]
    info_1: Optional[str]
    info_2: Optional[str]
    info_3: Optional[str]
    info_4: Optional[str]
    info_5: Optional[str]
    image_1: Optional[str]
    image_2: Optional[str]
    image_3: Optional[str]
    image_4: Optional[str]
    image_5: Optional[str]
    source_1: Optional[str]
    source_2: Optional[str]
    source_3: Optional[str]
    source_4: Optional[str]
    source_5: Optional[str]
    class Config:
        from_attributes = True

class Person(BaseModel):
    id: int
    name: str
    country_id: Optional[int]
    role: Optional[str]
    biography: Optional[str]
    birth_year: Optional[int]
    death_year: Optional[int]
    info_1: Optional[str]
    info_2: Optional[str]
    info_3: Optional[str]
    info_4: Optional[str]
    info_5: Optional[str]
    image_1: Optional[str]
    image_2: Optional[str]
    image_3: Optional[str]
    image_4: Optional[str]
    image_5: Optional[str]
    source_1: Optional[str]
    source_2: Optional[str]
    source_3: Optional[str]
    source_4: Optional[str]
    source_5: Optional[str]
    class Config:
        from_attributes = True

class Front(BaseModel):
    id: int
    war_id: Optional[int]
    name: str
    class Config:
        from_attributes = True

class Front_Key(BaseModel):
    id: int
    front_id: Optional[int]
    key_date: date
    geom: str
    class Config:
        from_attributes = True