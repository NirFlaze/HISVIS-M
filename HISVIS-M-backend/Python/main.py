from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import wars, events, persons, technologies, fronts

# .venv\Scripts\activate
# uvicorn main:app --reload (запустить хост сервер)
app = FastAPI(title="HISVIS-M Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(wars.router)
app.include_router(events.router)
app.include_router(persons.router)
app.include_router(technologies.router)
app.include_router(fronts.router)