import { useState, useEffect } from 'react';

const MoodTracker = () => {
    const [moods, setMoods] = useState(() => {
        const saved = localStorage.getItem("suivi-humeur");
        return saved ? JSON.parse(saved) : [];
    });

    const emojis = [
        { icon: "🌈", label: "Génial" },
        { icon: "☀️", label: "Bien" },
        { icon: "☁️", label: "Moyen" },
        { icon: "🌧️", label: "Pas top" },
        { icon: "⛈️", label: "Crise" }
    ];

    useEffect(() => {
        localStorage.setItem("suivi-humeur", JSON.stringify(moods));
    }, [moods]);

    // --- LOGIQUE DE CALCUL DE TENDANCE ---
    const getStats = () => {
        if (moods.length === 0) return "Pas encore de données";
        const counts = moods.reduce((acc, m) => {
            acc[m.icon] = (acc[m.icon] || 0) + 1;
            return acc;
        }, {});
        const topEmoji = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
        return `Tendance actuelle : ${topEmoji}`;
    };

    const addMood = (emoji) => {
        const newEntry = {
            id: Date.now(),
            date: new Date().toLocaleString('fr-FR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }),
            icon: emoji.icon,
            label: emoji.label
        };
        setMoods([newEntry, ...moods].slice(0, 10));
    };

    return (
        <section>
            <div className="card" style={{ textAlign: 'center', marginBottom: '20px' }}>
                <div style={{ color: '#4fd1c5', fontWeight: 'bold', marginBottom: '10px', fontSize: '1.1rem' }}>
                    📊 {getStats()}
                </div>
                <h3>Comment te sens-tu ?</h3>
                <div style={{ display: 'flex', justifyContent: 'space-around', fontSize: '2rem', marginTop: '15px' }}>
                    {emojis.map((e) => (
                        <button 
                            key={e.label} 
                            onClick={() => addMood(e)}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', transition: 'transform 0.2s' }}
                            onMouseEnter={(e) => e.target.style.transform = "scale(1.2)"}
                            onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
                        >
                            {e.icon}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid">
                {moods.map((m) => (
                    <div key={m.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 20px' }}>
                        <span style={{ fontSize: '1.5rem' }}>{m.icon}</span>
                        <span style={{ fontWeight: 'bold' }}>{m.label}</span>
                        <span style={{ fontSize: '0.8rem', color: '#a0aec0' }}>{m.date}</span>
                    </div>
                ))}
            </div>
        </section>
    );
};
export default MoodTracker;