'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { LayoutDashboard, Users, FileText, CheckSquare, MessageSquare, LogOut, Settings, Search, Bot } from 'lucide-react';

export default function Sidebar() {
    const pathname = usePathname();
    const { data: session } = useSession();
    const role = session?.user?.role;

    const isActive = (path: string) => pathname === path;

    // Define menu items based on roles
    const commonItems = [
        { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    ];

    const roleItems = {
        STUDENT: [
            { name: 'My Group', href: '/dashboard/group', icon: Users },
            { name: 'Chat', href: '/dashboard/chat', icon: MessageSquare },
            { name: 'Find Supervisor', href: '/dashboard/supervisors', icon: Search },
            { name: 'Logbook', href: '/dashboard/logs', icon: CheckSquare },
            { name: 'Documents', href: '/dashboard/documents', icon: FileText },
            { name: 'AI Assistant', href: '/dashboard/ai-assistant', icon: Bot },
        ],
        SUPERVISOR: [
            { name: 'My Groups', href: '/dashboard/supervisor/groups', icon: Users },
            { name: 'Requests', href: '/dashboard/supervisor/requests', icon: Users },
            { name: 'Chat', href: '/dashboard/chat', icon: MessageSquare },
            { name: 'Review Logs', href: '/dashboard/supervisor/logs', icon: CheckSquare },
        ],
        ADMIN: [
            { name: 'All Groups', href: '/dashboard/admin/groups', icon: Users },
            { name: 'Manage Supervisors', href: '/dashboard/admin/users', icon: Settings },
        ],
        CO_SUPERVISOR: [
            { name: 'Chat', href: '/dashboard/chat', icon: MessageSquare },
        ],
        PANEL_MEMBER: [
            { name: 'Grading', href: '/dashboard/panel/grading', icon: FileText },
        ]
    };

    // @ts-ignore - dynamic index access
    const currentRoleItems = (role && roleItems[role]) ? roleItems[role] : [];
    const navItems = [...commonItems, ...currentRoleItems];

    return (
        <aside style={{
            width: '260px',
            height: '100vh',
            background: 'hsl(var(--surface))',
            borderRight: '1px solid hsl(var(--surface-border))',
            display: 'flex',
            flexDirection: 'column',
            position: 'fixed'
        }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid hsl(var(--surface-border))' }}>
                <h1 className="heading-3" style={{ color: 'hsl(var(--primary))' }}>Research<span style={{ color: 'hsl(var(--foreground))' }}>Flow</span></h1>
                <p className="text-muted" style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>{role || 'Guest'}</p>
            </div>

            <nav style={{ flex: 1, padding: '1rem' }}>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {navItems.map((item) => {
                        const active = isActive(item.href);
                        return (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.75rem',
                                        padding: '0.75rem 1rem',
                                        borderRadius: 'var(--radius-md)',
                                        color: active ? 'hsl(var(--primary))' : 'hsl(var(--foreground))',
                                        background: active ? 'hsl(var(--primary) / 0.1)' : 'transparent',
                                        fontWeight: active ? 600 : 400,
                                        transition: 'all var(--transition-fast)'
                                    }}
                                >
                                    <item.icon size={20} />
                                    {item.name}
                                </Link>
                            </li>
                        )
                    })}
                </ul>
            </nav>

            <div style={{ padding: '1rem', borderTop: '1px solid hsl(var(--surface-border))' }}>
                <button
                    onClick={() => signOut({ callbackUrl: '/auth/login' })}
                    className="btn btn-ghost"
                    style={{ width: '100%', justifyContent: 'flex-start', color: 'hsl(var(--destructive))' }}
                >
                    <LogOut size={20} />
                    Sign Out
                </button>
            </div>
        </aside>
    );
}
