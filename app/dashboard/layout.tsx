'use client';

import Sidebar from '@/components/Sidebar';
import { SessionProvider } from 'next-auth/react';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <SessionProvider>
            <div style={{ display: 'flex' }}>
                <Sidebar />
                <main style={{
                    flex: 1,
                    marginLeft: '260px', /* Width of sidebar */
                    minHeight: '100vh',
                    background: 'hsl(var(--background))',
                    padding: '2rem'
                }}>
                    {children}
                </main>
            </div>
        </SessionProvider>
    );
}
