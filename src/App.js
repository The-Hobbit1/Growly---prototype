import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import "./App.css";

// Startseite
function Home() {
  const navigate = useNavigate();
  return (
    <div className="welcome">
      <h1>🌱 Willkommen bei Growly!</h1>
      <p>Deine App für Wachstum, Motivation und tägliche Erfolge.</p>
      <button onClick={() => navigate("/dashboard")}>Los geht's</button>
    </div>
  );
}

// Hamburger-Menü
function HamburgerMenu({ onSelect }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="hamburger-menu">
      <button onClick={() => setOpen(!open)}>☰</button>
      {open && (
        <div className="menu-items">
          <button onClick={() => onSelect("overview")}>Übersicht</button>
          <button onClick={() => onSelect("tasks")}>Aufgaben</button>
          <button onClick={() => onSelect("calendar")}>Kalender</button>
          <button onClick={() => onSelect("notes")}>Notizen</button>
          <button onClick={() => onSelect("settings")}>Einstellungen</button>
        </div>
      )}
    </div>
  );
}

// Dashboard
function Dashboard() {
  const navigate = useNavigate();
  const [feature, setFeature] = useState("overview");

  // Aufgaben
  const [tasks, setTasks] = useState([]);
  const [taskInput, setTaskInput] = useState("");

  // Notizen
  const [notes, setNotes] = useState([]);
  const [noteInput, setNoteInput] = useState("");

  // Kalender
  const [calendar, setCalendar] = useState([]);
  const [calendarInput, setCalendarInput] = useState("");

  // Feature Renderer
  const renderFeature = () => {
    switch (feature) {
      case "overview":
        return (
          <div>
            <p>Hier ist deine Übersicht:</p>
            <div className="progress-bar">
              <div className="progress" style={{ width: "70%" }}>70%</div>
            </div>
            <p>Motivation: 🌟🌟🌟🌟☆</p>
          </div>
        );
      case "tasks":
        return (
          <div>
            <h3>Aufgaben</h3>
            <input
              type="text"
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
              placeholder="Neue Aufgabe"
            />
            <button onClick={() => {
              if (taskInput.trim() !== "") {
                setTasks([...tasks, taskInput]);
                setTaskInput("");
              }
            }}>Hinzufügen</button>
            <ul>
              {tasks.map((t, i) => <li key={i}>{t}</li>)}
            </ul>
          </div>
        );
      case "notes":
        return (
          <div>
            <h3>Notizen</h3>
            <textarea
              value={noteInput}
              onChange={(e) => setNoteInput(e.target.value)}
              placeholder="Neue Notiz"
            ></textarea>
            <button onClick={() => {
              if (noteInput.trim() !== "") {
                setNotes([...notes, noteInput]);
                setNoteInput("");
              }
            }}>Speichern</button>
            <ul>
              {notes.map((n, i) => <li key={i}>{n}</li>)}
            </ul>
          </div>
        );
      case "calendar":
        return (
          <div>
            <h3>Kalender</h3>
            <input
              type="text"
              value={calendarInput}
              onChange={(e) => setCalendarInput(e.target.value)}
              placeholder="Neuer Termin"
            />
            <button onClick={() => {
              if (calendarInput.trim() !== "") {
                setCalendar([...calendar, calendarInput]);
                setCalendarInput("");
              }
            }}>Hinzufügen</button>
            <ul>
              {calendar.map((c, i) => <li key={i}>{c}</li>)}
            </ul>
          </div>
        );
      case "settings":
        return <p>Einstellungen bearbeiten</p>;
      default:
        return null;
    }
  };

  return (
    <div className="dashboard">
      <HamburgerMenu onSelect={setFeature} />
      <h1>📊 Dashboard</h1>
      {renderFeature()}
      <div className="feature-buttons">
        <button onClick={() => setFeature("overview")}>Übersicht</button>
        <button onClick={() => setFeature("tasks")}>Aufgaben</button>
        <button onClick={() => setFeature("calendar")}>Kalender</button>
        <button onClick={() => setFeature("notes")}>Notizen</button>
        <button onClick={() => setFeature("settings")}>Einstellungen</button>
      </div>
      <button className="back-button" onClick={() => navigate("/")}>
        Zurück zur Startseite
      </button>
    </div>
  );
}

// Haupt-App
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;

