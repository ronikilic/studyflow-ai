import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [message, setMessage] = useState("");
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  // 🤖 AI STATES
  const [aiText, setAiText] = useState("");
  const [aiResponse, setAiResponse] = useState("");

  useEffect(() => {
    getMotivation();
    getTasks();
  }, []);

  // ---------------- MOTIVATION ----------------
  const getMotivation = () => {
    axios
      .get("http://127.0.0.1:8000/motivation")
      .then((response) => {
        setMessage(response.data.message);
      })
      .catch((err) => {
        console.log("Motivation error:", err);
      });
  };

  // ---------------- TASKS ----------------
  const getTasks = () => {
    axios
      .get("http://127.0.0.1:8000/tasks")
      .then((response) => {
        setTasks(response.data);
      })
      .catch((err) => {
        console.log("Tasks error:", err);
      });
  };

  const addTask = () => {
    if (newTask === "") return;

    axios
      .post("http://127.0.0.1:8000/tasks", {
        title: newTask
      })
      .then(() => {
        setNewTask("");
        getTasks();
      })
      .catch((err) => {
        console.log("Add task error:", err);
      });
  };

  const deleteTask = (index) => {
    axios
      .delete(`http://127.0.0.1:8000/tasks/${index}`)
      .then(() => {
        getTasks();
      })
      .catch((err) => {
        console.log("Delete task error:", err);
      });
  };

  // ---------------- AI ----------------
  const getAIPlan = () => {

    console.log("AI button çalıştı");
    console.log("Gönderilen text:", aiText);

    axios
      .post("http://127.0.0.1:8000/ai-plan", {
        text: aiText
      })
      .then((res) => {
        console.log("AI response:", res.data);
        setAiResponse(res.data.response);
      })
      .catch((err) => {
        console.log("AI ERROR:", err);
      });
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#111827",
      color: "white",
      padding: "50px",
      fontFamily: "Arial"
    }}>

      <h1 style={{ fontSize: "50px" }}>
        StudyFlow AI
      </h1>

      {/* 🤖 AI */}
      <div style={{
        background: "#1f2937",
        padding: "20px",
        borderRadius: "15px",
        marginTop: "20px",
        width: "500px"
      }}>

        <h2>AI Çalışma Asistanı 🤖</h2>

        <input
          type="text"
          placeholder="Ne çalışmak istiyorsun?"
          value={aiText}
          onChange={(e) => setAiText(e.target.value)}
          style={{
            padding: "10px",
            width: "300px",
            borderRadius: "10px",
            border: "none"
          }}
        />

        <button
          onClick={getAIPlan}
          style={{
            padding: "10px",
            marginLeft: "10px",
            borderRadius: "10px",
            border: "none",
            cursor: "pointer"
          }}
        >
          Plan Al
        </button>

        <p style={{ marginTop: "15px", color: "lightgreen" }}>
          {aiResponse}
        </p>

      </div>

      {/* MOTIVATION */}
      <div style={{
        background: "#1f2937",
        padding: "30px",
        borderRadius: "15px",
        marginTop: "30px",
        width: "500px"
      }}>
        <h2>Motivasyon</h2>
        <p style={{ fontSize: "20px" }}>{message}</p>
      </div>

      {/* TASKS */}
      <div style={{ marginTop: "40px" }}>

        <h2>Görevler</h2>

        <input
          type="text"
          placeholder="Yeni görev gir"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          style={{
            padding: "10px",
            width: "300px",
            borderRadius: "10px",
            border: "none"
          }}
        />

        <button
          onClick={addTask}
          style={{
            padding: "10px",
            marginLeft: "10px",
            borderRadius: "10px",
            border: "none",
            cursor: "pointer"
          }}
        >
          Ekle
        </button>

        <div style={{ marginTop: "30px" }}>

          {tasks.map((task, index) => (
            <div
              key={index}
              style={{
                background: "#1f2937",
                padding: "20px",
                marginTop: "10px",
                borderRadius: "10px",
                width: "400px",
                display: "flex",
                justifyContent: "space-between"
              }}
            >
              <span>{task.title}</span>

              <button
                onClick={() => deleteTask(index)}
                style={{
                  background: "red",
                  color: "white",
                  border: "none",
                  padding: "5px 10px",
                  borderRadius: "5px",
                  cursor: "pointer"
                }}
              >
                Sil
              </button>
            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default App;