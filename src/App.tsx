import { useState, useEffect } from 'react';
import CodeMirror from '@uiw/react-codemirror';
import { html } from '@codemirror/lang-html';
import { css } from '@codemirror/lang-css';
import { javascript } from '@codemirror/lang-javascript';
import { Play, Bug, Info, CheckCircle, AlertTriangle, ArrowRight } from 'lucide-react';
import { challenges } from './challenges';

type Tab = 'html' | 'css' | 'js';

function App() {
  const [challengeIndex, setChallengeIndex] = useState(0);
  const challenge = challenges[challengeIndex];

  const [activeTab, setActiveTab] = useState<Tab>('html');
  const [htmlCode, setHtmlCode] = useState(challenge.initialHtml);
  const [cssCode, setCssCode] = useState(challenge.initialCss);
  const [jsCode, setJsCode] = useState(challenge.initialJs);
  const [srcDoc, setSrcDoc] = useState('');
  const [hintIndex, setHintIndex] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [isDone, setIsDone] = useState(false);
  const [errorMessages, setErrorMessages] = useState<string[]>([]);

  useEffect(() => {
    // Reset state when challenge changes
    setHtmlCode(challenge.initialHtml);
    setCssCode(challenge.initialCss);
    setJsCode(challenge.initialJs);
    setHintIndex(0);
    setShowSolution(false);
    setIsDone(false);
    setErrorMessages([]);
    setActiveTab('html');
  }, [challengeIndex, challenge]);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setSrcDoc(`
        <html>
          <head>
            <style>${cssCode}</style>
          </head>
          <body>
            ${htmlCode}
            <script>
              try {
                ${jsCode}
              } catch (e) {
                console.error(e);
              }
            </script>
          </body>
        </html>
      `);
    }, 250);
    return () => clearTimeout(timeout);
  }, [htmlCode, cssCode, jsCode]);

  const handleGiveUp = () => {
    setHtmlCode(challenge.correctHtml);
    setCssCode(challenge.correctCss);
    setJsCode(challenge.correctJs);
    setShowSolution(true);
    setIsDone(true);
    setErrorMessages([]);
  };

  const handleDone = () => {
    const errors = challenge.checkAnswers(htmlCode, cssCode, jsCode);
    if (errors.length > 0) {
      setErrorMessages(errors);
    } else {
      setErrorMessages([]);
      setIsDone(true);
      alert("🎉 Selamat! Kamu telah menyelesaikan Tantangan ini dengan sempurna secara mandiri.");
    }
  };

  const handleNextChallenge = () => {
    if (challengeIndex < challenges.length - 1) {
      setChallengeIndex(prev => prev + 1);
    } else {
      alert("Kamu sudah menyelesaikan semua tantangan! Selamat!");
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <div className="header-title" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Bug size={24} color="#6d28d9" />
            <span>Debugging Challenge</span>
          </div>
          
          <select 
            value={challengeIndex} 
            onChange={(e) => setChallengeIndex(Number(e.target.value))}
            style={{ 
              background: 'rgba(255, 255, 255, 0.1)', 
              color: 'var(--text-primary)', 
              border: '1px solid var(--panel-border)', 
              borderRadius: '4px',
              padding: '6px 12px',
              fontSize: '0.9rem',
              cursor: 'pointer',
              outline: 'none'
            }}
          >
            {challenges.map((c, i) => (
              <option key={c.id} value={i} style={{ background: '#1e1e1e', color: 'white' }}>
                Nomor {i + 1}: {c.title}
              </option>
            ))}
          </select>
        </div>
      </header>

      <main className="main-content">
        <div className="left-panel">
          <div className="glass-panel editor-container">
            <div className="editor-tabs">
              <button 
                className={`editor-tab ${activeTab === 'html' ? 'active' : ''}`}
                onClick={() => setActiveTab('html')}
              >
                index.html
              </button>
              <button 
                className={`editor-tab ${activeTab === 'css' ? 'active' : ''}`}
                onClick={() => setActiveTab('css')}
              >
                style.css
              </button>
              <button 
                className={`editor-tab ${activeTab === 'js' ? 'active' : ''}`}
                onClick={() => setActiveTab('js')}
              >
                script.js
              </button>
            </div>
            
            <div className="editor-content">
              {activeTab === 'html' && (
                <CodeMirror
                  value={htmlCode}
                  height="100%"
                  extensions={[html()]}
                  theme="dark"
                  onChange={(val) => setHtmlCode(val)}
                  readOnly={showSolution}
                />
              )}
              {activeTab === 'css' && (
                <CodeMirror
                  value={cssCode}
                  height="100%"
                  extensions={[css()]}
                  theme="dark"
                  onChange={(val) => setCssCode(val)}
                  readOnly={showSolution}
                />
              )}
              {activeTab === 'js' && (
                <CodeMirror
                  value={jsCode}
                  height="100%"
                  extensions={[javascript()]}
                  theme="dark"
                  onChange={(val) => setJsCode(val)}
                  readOnly={showSolution}
                />
              )}
            </div>
          </div>
        </div>

        <div className="right-panel">
          <div className="glass-panel preview-container">
            <div className="panel-header">
              <Play size={16} />
              Live Preview
            </div>
            <iframe
              title="preview"
              className="preview-frame"
              srcDoc={srcDoc}
              sandbox="allow-scripts"
            />
          </div>

          <div className="glass-panel bug-report-container" style={{ height: 'auto', flex: 1, overflowY: 'auto' }}>
            <div className="panel-header" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Info size={16} /> Instruksi & Bantuan
            </div>
            
            <div className="bug-report-content">
              {!showSolution ? (
                <div className="instructions-content">
                  <h3 style={{ marginBottom: '5px', fontSize: '1.2rem', color: 'white' }}>{challenge.title}</h3>
                  <p style={{ marginBottom: '16px', fontSize: '0.9rem', lineHeight: '1.5', color: 'var(--text-secondary)' }}>
                    {challenge.description}
                  </p>
                  
                  <h3 style={{ marginBottom: '10px', fontSize: '1rem', color: 'var(--accent-color)' }}>🤖 Asisten Bantuan Lokal</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
                    Mentok? Kamu bisa meminta petunjuk kepada asisten, tapi cobalah periksa sendiri terlebih dahulu!
                  </p>

                  {hintIndex > 0 && (
                    <div style={{ background: 'rgba(109, 40, 217, 0.1)', border: '1px solid var(--panel-border)', borderRadius: '6px', padding: '10px', marginBottom: '12px', fontSize: '0.85rem' }}>
                      <strong style={{ color: 'var(--accent-color)' }}>Petunjuk {hintIndex}/{challenge.hints.length}:</strong>
                      <p style={{ marginTop: '4px', lineHeight: '1.4' }}>{challenge.hints[hintIndex - 1]}</p>
                    </div>
                  )}

                  {errorMessages.length > 0 && !isDone && (
                    <div style={{ background: 'rgba(220, 53, 69, 0.1)', border: '1px solid var(--danger-color)', borderRadius: '6px', padding: '12px', marginBottom: '12px', fontSize: '0.85rem' }}>
                      <strong style={{ color: 'var(--danger-color)', display: 'block', marginBottom: '8px' }}>❌ Ups! Masih ada yang terlewat:</strong>
                      <ul style={{ paddingLeft: '20px', margin: 0, color: 'var(--text-primary)' }}>
                        {errorMessages.map((err, i) => (
                          <li key={i} style={{ marginBottom: '4px', lineHeight: '1.4' }}>{err}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div style={{ display: 'flex', gap: '10px', flexDirection: 'column' }}>
                    <button 
                      className="btn" 
                      onClick={() => setHintIndex(prev => Math.min(prev + 1, challenge.hints.length))}
                      disabled={hintIndex === challenge.hints.length || isDone}
                      style={{ 
                        opacity: (hintIndex === challenge.hints.length || isDone) ? 0.5 : 1, 
                        cursor: (hintIndex === challenge.hints.length || isDone) ? 'not-allowed' : 'pointer'
                      }}
                    >
                      💡 {hintIndex === 0 ? "Minta Petunjuk Pertama" : (hintIndex === challenge.hints.length ? "Semua petunjuk terbuka" : "Minta Petunjuk Selanjutnya")}
                    </button>
                    
                    <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                      {!isDone ? (
                        <>
                          <button 
                            className="btn" 
                            onClick={handleDone}
                            style={{ flex: 1, backgroundColor: 'var(--success-color)' }}
                          >
                            <CheckCircle size={16} /> Selesai!
                          </button>
                          <button 
                            className="btn" 
                            onClick={handleGiveUp}
                            style={{ flex: 1, backgroundColor: 'transparent', border: '1px solid var(--danger-color)', color: 'var(--danger-color)' }}
                          >
                            <AlertTriangle size={16} /> Menyerah
                          </button>
                        </>
                      ) : (
                        <button 
                          className="btn" 
                          onClick={handleNextChallenge}
                          style={{ flex: 1, backgroundColor: 'var(--accent-color)' }}
                        >
                          Lanjut Tantangan Berikutnya <ArrowRight size={16} style={{ marginLeft: '8px' }} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="instructions-content">
                  <h3 style={{ marginBottom: '10px', fontSize: '1rem', color: 'var(--success-color)' }}>✅ Penjelasan Solusi</h3>
                  <p style={{ fontSize: '0.9rem', marginBottom: '12px', lineHeight: '1.5' }}>
                    Berikut adalah letak kesalahan (bug) pada kode awal dan cara memperbaikinya:
                  </p>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.85rem', lineHeight: '1.5' }}>
                    <div style={{ background: 'rgba(0,0,0,0.2)', padding: '10px', borderRadius: '6px', borderLeft: '3px solid var(--accent-color)' }}>
                      <strong>HTML:</strong> 
                      <p>{challenge.solutionExplanation.html}</p>
                    </div>
                    <div style={{ background: 'rgba(0,0,0,0.2)', padding: '10px', borderRadius: '6px', borderLeft: '3px solid var(--accent-color)' }}>
                      <strong>CSS:</strong> 
                      <p>{challenge.solutionExplanation.css}</p>
                    </div>
                    <div style={{ background: 'rgba(0,0,0,0.2)', padding: '10px', borderRadius: '6px', borderLeft: '3px solid var(--accent-color)' }}>
                      <strong>JavaScript:</strong> 
                      <p>{challenge.solutionExplanation.js}</p>
                    </div>
                  </div>
                  
                  <p style={{ marginTop: '16px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    Kode di sebelah kiri sekarang telah diubah ke versi yang benar. Silakan pelajari perbaikannya.
                  </p>

                  <button 
                    className="btn" 
                    onClick={handleNextChallenge}
                    style={{ width: '100%', marginTop: '16px', backgroundColor: 'var(--accent-color)' }}
                  >
                    Lanjut Tantangan Berikutnya <ArrowRight size={16} style={{ marginLeft: '8px' }} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
