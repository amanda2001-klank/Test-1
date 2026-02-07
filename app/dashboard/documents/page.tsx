'use client';

import { MOCK_DOCUMENTS } from '@/lib/mock-data';
import { FileText, Upload, Download, AlertCircle, CheckCircle } from 'lucide-react';

export default function DocumentsPage() {
    const getStatusColor = (status: string) => {
        switch (status) {
            case 'ACCEPTED': return 'hsl(var(--success))';
            case 'NEEDS_CHANGES': return 'hsl(var(--destructive))';
            case 'UPLOADED': return 'hsl(var(--warning))';
            default: return 'hsl(var(--muted-foreground))';
        }
    };

    const handleUpload = (title: string) => {
        alert(`Mock Upload for: ${title}`);
    };

    return (
        <div>
            <div className="flex-between" style={{ marginBottom: '2rem' }}>
                <div>
                    <h1 className="heading-2">Document Hub</h1>
                    <p className="text-muted">Upload deliverables and track version history.</p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {MOCK_DOCUMENTS.map((doc) => (
                    <div key={doc.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <div className="flex-between">
                            <div className="flex-center" style={{ width: '40px', height: '40px', background: 'hsl(var(--primary) / 0.1)', color: 'hsl(var(--primary))', borderRadius: '8px' }}>
                                <FileText size={20} />
                            </div>
                            <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.6rem', borderRadius: '12px', border: `1px solid ${getStatusColor(doc.status)}`, color: getStatusColor(doc.status), fontWeight: 600 }}>
                                {doc.status.replace('_', ' ')}
                            </span>
                        </div>

                        <div>
                            <h3 className="heading-3" style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>{doc.title}</h3>
                            <p className="text-muted" style={{ fontSize: '0.85rem' }}>Version {doc.version} • {doc.type}</p>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', color: 'hsl(var(--muted-foreground))', marginTop: 'auto' }}>
                            <div className="flex-between">
                                <span>Deadline:</span>
                                <span>{doc.deadline}</span>
                            </div>
                            <div className="flex-between">
                                <span>Submitted:</span>
                                <span>{doc.submittedAt}</span>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid hsl(var(--surface-border))' }}>
                            <button
                                className="btn btn-ghost"
                                style={{ flex: 1, fontSize: '0.9rem' }}
                                onClick={() => alert("Downloading mock file...")}
                            >
                                <Download size={16} /> Download
                            </button>
                            <button
                                className="btn btn-primary"
                                style={{ flex: 1, fontSize: '0.9rem' }}
                                onClick={() => handleUpload(doc.title)}
                            >
                                <Upload size={16} /> Re-Upload
                            </button>
                        </div>
                    </div>
                ))}

                {/* Placeholder for Next Deliverable */}
                <div className="card" style={{ border: '1px dashed hsl(var(--surface-border))', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', minHeight: '250px', background: 'transparent' }}>
                    <div className="flex-center" style={{ width: '50px', height: '50px', background: 'hsl(var(--secondary))', borderRadius: '50%', marginBottom: '1rem', color: 'hsl(var(--muted-foreground))' }}>
                        <Upload size={24} />
                    </div>
                    <h3 className="heading-3" style={{ fontSize: '1.1rem' }}>Final Report</h3>
                    <p className="text-muted" style={{ fontSize: '0.85rem', maxWidth: '200px', margin: '0.5rem 0 1.5rem' }}>Due: Jan 15, 2027<br />PDF Format Only</p>
                    <button className="btn btn-primary" onClick={() => handleUpload("Final Report")}>
                        Upload New
                    </button>
                </div>
            </div>
        </div>
    );
}
