'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

interface LogEntryModalProps {
    isOpen: boolean;
    onClose: () => void;
    cycleName: string;
}

export default function LogEntryModal({ isOpen, onClose, cycleName }: LogEntryModalProps) {
    if (!isOpen) return null;

    const [content, setContent] = useState('');
    const [hours, setHours] = useState(0);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Log Submitted! (Mock)");
        onClose();
    };

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
        }}>
            <div className="card" style={{ width: '100%', maxWidth: '500px', borderRadius: 'var(--radius-lg)' }}>
                <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
                    <h3 className="heading-3">New Log Entry</h3>
                    <button onClick={onClose} className="btn btn-ghost" style={{ padding: '0.25rem' }}>
                        <X size={20} />
                    </button>
                </div>

                <p className="text-muted" style={{ marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                    Submitting for: <strong>{cycleName}</strong>
                </p>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Work Summary</label>
                        <textarea
                            required
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            placeholder="Describe what you achieved this fortnight..."
                            rows={5}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid hsl(var(--surface-border))',
                                background: 'hsl(var(--background))',
                                color: 'hsl(var(--foreground))',
                                fontFamily: 'inherit'
                            }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Hours Spent</label>
                        <input
                            type="number"
                            required
                            min={0}
                            value={hours}
                            onChange={(e) => setHours(Number(e.target.value))}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid hsl(var(--surface-border))',
                                background: 'hsl(var(--background))',
                                color: 'hsl(var(--foreground))'
                            }}
                        />
                    </div>

                    <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                        <button type="button" onClick={onClose} className="btn btn-ghost">Cancel</button>
                        <button type="submit" className="btn btn-primary">Submit Log</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
