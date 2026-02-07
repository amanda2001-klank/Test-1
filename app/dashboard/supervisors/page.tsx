'use client';

import { useState } from 'react';
import { MOCK_SUPERVISORS } from '@/lib/mock-data';
import { Search, Filter, UserPlus } from 'lucide-react';

export default function SupervisorsPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedTag, setSelectedTag] = useState('All');

    // Extract all unique tags
    const allTags = ['All', ...Array.from(new Set(MOCK_SUPERVISORS.flatMap(s => s.expertise)))];

    const filteredSupervisors = MOCK_SUPERVISORS.filter(s => {
        const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            s.interests.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesTag = selectedTag === 'All' || s.expertise.includes(selectedTag);
        return matchesSearch && matchesTag;
    });

    const handleRequest = (id: string, name: string) => {
        alert(`Request sent to ${name}! (Mock Action)`);
        // In real app, this would call an API
    };

    return (
        <div>
            <div className="flex-between" style={{ marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <h1 className="heading-2">Find a Supervisor</h1>
                    <p className="text-muted">Browse faculty members and request supervision for your project.</p>
                </div>

                {/* Search & Filter Controls */}
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <div style={{ position: 'relative' }}>
                        <Search size={18} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'hsl(var(--muted-foreground))' }} />
                        <input
                            type="text"
                            placeholder="Search supervisors..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{
                                padding: '0.6rem 1rem 0.6rem 2.5rem',
                                borderRadius: 'var(--radius-full)',
                                border: '1px solid hsl(var(--surface-border))',
                                width: '250px',
                                fontSize: '0.9rem'
                            }}
                        />
                    </div>

                    <select
                        value={selectedTag}
                        onChange={(e) => setSelectedTag(e.target.value)}
                        style={{
                            padding: '0.6rem 2rem 0.6rem 1rem',
                            borderRadius: 'var(--radius-full)',
                            border: '1px solid hsl(var(--surface-border))',
                            cursor: 'pointer',
                            appearance: 'none',
                            backgroundImage: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%23000%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")',
                            backgroundRepeat: 'no-repeat',
                            backgroundPosition: 'right 0.7rem top 50%',
                            backgroundSize: '0.65em auto'
                        }}
                    >
                        {allTags.map(tag => (
                            <option key={tag} value={tag}>{tag}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {filteredSupervisors.map(sup => {
                    const isFull = sup.occupied >= sup.capacity;
                    const percentage = (sup.occupied / sup.capacity) * 100;

                    return (
                        <div key={sup.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', border: isFull ? '1px solid hsl(var(--destructive) / 0.3)' : '1px solid hsl(var(--surface-border))' }}>
                            <div className="flex-between">
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <div className="flex-center" style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'hsl(var(--primary))', color: 'white', fontWeight: 600 }}>
                                        {sup.avatar}
                                    </div>
                                    <div>
                                        <h3 className="heading-3" style={{ fontSize: '1.1rem' }}>{sup.name}</h3>
                                        <p className="text-muted" style={{ fontSize: '0.8rem' }}>{sup.department}</p>
                                    </div>
                                </div>
                                {isFull ? (
                                    <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem', borderRadius: '4px', background: 'hsl(var(--destructive) / 0.1)', color: 'hsl(var(--destructive))', fontWeight: 600 }}>FULL</span>
                                ) : (
                                    <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem', borderRadius: '4px', background: 'hsl(var(--success) / 0.1)', color: 'hsl(var(--success))', fontWeight: 600 }}>OPEN</span>
                                )}
                            </div>

                            <div style={{ fontSize: '0.9rem' }}>
                                <p style={{ marginBottom: '0.5rem' }}><strong>Expertise:</strong></p>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                    {sup.expertise.map(tag => (
                                        <span key={tag} style={{ fontSize: '0.75rem', padding: '0.2rem 0.6rem', borderRadius: '12px', background: 'hsl(var(--secondary))', color: 'hsl(var(--secondary-foreground))' }}>
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <p className="text-muted" style={{ fontSize: '0.85rem', lineHeight: '1.4' }}>
                                {sup.interests}
                            </p>

                            <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid hsl(var(--surface-border))' }}>
                                <div className="flex-between" style={{ marginBottom: '0.75rem', fontSize: '0.8rem' }}>
                                    <span>Availability</span>
                                    <span>{sup.occupied} / {sup.capacity} Groups</span>
                                </div>
                                <div style={{ width: '100%', height: '6px', background: 'hsl(var(--secondary))', borderRadius: '99px', overflow: 'hidden' }}>
                                    <div style={{ width: `${percentage}%`, height: '100%', background: isFull ? 'hsl(var(--destructive))' : 'hsl(var(--primary))' }}></div>
                                </div>

                                <button
                                    disabled={isFull}
                                    onClick={() => handleRequest(sup.id, sup.name)}
                                    className="btn btn-primary"
                                    style={{ width: '100%', marginTop: '1rem', opacity: isFull ? 0.5 : 1, cursor: isFull ? 'not-allowed' : 'pointer' }}
                                >
                                    <UserPlus size={16} />
                                    Request Supervision
                                </button>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    );
}
