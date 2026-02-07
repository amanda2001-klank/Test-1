'use client';

import { useState } from 'react';
import { MOCK_LOGS, MOCK_CYCLES } from '@/lib/mock-data';
import { Check, X, MessageSquare } from 'lucide-react';

export default function SupervisorLogsPage() {
    // Mocking "Submitted" logs not yet approved
    const [logs, setLogs] = useState(MOCK_LOGS);

    const pendingLogs = logs.filter(l => l.status === 'SUBMITTED' || l.status === 'APPROVED'); // Showing approved too for demo

    const handleApprove = (id: string) => {
        alert("Log Approved! (Mock)");
        setLogs(logs.map(l => l.id === id ? { ...l, status: 'APPROVED' } : l));
    };

    const handleReject = (id: string) => {
        const reason = prompt("Enter rejection reason:");
        if (reason) {
            alert("Log Rejected! (Mock)");
            setLogs(logs.map(l => l.id === id ? { ...l, status: 'REJECTED' } : l));
        }
    };

    return (
        <div>
            <div className="flex-between" style={{ marginBottom: '2rem' }}>
                <div>
                    <h1 className="heading-2">Review Logs</h1>
                    <p className="text-muted">Approve or reject fortnightly progress logs from your groups.</p>
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {pendingLogs.length === 0 ? (
                    <div className="card" style={{ padding: '3rem', textAlign: 'center', color: 'hsl(var(--muted-foreground))' }}>
                        No pending logs to review.
                    </div>
                ) : (
                    pendingLogs.map(log => {
                        const cycle = MOCK_CYCLES.find(c => c.id === log.cycleId);
                        return (
                            <div key={log.id} className="card">
                                <div className="flex-between" style={{ marginBottom: '1rem', borderBottom: '1px solid hsl(var(--surface-border))', paddingBottom: '0.75rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'hsl(var(--primary))', color: 'white' }} className="flex-center">
                                            S1
                                        </div>
                                        <div>
                                            <h4 style={{ fontWeight: 600 }}>Student #{log.studentId}</h4>
                                            <p style={{ fontSize: '0.8rem' }} className="text-muted">{cycle?.name}</p>
                                        </div>
                                    </div>
                                    <div style={{ fontSize: '0.9rem', fontWeight: 600, color: log.status === 'APPROVED' ? 'hsl(var(--success))' : 'hsl(var(--warning))' }}>
                                        {log.status}
                                    </div>
                                </div>

                                <div style={{ marginBottom: '1.5rem' }}>
                                    <p style={{ lineHeight: '1.5', fontSize: '0.95rem' }}>{log.content}</p>
                                    <p style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: 'hsl(var(--muted-foreground))' }}>Logged: {log.hours} Hours</p>
                                </div>

                                {log.status !== 'APPROVED' && (
                                    <div style={{ display: 'flex', gap: '1rem', paddingTop: '1rem', borderTop: '1px solid hsl(var(--surface-border))' }}>
                                        <button
                                            onClick={() => handleApprove(log.id)}
                                            className="btn"
                                            style={{ background: 'hsl(var(--success))', color: 'white', flex: 1 }}
                                        >
                                            <Check size={18} /> Approve
                                        </button>
                                        <button
                                            onClick={() => handleReject(log.id)}
                                            className="btn"
                                            style={{ background: 'hsl(var(--destructive))', color: 'white', flex: 1 }}
                                        >
                                            <X size={18} /> Reject
                                        </button>
                                    </div>
                                )}
                                {log.status === 'APPROVED' && (
                                    <div style={{ background: 'hsl(var(--success) / 0.1)', color: 'hsl(var(--success))', padding: '0.75rem', borderRadius: 'var(--radius-md)', textAlign: 'center', fontSize: '0.9rem', fontWeight: 600 }}>
                                        Values Locked & Signed
                                    </div>
                                )}
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
}
