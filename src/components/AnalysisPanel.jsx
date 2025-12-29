import React from 'react';

const AnalysisPanel = ({ analysis, isLoading }) => {
    return (
        <div className="glass-panel" style={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden'
        }}>
            <div style={{
                padding: 'var(--spacing-md)',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <h3 style={{ fontSize: '1rem', fontWeight: '600', color: 'var(--color-accent-primary)' }}>Analysis & Debugging</h3>
                {isLoading && <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Analyzing...</span>}
            </div>

            <div style={{ flex: 1, padding: 'var(--spacing-md)', overflowY: 'auto' }}>
                {!analysis ? (
                    <div style={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--color-text-muted)',
                        textAlign: 'center',
                        opacity: 0.6
                    }}>
                        <div style={{ fontSize: '2rem', marginBottom: 'var(--spacing-sm)' }}>🔍</div>
                        <p>Select code or ask a question<br />to start debugging.</p>
                    </div>
                ) : (
                    <div className="animate-fade-in">
                        {/* Mock structured response */}
                        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                            <h4 style={{ color: 'var(--color-text-main)', marginBottom: 'var(--spacing-sm)' }}>Code Explanation</h4>
                            <p style={{ lineHeight: '1.6', color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                                {analysis.explanation}
                            </p>
                        </div>

                        {analysis.issues && analysis.issues.length > 0 && (
                            <div>
                                <h4 style={{ color: 'hsl(var(--hue-warning), 80%, 60%)', marginBottom: 'var(--spacing-sm)' }}>Potential Issues</h4>
                                <ul style={{ listStyle: 'none', padding: 0 }}>
                                    {analysis.issues.map((issue, i) => (
                                        <li key={i} style={{
                                            background: 'hsla(var(--hue-warning), 20%, 20%, 0.3)',
                                            padding: 'var(--spacing-sm)',
                                            marginBottom: 'var(--spacing-xs)',
                                            borderRadius: 'var(--radius-sm)',
                                            borderLeft: '3px solid hsl(var(--hue-warning), 80%, 60%)',
                                            fontSize: '0.9rem',
                                            color: 'var(--color-text-main)'
                                        }}>
                                            {issue}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default AnalysisPanel;
