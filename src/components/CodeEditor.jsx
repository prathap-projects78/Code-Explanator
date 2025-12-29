import React, { useState } from 'react';

const CodeEditor = ({ code, setCode }) => {
    const lineNumbers = code.split('\n').map((_, i) => i + 1);

    return (
        <div className="glass-panel" style={{
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden'
        }}>
            {/* Header */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                padding: 'var(--spacing-sm) var(--spacing-md)',
                background: 'rgba(0,0,0,0.2)',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                gap: 'var(--spacing-sm)'
            }}>
                <div style={{ display: 'flex', gap: '6px' }}>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ff5f56' }}></div>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ffbd2e' }}></div>
                    <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#27c93f' }}></div>
                </div>
                <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>main.js</span>
            </div>

            {/* Editor Area */}
            <div style={{ position: 'relative', flex: 1, overflow: 'hidden', display: 'flex' }}>
                {/* Line Numbers */}
                <div style={{
                    padding: 'var(--spacing-md) var(--spacing-sm)',
                    background: 'rgba(0,0,0,0.1)',
                    color: 'var(--color-text-muted)',
                    fontSize: '0.9rem',
                    fontFamily: 'var(--font-mono)',
                    textAlign: 'right',
                    userSelect: 'none',
                    opacity: 0.5,
                    minWidth: '40px'
                }}>
                    {lineNumbers.map(n => (
                        <div key={n} style={{ lineHeight: '1.5' }}>{n}</div>
                    ))}
                </div>

                {/* Text Input */}
                <textarea
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    spellCheck="false"
                    style={{
                        flex: 1,
                        background: 'transparent',
                        color: 'var(--color-text-main)',
                        border: 'none',
                        outline: 'none',
                        resize: 'none',
                        padding: 'var(--spacing-md)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.9rem',
                        lineHeight: '1.5',
                        whiteSpace: 'pre',
                        overflow: 'auto'
                    }}
                    placeholder="// Paste your code here..."
                />
            </div>
        </div>
    );
};

export default CodeEditor;
