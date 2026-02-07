'use client';

import { MOCK_GROUPS } from '@/lib/mock-data';
import { Users, ExternalLink } from 'lucide-react';

export default function ManageGroupsPage() {
    return (
        <div>
            <div className="flex-between" style={{ marginBottom: '2rem' }}>
                <div>
                    <h1 className="heading-2">Manage Groups</h1>
                    <p className="text-muted">Overview of all student research groups.</p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {MOCK_GROUPS.map(group => (
                    <div key={group.id} className="card">
                        <div className="flex-between" style={{ marginBottom: '1rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <div className="flex-center" style={{ width: '40px', height: '40px', background: 'hsl(var(--accent) / 0.1)', color: 'hsl(var(--accent))', borderRadius: '8px' }}>
                                    <Users size={20} />
                                </div>
                                <h3 className="heading-3" style={{ fontSize: '1.1rem' }}>{group.name}</h3>
                            </div>
                            <span style={{ fontSize: '0.75rem', fontWeight: 600, padding: '0.25rem 0.5rem', borderRadius: '4px', background: group.status === 'ACTIVE' ? 'hsl(var(--success) / 0.1)' : 'hsl(var(--warning) / 0.1)', color: group.status === 'ACTIVE' ? 'hsl(var(--success))' : 'hsl(var(--warning))' }}>
                                {group.status}
                            </span>
                        </div>

                        <div style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>
                            <p style={{ marginBottom: '0.5rem' }}><span className="text-muted">Supervisor:</span> <strong>{group.supervisor}</strong></p>
                            <p><span className="text-muted">Members:</span> {group.members.join(', ')}</p>
                        </div>

                        <div style={{ paddingTop: '1rem', borderTop: '1px solid hsl(var(--surface-border))' }}>
                            <button className="btn btn-ghost" style={{ width: '100%', fontSize: '0.9rem' }}>
                                View Group Details <ExternalLink size={14} style={{ marginLeft: '0.5rem' }} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
