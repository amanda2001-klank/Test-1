'use client';

import { signIn } from 'next-auth/react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        const res = await signIn('credentials', {
            redirect: false,
            email,
            password,
        });

        if (res?.error) {
            setError('Invalid email or password');
        } else {
            router.push('/dashboard');
        }
    };

    return (
        <div className="flex-center" style={{ minHeight: '100vh', background: 'hsl(var(--surface))' }}>
            <div className="card" style={{ width: '100%', maxWidth: '400px' }}>
                <h1 className="heading-2" style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Welcome Back</h1>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Email</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="e.g. student@test.com"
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

                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Password</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="••••••••"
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

                    {error && <p style={{ color: 'hsl(var(--destructive))', fontSize: '0.9rem' }}>{error}</p>}

                    <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
                        Sign In
                    </button>
                </form>

                <div style={{ marginTop: '1.5rem', padding: '1rem', background: 'hsl(var(--background))', borderRadius: 'var(--radius-md)', fontSize: '0.85rem' }}>
                    <p style={{ fontWeight: 600, marginBottom: '0.25rem' }}>Test Credentials:</p>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                        <span className="text-muted">student@test.com</span> <span>password</span>
                        <span className="text-muted">supervisor@test.com</span> <span>password</span>
                        <span className="text-muted">panel@test.com</span> <span>password</span>
                    </div>
                </div>

                <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.9rem' }} className="text-muted">
                    Don't have an account? <Link href="/auth/register" style={{ color: 'hsl(var(--primary))', textDecoration: 'underline' }}>Register</Link>
                </p>
            </div>
        </div>
    );
}
