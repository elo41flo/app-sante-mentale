import { useState, useEffect } from "react";

const MedicationManager = () => {
  const [meds, setMeds] = useState(() => {
    const saved = localStorage.getItem("mes-medocs");
    return saved ? JSON.parse(saved) : [];
  });

  const [formData, setFormData] = useState({ nom: "", posologie: [] });

  useEffect(() => {
    localStorage.setItem("mes-medocs", JSON.stringify(meds));
  }, [meds]);

  // Réinitialisation quotidienne : on vide le tableau 'pris' de chaque médoc
  useEffect(() => {
    const aujourdhui = new Date().toLocaleDateString();
    const derniereVisite = localStorage.getItem("derniere-visite");

    if (derniereVisite !== aujourdhui) {
      const medsReset = meds.map((m) => ({ ...m, pris: [] })); // On vide les prises
      setMeds(medsReset);
      localStorage.setItem("derniere-visite", aujourdhui);
    }
  }, []);

  // --- CALCULS POUR LA BARRE ---
  // Le total est le nombre de moments à prendre (ex: 1 médoc Matin/Soir = 2 prises)
  const totalPrises = meds.reduce((acc, m) => acc + m.posologie.length, 0);
  const effectuees = meds.reduce((acc, m) => acc + m.pris.length, 0);
  const pourcentage =
    totalPrises > 0 ? Math.round((effectuees / totalPrises) * 100) : 0;

  const toggleMomentPris = (medId, moment) => {
    setMeds(
      meds.map((m) => {
        if (m.id === medId) {
          const nouvellesPrises = m.pris.includes(moment)
            ? m.pris.filter((p) => p !== moment) // On décoche
            : [...m.pris, moment]; // On coche
          return { ...m, pris: nouvellesPrises };
        }
        return m;
      }),
    );
  };

  const ajouterMedoc = (e) => {
    e.preventDefault();
    if (!formData.nom || formData.posologie.length === 0) return;
    // On initialise 'pris' comme un tableau vide []
    setMeds([...meds, { ...formData, id: Date.now(), pris: [] }]);
    setFormData({ nom: "", posologie: [] });
  };

  return (
    <section>
      <div
        className="card"
        style={{ marginBottom: "20px", textAlign: "center" }}
      >
        <h2 style={{ color: pourcentage === 100 ? "#4fd1c5" : "#fc8181" }}>
          {pourcentage === 100
            ? "✅ Objectif atteint !"
            : `⏳ ${totalPrises - effectuees} prise(s) restante(s)`}
        </h2>

        <div
          style={{
            width: "100%",
            backgroundColor: "#4a5568",
            borderRadius: "10px",
            height: "12px",
            marginBottom: "10px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${pourcentage}%`,
              backgroundColor: "#4fd1c5",
              height: "100%",
              transition: "width 0.5s ease",
            }}
          ></div>
        </div>

        <form
          onSubmit={ajouterMedoc}
          style={{ display: "flex", flexDirection: "column", gap: "10px" }}
        >
          <input
            value={formData.nom}
            onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
            placeholder="Nom (ex: Tercian)..."
          />
          <div style={{ display: "flex", gap: "5px" }}>
            {["Matin", "Midi", "Soir"].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() =>
                  setFormData({
                    ...formData,
                    posologie: formData.posologie.includes(m)
                      ? formData.posologie.filter((p) => p !== m)
                      : [...formData.posologie, m],
                  })
                }
                className={formData.posologie.includes(m) ? "btn-primary" : ""}
                style={{ flex: 1 }}
              >
                {m}
              </button>
            ))}
          </div>
          <button type="submit" className="btn-primary">
            Ajouter au suivi
          </button>
        </form>
      </div>

      <div className="grid">
        {meds.map((med) => (
          <div key={med.id} className="card">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "10px",
              }}
            >
              <strong>{med.nom}</strong>
              <button
                onClick={() => setMeds(meds.filter((m) => m.id !== med.id))}
                className="btn-danger"
                style={{ padding: "2px 8px" }}
              >
                🗑️
              </button>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              {med.posologie.map((moment) => (
                <label
                  key={moment}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                    padding: "5px 10px",
                    backgroundColor: med.pris.includes(moment)
                      ? "#2d3748"
                      : "#4a5568",
                    borderRadius: "5px",
                    cursor: "pointer",
                    fontSize: "0.9rem",
                    opacity: med.pris.includes(moment) ? 0.6 : 1,
                  }}
                >
                  <input
                    type="checkbox"
                    checked={med.pris.includes(moment)}
                    onChange={() => toggleMomentPris(med.id, moment)}
                  />
                  <span
                    style={{
                      textDecoration: med.pris.includes(moment)
                        ? "line-through"
                        : "none",
                    }}
                  >
                    {moment}
                  </span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MedicationManager;
