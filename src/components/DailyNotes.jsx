import { useState, useEffect } from 'react';
import Backup from './Backup';

const DailyNotes = () => {
    const [notes, setNotes] = useState(() => {
        const saved = localStorage.getItem("mes-notes-sante");
        return saved ? JSON.parse(saved) : [];
    });
    const [currentNote, setCurrentNote] = useState("");

    useEffect(() => {
        localStorage.setItem("mes-notes-sante", JSON.stringify(notes));
    }, [notes]);

    const addNote = (e) => {
        e.preventDefault();
        if (!currentNote.trim()) return;

        const newNote = {
            id: Date.now(),
            date: new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }),
            texte: currentNote
        };

        setNotes([newNote, ...notes]);
        setCurrentNote("");
    };

    return (
        <section>
            <div className="card" style={{ marginBottom: '20px' }}>
                <h3>📝 Notes & Symptômes</h3>
                <form onSubmit={addNote} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <textarea 
                        value={currentNote}
                        onChange={(e) => setCurrentNote(e.target.value)}
                        placeholder="Ex: Aujourd'hui, un peu de vertiges après la prise de midi..."
                        style={{ 
                            width: '100%', 
                            height: '100px', 
                            padding: '10px', 
                            borderRadius: '8px', 
                            backgroundColor: '#1a202c', 
                            color: 'white',
                            border: '1px solid #4a5568',
                            resize: 'vertical'
                        }}
                    />
                    <button type="submit" className="btn-primary">Enregistrer la note</button>
                </form>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                {notes.map(note => (
                    <div key={note.id} className="card" style={{ borderLeft: '4px solid #f6e05e' }}>
                        <div style={{ fontSize: '0.8rem', color: '#a0aec0', marginBottom: '8px', textTransform: 'capitalize' }}>
                            📅 {note.date}
                        </div>
                        <p style={{ margin: 0, whiteSpace: 'pre-wrap', lineHeight: '1.5' }}>{note.texte}</p>
                        <button 
                            onClick={() => setNotes(notes.filter(n => n.id !== note.id))}
                            style={{ background: 'none', border: 'none', color: '#fc8181', cursor: 'pointer', padding: 0, marginTop: '10px', fontSize: '0.8rem' }}
                        >
                            Supprimer la note
                        </button>
                    </div>
                ))}
            </div>
            <Backup />
        </section>
    );
};

export default DailyNotes;