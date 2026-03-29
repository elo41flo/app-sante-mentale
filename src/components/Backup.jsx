const Backup = () => {
  // --- FONCTION EXPORT (Déjà faite) ---
    const exportData = () => {
        const data = {
            medocs: JSON.parse(localStorage.getItem("mes-medocs") || "[]"),
            humeurs: JSON.parse(localStorage.getItem("suivi-humeur") || "[]"),
            plan: JSON.parse(localStorage.getItem("mon-plan-securite") || "[]"),
            notes: JSON.parse(localStorage.getItem("mes-notes-sante") || "[]")
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `sauvegarde-sante-${new Date().toLocaleDateString()}.json`;
        link.click();
    };

  // --- NOUVELLE FONCTION : IMPORT ---
    const importData = (event) => {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
        
                // On demande confirmation car ça va écraser les données actuelles
                if (window.confirm("Attention : cela va remplacer vos données actuelles. Continuer ?")) {
                    if (data.medocs) localStorage.setItem("mes-medocs", JSON.stringify(data.medocs));
                    if (data.humeurs) localStorage.setItem("suivi-humeur", JSON.stringify(data.humeurs));
                    if (data.plan) localStorage.setItem("mon-plan-securite", JSON.stringify(data.plan));
                    if (data.notes) localStorage.setItem("mes-notes-sante", JSON.stringify(data.notes));

                    alert("Importation réussie ! La page va s'actualiser.");
                    window.location.reload(); // On recharge pour que React voie les nouvelles données
                }
            } catch (err) {
                alert("Erreur : le fichier n'est pas valide.");
            }
        };
        reader.readAsText(file);
    };

    return (
        <div className="card" style={{ marginTop: '30px', border: '1px dashed #4fd1c5', textAlign: 'center' }}>
            <h3>💾 Sauvegarde & Restauration</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <button onClick={exportData} className="btn-primary">
                    Exporter mes données (.json)
                </button>

                <label className="btn-primary" style={{ backgroundColor: '#4a5568', cursor: 'pointer', padding: '12px' }}>
                    Importer une sauvegarde
                    <input 
                        type="file" 
                        accept=".json" 
                        onChange={importData} 
                        style={{ display: 'none' }} // On cache l'input moche par défaut
                    />
                </label>
            </div>
        </div>
    );
};

export default Backup;