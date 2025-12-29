import React, { useState } from 'react';

const ChatInterface = ({ messages, onSendMessage, isTyping }) => {
    const [inputObj, setInputObj] = useState('');

    const handleSend = () => {
        if (!inputObj.trim()) return;
        onSendMessage(inputObj);
        setInputObj('');
    };

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            borderLeft: '1px solid rgba(255,255,255,0.05)',
            background: 'var(--color-bg-surface)'
        }}>
            {/* Messages */}
            <div style={{ flex: 1, overflowY: 'auto', padding: 'var(--spacing-md)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                {messages.map((msg, idx) => (
                    <div key={idx} className="animate-fade-in" style={{
                        alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                        maxWidth: '85%'
                    }}>
                        <div style={{
                            padding: 'var(--spacing-sm) var(--spacing-md)',
                            borderRadius: 'var(--radius-lg)',
                            borderBottomRightRadius: msg.role === 'user' ? '4px' : 'var(--radius-lg)',
                            borderBottomLeftRadius: msg.role === 'ai' ? '4px' : 'var(--radius-lg)',
                            background: msg.role === 'user'
                                ? 'linear-gradient(135deg, var(--color-accent-secondary), var(--color-accent-primary))'
                                : 'var(--color-bg-surface-2)',
                            color: msg.role === 'user' ? '#fff' : 'var(--color-text-main)',
                            fontSize: '0.9rem',
                            lineHeight: '1.4'
                        }}>
                            {msg.content}
                        </div>
                        <div style={{
                            fontSize: '0.7rem',
                            color: 'var(--color-text-muted)',
                            marginTop: '4px',
                            textAlign: msg.role === 'user' ? 'right' : 'left',
                            opacity: 0.7
                        }}>
                            {msg.role === 'user' ? 'You' : 'AI Assistant'}
                        </div>
                    </div>
                ))}
                {isTyping && (
                    <div style={{ alignSelf: 'flex-start', padding: 'var(--spacing-sm) var(--spacing-md)', background: 'var(--color-bg-surface-2)', borderRadius: 'var(--radius-lg)' }}>
                        <span className="dot-flashing">Thinking...</span>
                    </div>
                )}
            </div>

            {/* Input Area */}
            <div style={{ padding: 'var(--spacing-md)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <div style={{
                    display: 'flex',
                    gap: 'var(--spacing-sm)',
                    background: 'var(--color-bg-deep)',
                    padding: '4px',
                    borderRadius: 'var(--radius-pill)',
                    border: '1px solid rgba(255,255,255,0.1)'
                }}>
                    <input
                        type="text"
                        value={inputObj}
                        onChange={(e) => setInputObj(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Ask about your code..."
                        style={{
                            flex: 1,
                            background: 'transparent',
                            border: 'none',
                            outline: 'none',
                            padding: '8px 16px',
                            color: 'var(--color-text-main)',
                            fontFamily: 'var(--font-main)'
                        }}
                    />
                    <button
                        onClick={handleSend}
                        style={{
                            background: 'var(--color-accent-primary)',
                            border: 'none',
                            padding: '8px 16px',
                            borderRadius: 'var(--radius-pill)',
                            color: '#fff',
                            cursor: 'pointer',
                            fontWeight: '600',
                            transition: 'transform 0.1s'
                        }}
                    >
                        Send
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ChatInterface;
