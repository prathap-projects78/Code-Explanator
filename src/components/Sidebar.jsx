import React from 'react';

const Sidebar = ({ activeItem, setActiveItem }) => {

    const navItems = [
        { id: 'editor', label: 'Code Editor', icon: '⚡' },
        { id: 'chat', label: 'AI Assistant', icon: '🤖' },
        { id: 'settings', label: 'Settings', icon: '⚙️' }
    ];

    return (
        <aside style={{
            width: '260px',
            height: '100%',
            backgroundColor: 'var(--color-bg-surface)',
            borderRight: '1px solid rgba(255,255,255,0.05)',
            display: 'flex',
            flexDirection: 'column',
            padding: 'var(--spacing-md)'
        }}>
            <div style={{ padding: '0 var(--spacing-sm) var(--spacing-xl)' }}>
                <h1 style={{
                    fontSize: '1.25rem',
                    fontWeight: '700',
                    background: 'linear-gradient(to right, var(--color-accent-primary), var(--color-accent-secondary))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    letterSpacing: '-0.5px'
                }}>
                    CodeMentor AI
                </h1>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '4px' }}>
                    Personal Debugging Guide
                </div>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xs)' }}>
                {navItems.map(item => (
                    <button
                        key={item.id}
                        onClick={() => setActiveItem(item.id)}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 'var(--spacing-sm)',
                            padding: 'var(--spacing-sm) var(--spacing-md)',
                            borderRadius: 'var(--radius-sm)',
                            border: 'none',
                            background: activeItem === item.id ? 'hsla(var(--hue-primary), 50%, 30%, 0.3)' : 'transparent',
                            color: activeItem === item.id ? 'var(--color-accent-primary)' : 'var(--color-text-muted)',
                            cursor: 'pointer',
                            textAlign: 'left',
                            transition: 'all 0.2s ease',
                            fontFamily: 'var(--font-main)',
                            fontSize: '0.9rem',
                            fontWeight: activeItem === item.id ? '500' : '400'
                        }}
                        onMouseEnter={(e) => {
                            if (activeItem !== item.id) e.target.style.color = 'var(--color-text-main)'
                        }}
                        onMouseLeave={(e) => {
                            if (activeItem !== item.id) e.target.style.color = 'var(--color-text-muted)'
                        }}
                    >
                        <span>{item.icon}</span>
                        {item.label}
                    </button>
                ))}
            </nav>

            <div style={{ marginTop: 'auto' }}>
                <div className="glass-panel" style={{
                    padding: 'var(--spacing-md)',
                    borderRadius: 'var(--radius-md)',
                    fontSize: '0.8rem'
                }}>
                    <div style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-xs)' }}>System Status</div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--color-success)' }}>
                        <span style={{
                            width: '8px', height: '8px',
                            backgroundColor: 'hsl(var(--hue-success), 70%, 50%)',
                            borderRadius: '50%',
                            boxShadow: '0 0 10px hsl(var(--hue-success), 70%, 50%)'
                        }}></span>
                        Online
                    </div>
                </div>
            </div>
        </aside >
    );
};

export default Sidebar;
