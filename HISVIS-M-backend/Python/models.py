from sqlalchemy import Column, Integer, Text, Date, ForeignKey, String
from sqlalchemy.orm import relationship
from geoalchemy2 import Geometry
from database import Base

class War(Base):
    __tablename__ = "wars"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(Text, nullable=False)
    start_date = Column(Date)
    end_date = Column(Date)
    description = Column(Text)
    info_1 = Column(Text)
    info_2 = Column(Text)
    info_3 = Column(Text)
    info_4 = Column(Text)
    info_5 = Column(Text)
    image_1 = Column(Text)
    image_2 = Column(Text)
    image_3 = Column(Text)
    image_4 = Column(Text)
    image_5 = Column(Text)
    source_1 = Column(Text)
    source_2 = Column(Text)
    source_3 = Column(Text)
    source_4 = Column(Text)
    source_5 = Column(Text)
    image_war = Column(Text)
    title_1 = Column(Text)
    title_2 = Column(Text)
    title_3 = Column(Text)
    title_4 = Column(Text)
    title_5 = Column(Text)

    events = relationship("Event", back_populates="war")
    fronts = relationship("Front", back_populates="war")
    consequences = relationship("Consequence", back_populates="war")
    prerequisites = relationship("Prerequisite", back_populates="war")
    country = relationship("Country", back_populates="war")
    territories = relationship("Territory", back_populates="war")

class Event(Base):
    __tablename__ = "events"
    id = Column(Integer, primary_key=True, index=True)
    war_id = Column(Integer, ForeignKey("wars.id", ondelete="CASCADE"))
    name = Column(Text, nullable=False)
    description = Column(Text)
    event_date = Column(Date)
    info_1 = Column(Text)
    info_2 = Column(Text)
    info_3 = Column(Text)
    info_4 = Column(Text)
    info_5 = Column(Text)
    image_1 = Column(Text)
    image_2 = Column(Text)
    image_3 = Column(Text)
    image_4 = Column(Text)
    image_5 = Column(Text)
    source_1 = Column(Text)
    source_2 = Column(Text)
    source_3 = Column(Text)
    source_4 = Column(Text)
    source_5 = Column(Text)
    end_event_date = Column(Date)
    image_event = Column(Text)
    title_1 = Column(Text)
    title_2 = Column(Text)
    title_3 = Column(Text)
    title_4 = Column(Text)
    title_5 = Column(Text)


    war = relationship("War", back_populates="events")
    battle = relationship("Battle", back_populates="events", uselist=False)
    technologies = relationship("Technology", back_populates="events")

class Technology(Base):
    __tablename__ = "technologies"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(Text, nullable=False)
    description = Column(Text)
    invented_by = Column(Integer, ForeignKey("countries.id", ondelete="CASCADE"))
    first_used = Column(Integer, ForeignKey("events.id", ondelete="CASCADE"))
    info_1 = Column(Text)
    info_2 = Column(Text)
    info_3 = Column(Text)
    info_4 = Column(Text)
    info_5 = Column(Text)
    image_1 = Column(Text)
    image_2 = Column(Text)
    image_3 = Column(Text)
    image_4 = Column(Text)
    image_5 = Column(Text)
    source_1 = Column(Text)
    source_2 = Column(Text)
    source_3 = Column(Text)
    source_4 = Column(Text)
    source_5 = Column(Text)

    country = relationship("Country", back_populates="technologies")
    events = relationship("Event", back_populates="technologies")

class Person(Base):
    __tablename__ = "persons"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(Text, nullable=False)
    country_id = Column(Integer, ForeignKey("countries.id", ondelete="SET NULL"))
    role = Column(Text)
    biography = Column(Text)
    birth_year = Column(Integer)
    death_year = Column(Integer)
    info_1 = Column(Text)
    info_2 = Column(Text)
    info_3 = Column(Text)
    info_4 = Column(Text)
    info_5 = Column(Text)
    image_1 = Column(Text)
    image_2 = Column(Text)
    image_3 = Column(Text)
    image_4 = Column(Text)
    image_5 = Column(Text)
    source_1 = Column(Text)
    source_2 = Column(Text)
    source_3 = Column(Text)
    source_4 = Column(Text)
    source_5 = Column(Text)

    country = relationship("Country", back_populates="persons")

class Country(Base):
    __tablename__ = "countries"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(Text, nullable=False)
    side = Column(Text)
    leader = Column(Text)
    population_at_start = Column(Integer)
    flag_url = Column(Text)
    war_id = Column(Integer, ForeignKey("wars.id", ondelete="CASCADE"))

    persons = relationship("Person", back_populates="country")
    technologies = relationship("Technology", back_populates="country")
    war = relationship("War", back_populates="country")

class Battle(Base):
    __tablename__ = "battles"
    id = Column(Integer, primary_key=True, index=True)
    event_id = Column(Integer, ForeignKey("events.id", ondelete="CASCADE"))
    name = Column(Text, nullable=False)
    description = Column(Text)
    result = Column(Text)
    attackers = Column(Text)
    defenders = Column(Text)
    location = Column(Geometry(geometry_type='POINT', srid=4326))
    members_att = Column(Text)
    members_def = Column(Text)
    casualties_att = Column(Text)
    casualties_def = Column(Text)

    events = relationship("Event", back_populates="battle")

class Territory(Base):
    __tablename__ = "territories"
    id = Column(Integer, primary_key=True, index=True)
    wars_id = Column(Integer, ForeignKey("wars.id", ondelete="CASCADE"))
    side = Column(Text)
    geom = Column(Geometry(geometry_type='MULTIPOLYGON', srid=4326))
    date = Column(Date)

    war = relationship("War", back_populates="territories")

class Consequence(Base):
    __tablename__ = "consequences"
    id = Column(Integer, primary_key=True, index=True)
    war_id = Column(Integer, ForeignKey("wars.id", ondelete="CASCADE"))
    type = Column(Text)
    description = Column(Text)

    war = relationship("War", back_populates="consequences")

class Prerequisite(Base):
    __tablename__ = "prerequisites"
    id = Column(Integer, primary_key=True, index=True)
    war_id = Column(Integer, ForeignKey("wars.id", ondelete="CASCADE"))
    paragraph = Column(Text)
    description = Column(Text)
    image = Column(Text)
    title_image = Column(Text)

    war = relationship("War", back_populates="prerequisites")

class Front(Base):
    __tablename__ = "fronts"
    id = Column(Integer, primary_key=True, index=True)
    war_id = Column(Integer, ForeignKey("wars.id", ondelete="CASCADE"))
    name = Column(Text, nullable=False)

    war = relationship("War", back_populates="fronts")
    front_keyframes = relationship("FrontKeyframes", back_populates="front")

class FrontKeyframes(Base):
    __tablename__ = "front_keyframes"
    id = Column(Integer, primary_key=True, index=True)
    front_id = Column(Integer, ForeignKey("fronts.id", ondelete="CASCADE"))
    key_date = Column(Date, nullable=False)
    geom = Column(Geometry(geometry_type='MULTILINESTRING', srid=4326), nullable=False)

    front = relationship("Front", back_populates="front_keyframes")
