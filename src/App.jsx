import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import CodeEditor from './components/CodeEditor';
import ChatInterface from './components/ChatInterface';
import AnalysisPanel from './components/AnalysisPanel';

import { ragEngine } from './services/ragEngine';

import SettingsPanel from './components/SettingsPanel';


function App() {
  const [code, setCode] = useState('// Write your code here\nfunction example() {\n  console.log("Hello World");\n}');
  const [messages, setMessages] = useState([
    { role: 'ai', content: 'Hello! I am your personal debugging guide. Paste your code or ask me anything.' }
  ]);
  const [analysis, setAnalysis] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  const [activeView, setActiveView] = useState('editor');
  const [showSettings, setShowSettings] = useState(false);

  // Sync Sidebar active item
  const handleNavChange = (id) => {
    setActiveView(id);
    if (id === 'settings') {
      setShowSettings(true);
      // Revert nav to previous after opening modal, or keep it. 
      // Let's keep it 'settings' for visual feedback, but maybe overlay.
    }
  };

  const handleSendMessage = async (text) => {
    // Add user message
    const newMsg = { role: 'user', content: text };
    setMessages(prev => [...prev, newMsg]);
    setIsTyping(true);

    // Call RAG Engine
    // Visual feedback that code is being looked at
    const codeSnippet = code.length > 50 ? code.substring(0, 50) + '...' : code;
    // Optional: We could add a system message or just rely on the typing indicator. 
    // Let's rely on the AI response referencing it, but we'll ensure state is fresh.

    console.log("Analyzing Code:", codeSnippet); // Debug for browser console

    const response = await ragEngine.generateAnalysis(text, code);

    setIsTyping(false);
    setMessages(prev => [...prev, { role: 'ai', content: response.content }]);
    if (response.analysis) {
      setAnalysis(response.analysis);
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden' }}>
      {/* Lifted Sidebar out of Layout to pass props, or we can update Layout to accept sidebar props. 
           For now, let's just inline the structure similar to Layout to avoid changing Layout signature too much
           OR just clone Layout and pass props. 
           Wait, Layout children is the main content. Sidebar is hardcoded in Layout.
           I need to modify Layout to accept Sidebar props or slot.
           
           Easier path: Update Layout to export the structure or pass props.
           Let's assume I modify Layout to take `sidebarProps`.
       */}
      <Sidebar activeItem={activeView} setActiveItem={handleNavChange} />

      <main style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: 'var(--color-bg-deep)'
      }}>
        <div style={{
          position: 'absolute', top: '-20%', right: '-10%', width: '600px', height: '600px',
          background: 'radial-gradient(circle, hsla(var(--hue-primary), 80%, 40%, 0.08) 0%, transparent 70%)',
          pointerEvents: 'none', zIndex: 0
        }}></div>

        <div style={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex' }}>
          {/* Left: Editor (40%) */}
          <div style={{ flex: '4', padding: 'var(--spacing-md)', paddingRight: 0 }}>
            <CodeEditor code={code} setCode={setCode} />
          </div>

          {/* Middle: Analysis/Context (30%) */}
          <div style={{ flex: '3', padding: 'var(--spacing-md)', paddingRight: 0 }}>
            <AnalysisPanel analysis={analysis} isLoading={isTyping} />
          </div>

          {/* Right: Chat (30%) */}
          <div style={{ flex: '3' }}>
            <ChatInterface
              messages={messages}
              onSendMessage={handleSendMessage}
              isTyping={isTyping}
            />
          </div>
        </div>
      </main>

      {showSettings && <SettingsPanel onClose={() => { setShowSettings(false); setActiveView('editor'); }} />}
    </div>
  );
}

export default App;
