'use client';

import { useState } from 'react';
import { MOCK_MESSAGES } from '@/lib/mock-data';
import { Send, Hash, User } from 'lucide-react';

export default function ChatPage() {
    const [activeChannel, setActiveChannel] = useState('general');
    const [newMessage, setNewMessage] = useState('');
    const [messages, setMessages] = useState(MOCK_MESSAGES);

    const channels = ['general', 'supervisor', 'announcements'];

    const currentMessages = messages.filter(m => m.channel === activeChannel);

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        const msg = {
            id: Date.now().toString(),
            senderId: '1', // Mock current user
            senderName: 'You',
            content: newMessage,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            channel: activeChannel
        };

        setMessages([...messages, msg]);
        setNewMessage('');
    };

    return (
        <div className="card" style={{ display: 'grid', gridTemplateColumns: '200px 1fr', height: 'calc(100vh - 4rem)', padding: 0, overflow: 'hidden' }}>

            {/* Sidebar */}
            <div style={{ background: 'hsl(var(--secondary) / 0.3)', borderRight: '1px solid hsl(var(--surface-border))', padding: '1rem' }}>
                <h3 className="heading-3" style={{ fontSize: '1rem', marginBottom: '1rem', color: 'hsl(var(--muted-foreground))', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Channels</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    {channels.map(channel => (
                        <button
                            key={channel}
                            onClick={() => setActiveChannel(channel)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                padding: '0.5rem 0.75rem',
                                borderRadius: 'var(--radius-md)',
                                border: 'none',
                                background: activeChannel === channel ? 'hsl(var(--background))' : 'transparent',
                                color: activeChannel === channel ? 'hsl(var(--foreground))' : 'hsl(var(--muted-foreground))',
                                fontWeight: activeChannel === channel ? 600 : 400,
                                cursor: 'pointer',
                                textAlign: 'left'
                            }}
                        >
                            <Hash size={16} /> {channel}
                        </button>
                    ))}
                </div>
            </div>

            {/* Chat Area */}
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                {/* Header */}
                <div style={{ padding: '1rem', borderBottom: '1px solid hsl(var(--surface-border))', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Hash size={20} className="text-muted" />
                    <h3 className="heading-3" style={{ fontSize: '1.1rem' }}>{activeChannel}</h3>
                </div>

                {/* Messages */}
                <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {currentMessages.length === 0 ? (
                        <div className="flex-center" style={{ height: '100%', color: 'hsl(var(--muted-foreground))', fontStyle: 'italic' }}>
                            No messages in #{activeChannel} yet.
                        </div>
                    ) : (
                        currentMessages.map(msg => {
                            const isMe = msg.senderName === 'You';
                            return (
                                <div key={msg.id} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', alignSelf: isMe ? 'flex-end' : 'flex-start', maxWidth: '70%', flexDirection: isMe ? 'row-reverse' : 'row' }}>
                                    <div className="flex-center" style={{ width: '32px', height: '32px', borderRadius: '50%', background: isMe ? 'hsl(var(--primary))' : 'hsl(var(--secondary))', color: isMe ? 'white' : 'hsl(var(--muted-foreground))', flexShrink: 0 }}>
                                        <User size={16} />
                                    </div>
                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '0.25rem', flexDirection: isMe ? 'row-reverse' : 'row' }}>
                                            <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{msg.senderName}</span>
                                            <span style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))' }}>{msg.timestamp}</span>
                                        </div>
                                        <div style={{
                                            padding: '0.75rem 1rem',
                                            borderRadius: 'var(--radius-md)',
                                            background: isMe ? 'hsl(var(--primary))' : 'hsl(var(--secondary))',
                                            color: isMe ? 'white' : 'hsl(var(--foreground))',
                                            lineHeight: '1.5',
                                            fontSize: '0.95rem',
                                            borderTopRightRadius: isMe ? 0 : 'var(--radius-md)',
                                            borderTopLeftRadius: isMe ? 'var(--radius-md)' : 0
                                        }}>
                                            {msg.content}
                                        </div>
                                    </div>
                                </div>
                            )
                        })
                    )}
                </div>

                {/* Input */}
                <form onSubmit={handleSend} style={{ padding: '1rem', borderTop: '1px solid hsl(var(--surface-border))', background: 'hsl(var(--surface))' }}>
                    <div style={{ position: 'relative' }}>
                        <input
                            type="text"
                            placeholder={`Message #${activeChannel}...`}
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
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
