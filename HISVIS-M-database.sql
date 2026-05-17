--
-- PostgreSQL database dump
--

-- Dumped from database version 17.5
-- Dumped by pg_dump version 17.5

-- Started on 2026-05-17 12:39:16

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- TOC entry 5 (class 2615 OID 2200)
-- Name: public; Type: SCHEMA; Schema: -; Owner: -
--

CREATE SCHEMA public;


--
-- TOC entry 5908 (class 0 OID 0)
-- Dependencies: 5
-- Name: SCHEMA public; Type: COMMENT; Schema: -; Owner: -
--

COMMENT ON SCHEMA public IS 'standard public schema';


SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 230 (class 1259 OID 17615)
-- Name: battles; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.battles (
    id integer NOT NULL,
    event_id integer,
    name text NOT NULL,
    description text,
    result text,
    attackers text,
    defenders text,
    location public.geometry,
    members_att text,
    members_def text,
    casualties_att text,
    casualties_def text
);


--
-- TOC entry 229 (class 1259 OID 17614)
-- Name: battles_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.battles_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5909 (class 0 OID 0)
-- Dependencies: 229
-- Name: battles_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.battles_id_seq OWNED BY public.battles.id;


--
-- TOC entry 236 (class 1259 OID 17662)
-- Name: consequences; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.consequences (
    id integer NOT NULL,
    war_id integer,
    type text,
    description text
);


--
-- TOC entry 235 (class 1259 OID 17661)
-- Name: consequences_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.consequences_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5910 (class 0 OID 0)
-- Dependencies: 235
-- Name: consequences_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.consequences_id_seq OWNED BY public.consequences.id;


--
-- TOC entry 226 (class 1259 OID 17577)
-- Name: countries; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.countries (
    id integer NOT NULL,
    name text NOT NULL,
    side text,
    leader text,
    population_at_start integer,
    flag_url text,
    war_id integer
);


--
-- TOC entry 225 (class 1259 OID 17576)
-- Name: countries_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.countries_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5911 (class 0 OID 0)
-- Dependencies: 225
-- Name: countries_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.countries_id_seq OWNED BY public.countries.id;


--
-- TOC entry 228 (class 1259 OID 17601)
-- Name: events; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.events (
    id integer NOT NULL,
    war_id integer,
    name text NOT NULL,
    description text,
    event_date date,
    info_1 text,
    image_1 text,
    info_2 text,
    image_2 text,
    info_3 text,
    image_3 text,
    info_4 text,
    image_4 text,
    info_5 text,
    image_5 text,
    source_1 text,
    source_2 text,
    source_3 text,
    source_4 text,
    source_5 text,
    end_event_date date,
    image_event text,
    title_1 text,
    title_2 text,
    title_3 text,
    title_4 text,
    title_5 text
);


--
-- TOC entry 227 (class 1259 OID 17600)
-- Name: events_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.events_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5912 (class 0 OID 0)
-- Dependencies: 227
-- Name: events_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.events_id_seq OWNED BY public.events.id;


--
-- TOC entry 240 (class 1259 OID 17697)
-- Name: front_keyframes; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.front_keyframes (
    id integer NOT NULL,
    front_id integer,
    key_date date NOT NULL,
    geom public.geometry(MultiLineString,4326) NOT NULL
);


--
-- TOC entry 239 (class 1259 OID 17696)
-- Name: front_keyframes_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.front_keyframes_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5913 (class 0 OID 0)
-- Dependencies: 239
-- Name: front_keyframes_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.front_keyframes_id_seq OWNED BY public.front_keyframes.id;


--
-- TOC entry 238 (class 1259 OID 17682)
-- Name: fronts; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.fronts (
    id integer NOT NULL,
    war_id integer,
    name text NOT NULL
);


--
-- TOC entry 237 (class 1259 OID 17681)
-- Name: fronts_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.fronts_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5914 (class 0 OID 0)
-- Dependencies: 237
-- Name: fronts_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.fronts_id_seq OWNED BY public.fronts.id;


--
-- TOC entry 232 (class 1259 OID 17629)
-- Name: persons; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.persons (
    id integer NOT NULL,
    name text NOT NULL,
    country_id integer,
    role text,
    biography text,
    birth_year integer,
    death_year integer,
    info_1 text,
    image_1 text,
    info_2 text,
    image_2 text,
    info_3 text,
    image_3 text,
    info_4 text,
    image_4 text,
    info_5 text,
    image_5 text,
    source_1 text,
    source_2 text,
    source_3 text,
    source_4 text,
    source_5 text
);


--
-- TOC entry 231 (class 1259 OID 17628)
-- Name: persons_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.persons_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5915 (class 0 OID 0)
-- Dependencies: 231
-- Name: persons_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.persons_id_seq OWNED BY public.persons.id;


--
-- TOC entry 242 (class 1259 OID 17712)
-- Name: prerequisites; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.prerequisites (
    id integer NOT NULL,
    war_id integer,
    paragraph text,
    description text,
    image text,
    title_image text
);


--
-- TOC entry 241 (class 1259 OID 17711)
-- Name: prerequisites_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.prerequisites_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5916 (class 0 OID 0)
-- Dependencies: 241
-- Name: prerequisites_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.prerequisites_id_seq OWNED BY public.prerequisites.id;


--
-- TOC entry 234 (class 1259 OID 17643)
-- Name: technologies; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.technologies (
    id integer NOT NULL,
    name text NOT NULL,
    description text,
    invented_by integer,
    first_used integer,
    info_1 text,
    image_1 text,
    info_2 text,
    image_2 text,
    info_3 text,
    image_3 text,
    info_4 text,
    image_4 text,
    info_5 text,
    image_5 text,
    source_1 text,
    source_2 text,
    source_3 text,
    source_4 text,
    source_5 text
);


--
-- TOC entry 233 (class 1259 OID 17642)
-- Name: technologies_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.technologies_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5917 (class 0 OID 0)
-- Dependencies: 233
-- Name: technologies_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.technologies_id_seq OWNED BY public.technologies.id;


--
-- TOC entry 243 (class 1259 OID 17736)
-- Name: territories; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.territories (
    id integer NOT NULL,
    war_id integer,
    side text NOT NULL,
    geom public.geometry(MultiPolygon,4326) NOT NULL,
    date date NOT NULL
);


--
-- TOC entry 244 (class 1259 OID 17748)
-- Name: territories_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.territories_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    MAXVALUE 2147483647
    CACHE 1;


--
-- TOC entry 5918 (class 0 OID 0)
-- Dependencies: 244
-- Name: territories_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.territories_id_seq OWNED BY public.territories.id;


--
-- TOC entry 224 (class 1259 OID 17568)
-- Name: wars; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.wars (
    id integer NOT NULL,
    name text NOT NULL,
    start_date date,
    end_date date,
    description text,
    info_1 text,
    image_1 text,
    info_2 text,
    image_2 text,
    info_3 text,
    image_3 text,
    info_4 text,
    image_4 text,
    info_5 text,
    image_5 text,
    source_1 text,
    source_2 text,
    source_3 text,
    source_4 text,
    source_5 text,
    image_war text,
    title_1 text,
    title_2 text,
    title_3 text,
    title_4 text,
    title_5 text
);


--
-- TOC entry 223 (class 1259 OID 17567)
-- Name: wars_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.wars_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5919 (class 0 OID 0)
-- Dependencies: 223
-- Name: wars_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.wars_id_seq OWNED BY public.wars.id;


--
-- TOC entry 5707 (class 2604 OID 17618)
-- Name: battles id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.battles ALTER COLUMN id SET DEFAULT nextval('public.battles_id_seq'::regclass);


--
-- TOC entry 5710 (class 2604 OID 17665)
-- Name: consequences id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.consequences ALTER COLUMN id SET DEFAULT nextval('public.consequences_id_seq'::regclass);


--
-- TOC entry 5705 (class 2604 OID 17580)
-- Name: countries id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.countries ALTER COLUMN id SET DEFAULT nextval('public.countries_id_seq'::regclass);


--
-- TOC entry 5706 (class 2604 OID 17604)
-- Name: events id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.events ALTER COLUMN id SET DEFAULT nextval('public.events_id_seq'::regclass);


--
-- TOC entry 5712 (class 2604 OID 17700)
-- Name: front_keyframes id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.front_keyframes ALTER COLUMN id SET DEFAULT nextval('public.front_keyframes_id_seq'::regclass);


--
-- TOC entry 5711 (class 2604 OID 17685)
-- Name: fronts id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.fronts ALTER COLUMN id SET DEFAULT nextval('public.fronts_id_seq'::regclass);


--
-- TOC entry 5708 (class 2604 OID 17632)
-- Name: persons id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.persons ALTER COLUMN id SET DEFAULT nextval('public.persons_id_seq'::regclass);


--
-- TOC entry 5713 (class 2604 OID 17715)
-- Name: prerequisites id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.prerequisites ALTER COLUMN id SET DEFAULT nextval('public.prerequisites_id_seq'::regclass);


--
-- TOC entry 5709 (class 2604 OID 17646)
-- Name: technologies id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.technologies ALTER COLUMN id SET DEFAULT nextval('public.technologies_id_seq'::regclass);


--
-- TOC entry 5714 (class 2604 OID 17749)
-- Name: territories id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.territories ALTER COLUMN id SET DEFAULT nextval('public.territories_id_seq'::regclass);


--
-- TOC entry 5704 (class 2604 OID 17571)
-- Name: wars id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.wars ALTER COLUMN id SET DEFAULT nextval('public.wars_id_seq'::regclass);


--
-- TOC entry 5726 (class 2606 OID 17622)
-- Name: battles battles_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.battles
    ADD CONSTRAINT battles_pkey PRIMARY KEY (id);


--
-- TOC entry 5732 (class 2606 OID 17669)
-- Name: consequences consequences_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.consequences
    ADD CONSTRAINT consequences_pkey PRIMARY KEY (id);


--
-- TOC entry 5721 (class 2606 OID 17584)
-- Name: countries countries_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.countries
    ADD CONSTRAINT countries_pkey PRIMARY KEY (id);


--
-- TOC entry 5724 (class 2606 OID 17608)
-- Name: events events_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.events
    ADD CONSTRAINT events_pkey PRIMARY KEY (id);


--
-- TOC entry 5736 (class 2606 OID 17704)
-- Name: front_keyframes front_keyframes_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.front_keyframes
    ADD CONSTRAINT front_keyframes_pkey PRIMARY KEY (id);


--
-- TOC entry 5734 (class 2606 OID 17689)
-- Name: fronts fronts_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.fronts
    ADD CONSTRAINT fronts_pkey PRIMARY KEY (id);


--
-- TOC entry 5728 (class 2606 OID 17636)
-- Name: persons persons_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.persons
    ADD CONSTRAINT persons_pkey PRIMARY KEY (id);


--
-- TOC entry 5739 (class 2606 OID 17719)
-- Name: prerequisites prerequisites_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.prerequisites
    ADD CONSTRAINT prerequisites_pkey PRIMARY KEY (id);


--
-- TOC entry 5730 (class 2606 OID 17650)
-- Name: technologies technologies_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.technologies
    ADD CONSTRAINT technologies_pkey PRIMARY KEY (id);


--
-- TOC entry 5741 (class 2606 OID 17742)
-- Name: territories territories_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.territories
    ADD CONSTRAINT territories_pkey PRIMARY KEY (id);


--
-- TOC entry 5719 (class 2606 OID 17575)
-- Name: wars wars_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.wars
    ADD CONSTRAINT wars_pkey PRIMARY KEY (id);


--
-- TOC entry 5737 (class 1259 OID 17710)
-- Name: idx_front_keyframes_front_date; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_front_keyframes_front_date ON public.front_keyframes USING btree (front_id, key_date);


--
-- TOC entry 5722 (class 1259 OID 17730)
-- Name: ifk_countries_war_id_fkey; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX ifk_countries_war_id_fkey ON public.countries USING btree (war_id);


--
-- TOC entry 5744 (class 2606 OID 17623)
-- Name: battles battles_event_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.battles
    ADD CONSTRAINT battles_event_id_fkey FOREIGN KEY (event_id) REFERENCES public.events(id) ON DELETE CASCADE;


--
-- TOC entry 5748 (class 2606 OID 17670)
-- Name: consequences consequences_war_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.consequences
    ADD CONSTRAINT consequences_war_id_fkey FOREIGN KEY (war_id) REFERENCES public.wars(id) ON DELETE CASCADE;


--
-- TOC entry 5742 (class 2606 OID 17725)
-- Name: countries countries_war_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.countries
    ADD CONSTRAINT countries_war_id_fkey FOREIGN KEY (war_id) REFERENCES public.wars(id) ON DELETE CASCADE;


--
-- TOC entry 5743 (class 2606 OID 17609)
-- Name: events events_war_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.events
    ADD CONSTRAINT events_war_id_fkey FOREIGN KEY (war_id) REFERENCES public.wars(id) ON DELETE CASCADE;


--
-- TOC entry 5750 (class 2606 OID 17705)
-- Name: front_keyframes front_keyframes_front_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.front_keyframes
    ADD CONSTRAINT front_keyframes_front_id_fkey FOREIGN KEY (front_id) REFERENCES public.fronts(id) ON DELETE CASCADE;


--
-- TOC entry 5749 (class 2606 OID 17690)
-- Name: fronts fronts_war_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.fronts
    ADD CONSTRAINT fronts_war_id_fkey FOREIGN KEY (war_id) REFERENCES public.wars(id) ON DELETE CASCADE;


--
-- TOC entry 5745 (class 2606 OID 17637)
-- Name: persons persons_country_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.persons
    ADD CONSTRAINT persons_country_id_fkey FOREIGN KEY (country_id) REFERENCES public.countries(id) ON DELETE SET NULL;


--
-- TOC entry 5751 (class 2606 OID 17720)
-- Name: prerequisites prerequisites_war_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.prerequisites
    ADD CONSTRAINT prerequisites_war_id_fkey FOREIGN KEY (war_id) REFERENCES public.wars(id) ON DELETE CASCADE;


--
-- TOC entry 5746 (class 2606 OID 17656)
-- Name: technologies technologies_first_used_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.technologies
    ADD CONSTRAINT technologies_first_used_fkey FOREIGN KEY (first_used) REFERENCES public.events(id) ON DELETE SET NULL;


--
-- TOC entry 5747 (class 2606 OID 17651)
-- Name: technologies technologies_invented_by_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.technologies
    ADD CONSTRAINT technologies_invented_by_fkey FOREIGN KEY (invented_by) REFERENCES public.countries(id) ON DELETE SET NULL;


--
-- TOC entry 5752 (class 2606 OID 17743)
-- Name: territories territories_war_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.territories
    ADD CONSTRAINT territories_war_id_fkey FOREIGN KEY (war_id) REFERENCES public.wars(id);


-- Completed on 2026-05-17 12:39:16

--
-- PostgreSQL database dump complete
--

