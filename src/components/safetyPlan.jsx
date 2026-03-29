import { useState, useEffect } from 'react';

const SafetyPlan = () => {
    const [actions, setActions] = useState(() => {
        const saved = localStorage.getItem("mon-plan-securite");
        return saved ? JSON.parse(saved) : [{ id: 1, texte: "Faire 5 min de respiration" }];
    });
    const [input, setInput] = useState("");

    useEffect(() => localStorage.setItem("mon-plan-securite", JSON.stringify(actions)), [actions]);

    const addAction = (e) => {
        e.preventDefault();
        if (!input.trim()) return;
        setActions([...actions, { id: Date.now(), texte: input }]);
        setInput("");
    };

    return (
        <section>
            <h2 style={{ textAlign: 'center' }}>🛡️ Mon Plan de Sécurité</h2>
                <form onSubmit={addAction} className="card" style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                    <input style={{ flex: 1 }} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Action apaisante..." />
                    <button type="submit" className="btn-primary">+</button>
                </form>

                <div className="grid">
                    {actions.map(a => (
                        <div key={a.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', borderLeft: '4px solid #4fd1c5' }}>
                            <span>{a.texte}</span>
                            <button onClick={() => setActions(actions.filter(x => x.id !== a.id))} style={{ background: 'none', border: 'none', color: '#fc8181' }}>✕</button>
                        </div>
                    ))}
                </div>
        </section>
    );
};
export default SafetyPlan;