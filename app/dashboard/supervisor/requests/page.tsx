'use client';

import { useState } from 'react';
import { MOCK_REQUESTS, MOCK_GROUPS } from '@/lib/mock-data';
import { Check, X, Clock } from 'lucide-react';

export default function SupervisorRequestsPage() {
    // Mock requests joined with group data
    const [requests, setRequests] = useState(MOCK_REQUESTS);

    const handleAction = (id: string, action: 'ACCEPTED' | 'REJECTED') => {
        setRequests(requests.map(r => r.id === id ? { ...r, status: action } : r));
        alert(`Request ${action}!`);
    };

    return (
        <div>
            <div className="flex-between" style={{ marginBottom: '2rem' }}>
                <div>
                    <h1 className="heading-2">Supervision Requests</h1>
                    <p className="text-muted">Manage incoming requests from student research groups.</p>
                </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {requests.length === 0 ? (
                    <div className="card" style={{ padding: '3rem', textAlign: 'center', color: 'hsl(var(--muted-foreground))' }}>
                        No pending requests.
                    </div>
                ) : (
                    requests.map(req => {
                        const groupName = MOCK_GROUPS.find(g => g.id === req.groupId)?.name || 'Unknown Group';

                        return (
                            <div key={req.id} className="card">
                                <div className="flex-between">
                                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                        <div className="flex-center" style={{ width: '40px', height: '40px', background: 'hsl(var(--accent) / 0.1)', color: 'hsl(var(--accent))', borderRadius: '50%' }}>
                                            <Clock size={20} />
                                        </div>
                                        <div>
                                            <h4 style={{ fontWeight: 600 }}>{groupName}</h4>
                                            <p className="text-muted" style={{ fontSize: '0.85rem' }}>Full Stack Development • 4 Members</p>
                                        </div>
                                    </div>

                                    {req.status === 'PENDING' ? (
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button
                                                onClick={() => handleAction(req.id, 'ACCEPTED')}
                                                className="btn btn-primary"
                                                style={{ background: 'hsl(var(--success))', fontSize: '0.9rem', padding: '0.5rem 1rem' }}
                                            >
                                                <Check size={16} /> Accept
                                            </button>
                                            <button
                                                onClick={() => handleAction(req.id, 'REJECTED')}
                                                className="btn btn-ghost"
                                                style={{ color: 'hsl(var(--destructive))', fontSize: '0.9rem', padding: '0.5rem 1rem' }}
                                            >
                                                <X size={16} /> Reject
                                            </button>
                                        </div>
                                    ) : (
                                        <span style={{ fontWeight: 600, color: req.status === 'ACCEPTED' ? 'hsl(var(--success))' : 'hsl(var(--destructive))' }}>
                                            {req.status}
                                        </span>
                                    )}
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
}
