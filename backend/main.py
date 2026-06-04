from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import random

app = FastAPI()

# CORS (React bağlanabilsin diye)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------- RAM TASKS ----------------
tasks = []

# ---------------- HOME ----------------
@app.get("/")
def home():
    return {"message": "Backend çalışıyor"}

# ---------------- MOTIVATION ----------------
@app.get("/motivation")
def motivation():

    messages = [
        "Bugün çalışırsan yarın rahat edersin",
        "Küçük adımlar büyük başarı getirir",
        "Asla pes etme",
        "Disiplin başarı getirir"
    ]

    return {"message": random.choice(messages)}

# ---------------- TASKS ----------------
@app.get("/tasks")
def get_tasks():
    return tasks


@app.post("/tasks")
def add_task(task: dict):

    # task format: { "title": "..." }
    tasks.append(task)

    return {"message": "Görev eklendi"}


@app.delete("/tasks/{task_index}")
def delete_task(task_index: int):

    if 0 <= task_index < len(tasks):
        tasks.pop(task_index)

    return {"message": "Görev silindi"}

# ---------------- 🤖 AI PLAN (MOCK AI) ----------------
@app.post("/ai-plan")
def ai_plan(data: dict):

    text = data.get("text")

    if not text:
        return {
            "response": "Lütfen bir konu yaz (örn: Python öğrenmek istiyorum)"
        }

    # basit “AI simülasyonu”
    return {
        "response": (
            f"📚 '{text}' için çalışma planı:\n\n"
            "1) Konunun temelini öğren\n"
            "2) 30-60 dk video izle ve not al\n"
            "3) Basit örnekler yap\n"
            "4) 10-20 soru çöz\n"
            "5) Yanlışlarını tekrar et\n"
            "6) 1 gün sonra tekrar gözden geçir"
        )
    }