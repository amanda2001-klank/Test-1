'use client';

import { useState } from 'react';
import { MOCK_DOCUMENTS, MOCK_RUBRIC } from '@/lib/mock-data';
import { FileText, Calculator, ChevronRight, Check } from 'lucide-react';

export default function GradingPage() {
    const [selectedDocId, setSelectedDocId] = useState<string | null>(null);
    const [scores, setScores] = useState<Record<string, number>>({});

    const pendingDocs = MOCK_DOCUMENTS.filter(d => d.status === 'UPLOADED' || d.status === 'NEEDS_CHANGES');
    const selectedDoc = MOCK_DOCUMENTS.find(d => d.id === selectedDocId);

    const calculateTotal = () => Object.values(scores).reduce((a, b) => a + b, 0);

    const handleScoreChange = (rubricId: string, score: number) => {
        setScores(prev => ({ ...prev, [rubricId]: score }));
    };

    const handleSubmitGrade = () => {
        alert(`Grade Submitted: ${calculateTotal()} / 100`);
        setSelectedDocId(null);
        setScores({});
    };

    return (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', height: 'calc(100vh - 4rem)' }}>
            {/* List Column */}
            <div>
                <h1 className="heading-2" style={{ marginBottom: '1.5rem' }}>Pending Review</h1>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {pendingDocs.map(doc => (
                        <div
                            key={doc.id}
                            className="card"
                            style={{
                                cursor: 'pointer',
                                border: selectedDocId === doc.id ? '2px solid hsl(var(--primary))' : '1px solid hsl(var(--surface-border))',
                                transition: 'all var(--transition-fast)'
                            }}
                            onClick={() => setSelectedDocId(doc.id)}
                        >
                            <div className="flex-between">
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <div className="flex-center" style={{ width: '40px', height: '40px', background: 'hsl(var(--secondary))', borderRadius: '8px' }}>
                                        <FileText size={20} />
                                    </div>
                                    <div>
                                        <h4 style={{ fontWeight: 600, fontSize: '1rem' }}>{doc.title}</h4>
                                        <p className="text-muted" style={{ fontSize: '0.85rem' }}>Group 1 • {doc.type}</p>
                                    </div>
                                </div>
                                <ChevronRight size={20} className="text-muted" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Grading Column */}
            <div className="card" style={{ display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
                {selectedDoc ? (
                    <>
                        <div style={{ paddingBottom: '1.5rem', borderBottom: '1px solid hsl(var(--surface-border))', marginBottom: '1.5rem' }}>
                            <h3 className="heading-3">{selectedDoc.title}</h3>
                            <div className="flex-between" style={{ marginTop: '0.5rem' }}>
                                <button className="btn btn-ghost" style={{ paddingLeft: 0, color: 'hsl(var(--primary))' }}>
                                    View Document
                                </button>
                                <div style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                                    {calculateTotal()} <span style={{ fontSize: '0.9rem', fontWeight: 400, color: 'hsl(var(--muted-foreground))' }}>/ 100</span>
                                </div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {MOCK_RUBRIC.map(category => (
                                <div key={category.id}>
                                    <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
                                        <label style={{ fontWeight: 600 }}>{category.category}</label>
                                        <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>
                                            {scores[category.id] || 0} / {category.maxScore}
                                        </span>
                                    </div>
                                    <p className="text-muted" style={{ fontSize: '0.8rem', marginBottom: '0.5rem' }}>
                                        {category.description}
                                    </p>
                                    <input
                                        type="range"
                                        min="0"
                                        max={category.maxScore}
                                        value={scores[category.id] || 0}
                                        onChange={(e) => handleScoreChange(category.id, Number(e.target.value))}
                                        style={{ width: '100%', cursor: 'pointer' }}
                                    />
                                </div>
                            ))}
                        </div>

                        <div style={{ marginTop: 'auto', paddingTop: '2rem' }}>
                            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Feedback Comment</label>
                            <textarea
                                className="card"
                                style={{ width: '100%', minHeight: '100px', background: 'hsl(var(--background))', resize: 'vertical' }}
                                placeholder="Provide constructive feedback..."
                            ></textarea>

                            <button onClick={handleSubmitGrade} className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                                <Check size={18} /> Submit Grade
                            </button>
                        </div>
                    </>
                ) : (
                    <div className="flex-center" style={{ height: '100%', flexDirection: 'column', color: 'hsl(var(--muted-foreground))' }}>
                        <Calculator size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                        <p>Select a document to grade</p>
                    </div>
                )}
            </div>
        </div>
    );
}
