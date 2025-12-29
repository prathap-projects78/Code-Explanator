import React, { useState, useEffect } from 'react';

const SettingsPanel = ({ onClose }) => {
    const [apiKey, setApiKey] = useState('');
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        const key = localStorage.getItem('gemini_api_key') || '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';
        if (key) {
            setApiKey(key);
            // Auto-save to local storage if it's the hardcoded default and nothing is there
            if (!localStorage.getItem('gemini_api_key')) {
                localStorage.setItem('gemini_api_key', key);
            }
        }
    }, []);

    const handleSave = () => {
        localStorage.setItem('gemini_api_key', apiKey.trim());
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    return (
        <div style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.8)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 100
        }}>
            <div className="glass-panel" style={{
                width: '400px',
                padding: 'var(--spacing-lg)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid rgba(255,255,255,0.1)'
            }}>
                <h2 style={{ marginBottom: 'var(--spacing-md)', fontSize: '1.2rem', color: '#fff' }}>⚙️ Settings</h2>

                <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                    <label style={{ display: 'block', marginBottom: 'var(--spacing-sm)', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                        Google Gemini API Key
                    </label>
                    <input
                        type="password"
                        value={apiKey}
                        onChange={(e) => setApiKey(e.target.value)}
                        placeholder="AIzaSy..."
                        style={{
                            width: '100%',
                            padding: '10px',
                            borderRadius: 'var(--radius-sm)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            background: 'rgba(0,0,0,0.3)',
                            color: '#fff',
                            outline: 'none',
                            fontFamily: 'var(--font-mono)'
                        }}
                    />
                    <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '8px' }}>
                        Get your free key at <a href="https://aistudio.google.com/app/apikey" target="_blank" style={{ color: 'var(--color-accent-primary)' }}>Google AI Studio</a>.
                        Stored locally in your browser.
                    </p>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--spacing-sm)' }}>
                    <button
                        onClick={onClose}
                        style={{
                            padding: '8px 16px',
                            background: 'transparent',
                            color: 'var(--color-text-muted)',
                            border: 'none',
                            cursor: 'pointer'
                        }}
                    >
                        Close
                    </button>
                    <button
                        onClick={handleSave}
                        style={{
                            padding: '8px 20px',
                            background: 'var(--color-accent-primary)',
                            color: '#fff',
                            border: 'none',
                            borderRadius: 'var(--radius-pill)',
                            cursor: 'pointer',
                            fontWeight: '600'
                        }}
                    >
                        {saved ? 'Saved!' : 'Save Key'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SettingsPanel;
