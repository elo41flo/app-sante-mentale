const EmergencyNumbers = () => {
    const sosList = [
        { name: "Soutien Suicide", num: "3114", desc: "Gratuit et confidentiel 24/7" },
        { name: "SAMU", num: "15", desc: "Urgences médicales" },
        { name: "SOS Amitié", num: "09 72 39 40 50", desc: "Écoute anonyme 24h/24" }
    ];

    return (
        <section>
            <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>🚨 Numéros d'Urgence</h2>
                <div className="grid">
                    {sosList.map((item, index) => (
                        <div key={index} className="card" style={{ textAlign: 'center' }}>
                            <h3 style={{ margin: '0 0 10px 0' }}>{item.name}</h3>
                            <p style={{ color: '#a0aec0', fontSize: '0.9rem', marginBottom: '15px' }}>{item.desc}</p>
                            <a href={`tel:${item.num}`} className="btn-danger" style={{ display: 'block', textDecoration: 'none' }}>
                                Appeler le {item.num}
                            </a>
                        </div>
                    ))}
                </div>
        </section>
    );
};
export default EmergencyNumbers;