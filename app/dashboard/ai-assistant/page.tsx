'use client';

import { useState } from 'react';
import { Send, Bot, Sparkles, ChevronRight } from 'lucide-react';

const FAQS = [
    { q: "How do I write a literature review?", a: "Start by identifying key themes in existing research. Synthesize findings rather than just summarizing them." },
    { q: "What is the format for the final report?", a: "The final report should follow the IEEE or APA format as specified in the department guidelines. Typically includes Abstract, Intro, Methodology, Results, and Conclusion." },
    { q: "How often should I meet my supervisor?", a: "You are required to submit a log every fortnight (15 days). Physical or virtual meetings should happen at least once a month." },
];

export default function AIAssistantPage() {
    const [messages, setMessages] = useState<{ role: 'user' | 'ai', content: string }[]>([
        { role: 'ai', content: "Hello! I am your Research AI Assistant. I can help you with research methodologies, citation styles, or drafting ideas. Ask me anything!" }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSend = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = input;
        setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
        setInput('');
        setLoading(true);

        // Mock AI Response (Simulating OpenAI)
        setTimeout(() => {
            let aiResponse = "That's an interesting research topic. You might want to explore recent papers from 2024-2025 to find the latest gaps.";

            if (userMsg.toLowerCase().includes('topic')) aiResponse = "Focus on what interests you. Popular current topics include LLM optimization, Green AI, and Blockchain for Supply Chain.";
            if (userMsg.toLowerCase().includes('citation')) aiResponse = "For citations, always use a manager like Zotero. Are you using IEEE or APA style?";

            setMessages(prev => [...prev, { role: 'ai', content: aiResponse }]);
            setLoading(false);
        }, 1000);
    };

    return (
        <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '2rem', height: 'calc(100vh - 4rem)' }}>
            {/* FAQ Sidebar */}
            <div className="card" style={{ height: 'fit-content' }}>
                <h3 className="heading-3" style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Sparkles size={20} color="hsl(var(--primary))" /> Common FAQs
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {FAQS.map((faq, i) => (
                        <details key={i} style={{ padding: '0.5rem', borderBottom: '1px solid hsl(var(--surface-border))', cursor: 'pointer' }}>
                            <summary style={{ fontWeight: 500, fontSize: '0.9rem', marginBottom: '0.5rem' }}>{faq.q}</summary>
                            <p style={{ fontSize: '0.85rem', color: 'hsl(var(--muted-foreground))', lineHeight: '1.4' }}>{faq.a}</p>
                        </details>
                    ))}
                </div>
            </div>

            {/* Chat Area */}
            <div className="card" style={{ display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}>
                <div style={{ padding: '1rem', borderBottom: '1px solid hsl(var(--surface-border))', background: 'hsl(var(--secondary) / 0.3)' }}>
                    <h3 className="heading-3" style={{ fontSize: '1rem' }}>Research Assistant (AI)</h3>
                </div>

                <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {messages.map((m, i) => (
                        <div key={i} style={{ display: 'flex', gap: '1rem', flexDirection: m.role === 'user' ? 'row-reverse' : 'row' }}>
                            <div className="flex-center" style={{ width: '36px', height: '36px', borderRadius: '50%', background: m.role === 'ai' ? 'hsl(var(--primary))' : 'hsl(var(--accent))', color: 'white', flexShrink: 0 }}>
                                {m.role === 'ai' ? <Bot size={20} /> : <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>ME</span>}
                            </div>
                            <div style={{
                                padding: '1rem',
                                borderRadius: 'var(--radius-md)',
                                background: m.role === 'ai' ? 'hsl(var(--secondary))' : 'hsl(var(--primary) / 0.1)',
                                color: 'hsl(var(--foreground))',
                                maxWidth: '80%',
                                lineHeight: '1.5'
                            }}>
                                {m.content}
                            </div>
                        </div>
                    ))}
                    {loading && (
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <div className="flex-center" style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'hsl(var(--primary))', color: 'white' }}><Bot size={20} /></div>
                            <div style={{ padding: '1rem', borderRadius: 'var(--radius-md)', background: 'hsl(var(--secondary))', color: 'hsl(var(--muted-foreground))' }}>Thinking...</div>
                        </div>
                    )}
                </div>

                <form onSubmit={handleSend} style={{ padding: '1rem', borderTop: '1px solid hsl(var(--surface-border))' }}>
                    <div style={{ position: 'relative' }}>
                        <input
                            type="text"
                            placeholder="Ask about research..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '0.85rem 3rem 0.85rem 1rem',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid hsl(var(--surface-border))',
                                background: 'hsl(var(--background))',
                                color: 'hsl(var(--foreground))'
                            }}
                        />
                        <button
                            type="submit"
                            style={{
                                position: 'absolute',
                                right: '0.5rem',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                background: 'transparent',
                                border: 'none',
                                color: 'hsl(var(--primary))',
                                padding: '0.5rem',
                                cursor: 'pointer'
                            }}
                        >
                            <Send size={18} />
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
