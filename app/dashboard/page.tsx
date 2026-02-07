'use client';

import { useSession } from 'next-auth/react';

export default function DashboardPage() {
    const { data: session } = useSession();

    return (
        <div>
            <header className="flex-between" style={{ marginBottom: '2rem' }}>
                <div>
                    <h1 className="heading-2">Dashboard</h1>
                    <p className="text-muted">Welcome back, {session?.user?.name || 'User'}</p>
                </div>
                <div className="card" style={{ padding: '0.5rem 1rem' }}>
                    <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>{new Date().toLocaleDateString()}</span>
                </div>
            </header>

            {/* Request Status Banner for Students */}
            {session?.user?.role === 'STUDENT' && (
                <div className="card" style={{ marginBottom: '2rem', borderLeft: '4px solid hsl(var(--primary))', background: 'hsl(var(--primary) / 0.05)' }}>
                    <h3 className="heading-3" style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>Supervisor Request Status</h3>
                    <div className="flex-between">
                        <p style={{ fontSize: '0.9rem' }}>You have requested supervision from <strong>Dr. Robert AI</strong>.</p>
                        <span style={{ padding: '0.25rem 0.75rem', borderRadius: '99px', background: 'hsl(var(--warning) / 0.2)', color: 'hsl(var(--warning))', fontWeight: 600, fontSize: '0.85rem' }}>
                            PENDING
                        </span>
                    </div>
                </div>
            )}

            {/* Quick Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="card">
                    <p className="text-muted" style={{ fontSize: '0.85rem' }}>Next Deadline</p>
                    <h3 className="heading-3" style={{ marginTop: '0.25rem' }}>Oct 15</h3>
                    <p style={{ fontSize: '0.8rem', color: 'hsl(var(--primary))' }}>Fortnight 1 Log</p>
                </div>
                <div className="card">
                    <p className="text-muted" style={{ fontSize: '0.85rem' }}>Pending Tasks</p>
                    <h3 className="heading-3" style={{ marginTop: '0.25rem' }}>3</h3>
                    <p style={{ fontSize: '0.8rem' }}>2 Logs, 1 Doc</p>
                </div>
                <div className="card">
                    <p className="text-muted" style={{ fontSize: '0.85rem' }}>System Status</p>
                    <h3 className="heading-3" style={{ marginTop: '0.25rem' }}>Active</h3>
                    <p style={{ fontSize: '0.8rem', color: 'hsl(var(--success))' }}>All systems operational</p>
                </div>
            </div>

            {/* Content Area Example */}
            <div className="card" style={{ minHeight: '300px' }}>
                <h3 className="heading-3" style={{ marginBottom: '1rem' }}>Recent Activity</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: 'hsl(var(--muted-foreground))' }}>
                    <p style={{ fontSize: '0.9rem', paddingBottom: '0.5rem', borderBottom: '1px solid hsl(var(--surface-border))' }}>
                        <strong>System</strong>: Welcome to ResearchFlow v1.0
                    </p>
                    <p style={{ fontSize: '0.9rem', paddingBottom: '0.5rem', borderBottom: '1px solid hsl(var(--surface-border))' }}>
                        <strong>Admin</strong>: Please complete your group profile by Friday.
                    </p>
                </div>
            </div>
        </div>
    );
}
