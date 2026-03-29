import { useState, useEffect } from "react";
import MedicationManager from "./components/MedicationManager";
import EmergencyNumbers from "./components/EmergencyNumbers";
import SafetyPlan from "./components/safetyPlan";
import MoodTracker from "./components/MoodTracker";
import DailyNotes from "./components/DailyNotes";

export default function App() {
  const [page, setPage] = useState("medocs");
  const [isPrivate, setIsPrivate] = useState(false);

  // Gestion du "Mode Discret" : Change le titre de l'onglet du navigateur
  useEffect(() => {
    if (isPrivate) {
      document.title = "Google";
    } else {
      document.title = "Mon Suivi Santé";
    }
  }, [isPrivate]);

  const renderPage = () => {
    // Rendu du Mode Discret (Fausse page Google)
    if (isPrivate) {
      return (
        <div
          className="card"
          style={{
            textAlign: "center",
            marginTop: "50px",
            padding: "40px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <h2
            style={{
              fontSize: "2.5rem",
              marginBottom: "20px",
              background:
                "linear-gradient(to right, #4285F4, #EA4335, #FBBC05, #34A853)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontWeight: "bold",
            }}
          >
            Google
          </h2>
          <div
            style={{ width: "100%", maxWidth: "500px", position: "relative" }}
          >
            <input
              type="text"
              placeholder="Rechercher sur le web..."
              style={{
                width: "100%",
                backgroundColor: "#e8eaed",
                color: "#202124", // Texte saisi en blanc
                border: "1px solid #5f6368",
                borderRadius: "24px",
                padding: "12px 20px",
                textAlign: "left",
              }}
              disabled
            />
            {/* Petit hack CSS pour forcer la couleur du placeholder en blanc/gris clair */}
            <style>
              {`
                input::placeholder { color: #e8eaed !important; opacity: 1; }
              `}
            </style>
          </div>
          <p
            style={{ marginTop: "20px", color: "#9aa0a6", fontSize: "0.9rem" }}
          >
            Mode navigation privée activé
          </p>
        </div>
      );
    }

    // Navigation classique
    switch (page) {
      case "medicaments":
        return <MedicationManager />;
      case "sos":
        return <EmergencyNumbers />;
      case "plan":
        return <SafetyPlan />;
      case "humeur":
        return <MoodTracker />;
      case "notes":
        return <DailyNotes />;
      default:
        return <MedicationManager />;
    }
  };

  return (
    <div className="app">
      {/* Barre de navigation responsive */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "8px",
          padding: "10px 15px",
          backgroundColor: "#2d3748",
          borderBottom: "1px solid #4a5568",
          flexWrap: "wrap", // Permet au menu de passer sur 2 lignes sur tout petit écran
        }}
      >
        <button
          onClick={() => setPage("medicaments")}
          className={page === "medicaments" ? "btn-primary" : ""}
          style={{ padding: "8px 12px" }}
        >
          💊 Médicaments
        </button>
        <button
          onClick={() => setPage("sos")}
          className={page === "sos" ? "btn-primary" : ""}
          style={{ padding: "8px 12px" }}
        >
          🚨 SOS
        </button>
        <button
          onClick={() => setPage("plan")}
          className={page === "plan" ? "btn-primary" : ""}
          style={{ padding: "8px 12px" }}
        >
          🛡️ Plan
        </button>
        <button
          onClick={() => setPage("humeur")}
          className={page === "humeur" ? "btn-primary" : ""}
          style={{ padding: "8px 12px" }}
        >
          🌈 Humeur
        </button>
        <button
          onClick={() => setPage("notes")}
          className={page === "notes" ? "btn-primary" : ""}
          style={{ padding: "8px 12px" }}
        >
          📝 Notes
        </button>

        {/* Bouton Mode Discret placé à droite */}
        <button
          onClick={() => setIsPrivate(!isPrivate)}
          style={{
            marginLeft: "auto",
            background: isPrivate ? "#f6e05e" : "transparent",
            border: "1px solid #718096",
            borderRadius: "50%",
            width: "40px",
            height: "40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "1.2rem",
          }}
          title={
            isPrivate ? "Sortir du mode discret" : "Activer le mode discret"
          }
        >
          {isPrivate ? "👁️‍🗨️" : "👁️"}
        </button>
      </nav>

      <div className="container">{renderPage()}</div>
    </div>
  );
}
