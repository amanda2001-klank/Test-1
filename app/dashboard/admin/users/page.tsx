'use client';

import { useState } from 'react';
import { MOCK_SUPERVISORS } from '@/lib/mock-data';
import { UserPlus, Trash2, Shield } from 'lucide-react';

export default function ManageUsersPage() {
    const [supervisors, setSupervisors] = useState(MOCK_SUPERVISORS);
    const [isFormOpen, setIsFormOpen] = useState(false);

    // Form State
    const [newName, setNewName] = useState('');
    const [newEmail, setNewEmail] = useState('');
    const [newDept, setNewDept] = useState('');

    const handleAddSupervisor = (e: React.FormEvent) => {
        e.preventDefault();
        const newSup = {
            id: `sup${Date.now()}`,
            name: newName,
            email: newEmail,
            department: newDept,
            expertise: [],
            capacity: 5,
            occupied: 0,
            interests: 'Newly added supervisor.',
            avatar: newName.charAt(0).toUpperCase()
        };

        setSupervisors([...supervisors, newSup]);
        setIsFormOpen(false);
        setNewName('');
        setNewEmail('');
        setNewDept('');
        alert("Supervisor Added Successfully!");
    };

    const handleRemove = (id: string) => {
        if (confirm("Are you sure you want to remove this supervisor? This action cannot be undone.")) {
            setSupervisors(supervisors.filter(s => s.id !== id));
        }
    };

    return (
        <div>
            <div className="flex-between" style={{ marginBottom: '2rem' }}>
                <div>
                    <h1 className="heading-2">Manage Supervisors</h1>
                    <p className="text-muted">Add or remove research supervisors from the system.</p>
                </div>
                <button className="btn btn-primary" onClick={() => setIsFormOpen(!isFormOpen)}>
                    <UserPlus size={18} />
                    {isFormOpen ? 'Close Form' : 'Add Supervisor'}
                </button>
            </div>

            {isFormOpen && (
                <div className="card" style={{ marginBottom: '2rem', border: '1px solid hsl(var(--primary))' }}>
                    <h3 className="heading-3" style={{ marginBottom: '1rem' }}>Add New Supervisor</h3>
                    <form onSubmit={handleAddSupervisor} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Full Name</label>
                            <input required type="text" value={newName} onChange={e => setNewName(e.target.value)} className="card" style={{ width: '100%', padding: '0.6rem' }} placeholder="Dr. John Doe" />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Email</label>
                            <input required type="email" value={newEmail} onChange={e => setNewEmail(e.target.value)} className="card" style={{ width: '100%', padding: '0.6rem' }} placeholder="john@university.edu" />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Department</label>
                            <input required type="text" value={newDept} onChange={e => setNewDept(e.target.value)} className="card" style={{ width: '100%', padding: '0.6rem' }} placeholder="Computer Science" />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Create Account</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="card">
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid hsl(var(--surface-border))', textAlign: 'left' }}>
                            <th style={{ padding: '0.75rem' }}>Name</th>
                            <th style={{ padding: '0.75rem' }}>Department</th>
                            <th style={{ padding: '0.75rem' }}>Capacity</th>
                            <th style={{ padding: '0.75rem', textAlign: 'right' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {supervisors.map(sup => (
                            <tr key={sup.id} style={{ borderBottom: '1px solid hsl(var(--surface-border))' }}>
                                <td style={{ padding: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <div className="flex-center" style={{ width: '32px', height: '32px', background: 'hsl(var(--primary) / 0.1)', color: 'hsl(var(--primary))', borderRadius: '50%', fontWeight: 600 }}>
                                        {sup.avatar}
                                    </div>
                                    <div>
                                        <div style={{ fontWeight: 500 }}>{sup.name}</div>
                                        <div style={{ fontSize: '0.8rem' }} className="text-muted">{sup.email}</div>
                                    </div>
                                </td>
                                <td style={{ padding: '0.75rem' }}>{sup.department}</td>
                                <td style={{ padding: '0.75rem' }}>
                                    <span style={{ fontSize: '0.85rem', padding: '0.2rem 0.6rem', borderRadius: '12px', background: 'hsl(var(--secondary))' }}>
                                        {sup.occupied} / {sup.capacity}
                                    </span>
                                </td>
                                <td style={{ padding: '0.75rem', textAlign: 'right' }}>
                                    <button
                                        onClick={() => handleRemove(sup.id)}
                                        className="btn btn-ghost"
                                        style={{ color: 'hsl(var(--destructive))', padding: '0.4rem' }}
                                        title="Remove Supervisor"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
