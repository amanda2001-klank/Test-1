'use client';

import { useState } from 'react';
import { MOCK_LOGS, MOCK_CYCLES } from '@/lib/mock-data';
import { Plus, Check, Clock, AlertCircle, CheckSquare } from 'lucide-react';
import Link from 'next/link';

import LogEntryModal from '@/components/LogEntryModal';

export default function LogbookPage() {
    const [selectedCycle, setSelectedCycle] = useState(MOCK_CYCLES[0].id);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const currentLog = MOCK_LOGS.find(l => l.cycleId === selectedCycle);
    const cycle = MOCK_CYCLES.find(c => c.id === selectedCycle);

    return (
        <div>
            <LogEntryModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                cycleName={cycle?.name || ''}
            />

            <div className="flex-between" style={{ marginBottom: '2rem' }}>
                <div>
                    <h1 className="heading-2">Project Logbook</h1>
                    <p className="text-muted">Record your fortnightly progress and get supervisor approval.</p>
                </div>
                <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
                    <Plus size={18} />
                    New Entry
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '2rem' }}>
                {/* Cycle Sidebar */}
                <div className="card" style={{ padding: '1rem', height: 'fit-content' }}>
                    <h3 className="heading-3" style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Cycles</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {MOCK_CYCLES.map(c => (
                            <button
                                key={c.id}
                                onClick={() => setSelectedCycle(c.id)}
                                style={{
                                    textAlign: 'left',
                                    padding: '0.75rem',
                                    borderRadius: 'var(--radius-md)',
                                    background: selectedCycle === c.id ? 'hsl(var(--primary) / 0.1)' : 'transparent',
                                    color: selectedCycle === c.id ? 'hsl(var(--primary))' : 'hsl(var(--foreground))',
                                    fontWeight: selectedCycle === c.id ? 600 : 400,
                                    border: 'none',
                                    transition: 'all var(--transition-fast)'
                                }}
                            >
                                <div style={{ fontSize: '0.9rem' }}>{c.name}</div>
                                <div style={{ fontSize: '0.75rem', opacity: 0.7 }}>{c.status}</div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Log Content */}
                <div>
                    {currentLog ? (
                        <div className="card">
                            <div className="flex-between" style={{ marginBottom: '1.5rem', borderBottom: '1px solid hsl(var(--surface-border))', paddingBottom: '1rem' }}>
                                <div>
                                    <h3 className="heading-3">{cycle?.name}</h3>
                                    <p className="text-muted" style={{ fontSize: '0.9rem' }}>Deadline: {cycle?.deadline}</p>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    {currentLog.status === 'APPROVED' && <span className="flex-center" style={{ gap: '0.5rem', color: 'hsl(var(--success))', fontWeight: 600 }}><Check size={18} /> Approved</span>}
                                    {currentLog.status === 'SUBMITTED' && <span className="flex-center" style={{ gap: '0.5rem', color: 'hsl(var(--warning))', fontWeight: 600 }}><Clock size={18} /> Pending Review</span>}
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                <div>
                                    <h4 style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Work Summary</h4>
                                    <p style={{ lineHeight: '1.6', fontSize: '0.95rem' }}>{currentLog.content}</p>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                                    <div>
                                        <h4 style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Hours Logged</h4>
                                        <p>{currentLog.hours} hours</p>
                                    </div>
                                    <div>
                                        <h4 style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Evidence</h4>
                                        <Link href="#" style={{ color: 'hsl(var(--primary))', textDecoration: 'underline' }}>View Attachment</Link>
                                    </div>
                                </div>

                                {currentLog.supervisorComment && (
                                    <div style={{ background: 'hsl(var(--secondary))', padding: '1rem', borderRadius: 'var(--radius-md)', marginTop: '1rem' }}>
                                        <h4 style={{ fontWeight: 600, marginBottom: '0.5rem', fontSize: '0.9rem' }}>Supervisor Feedback</h4>
                                        <p style={{ fontSize: '0.9rem', fontStyle: 'italic' }}>"{currentLog.supervisorComment}"</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="card flex-center" style={{ minHeight: '300px', flexDirection: 'column', textAlign: 'center', gap: '1rem' }}>
                            <div className="flex-center" style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'hsl(var(--secondary))', color: 'hsl(var(--muted-foreground))' }}>
                                <CheckSquare size={32} />
                            </div>
                            <div>
                                <h3 className="heading-3">No Log Submitted</h3>
                                <p className="text-muted" style={{ maxWidth: '300px', margin: '0.5rem auto' }}>You haven't submitted a log for this fortnight cycle yet.</p>
                            </div>
                            <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
                                Start Entry
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
