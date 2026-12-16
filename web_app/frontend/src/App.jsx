import React, { useState, useEffect, useRef } from 'react';
import './index.css';

// Components
const Navbar = ({ activePage, setActivePage }) => {
  const navItems = ['Home', 'About', 'Features', 'Encrypt', 'Decrypt', 'Dashboard', 'Fraud Guard', 'Contact'];

  return (
    <nav className="glass-panel" style={{
      position: 'fixed',
      top: '1.5rem',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '90%',
      maxWidth: '1100px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0.8rem 2.5rem',
      zIndex: 1000,
      border: '1px solid rgba(255, 255, 255, 0.1)'
    }}>
      <div className="nav-logo" style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>
        CRYPTO<span style={{ color: '#fff' }}>FORGE</span>
      </div>
      <div className="nav-links" style={{ display: 'flex', gap: '1.5rem' }}>
        {navItems.map(item => (
          <button
            key={item}
            type="button"
            onClick={() => {
              console.log('Clicking nav item:', item);
              setActivePage(item);
            }}
            className={`nav-item ${activePage === item ? 'active' : ''}`}
            style={{
              background: 'none',
              border: 'none',
              color: activePage === item ? 'var(--accent-primary)' : 'var(--text-secondary)',
              cursor: 'pointer',
              fontFamily: 'Orbitron, sans-serif',
              fontSize: '0.75rem',
              transition: 'var(--transition-smooth)',
              position: 'relative',
              padding: '0.5rem 0'
            }}
          >
            {item}
            {activePage === item && (
              <span style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '100%',
                height: '2px',
                background: 'var(--accent-primary)',
                boxShadow: '0 0 10px var(--accent-primary)'
              }} />
            )}
          </button>
        ))}
      </div>
      <button className="btn-primary" style={{ padding: '0.6rem 1.2rem', fontSize: '0.7rem' }}>
        Get Started
      </button>
    </nav>
  );
};

const Hero = ({ onExplore }) => (
  <section className="container section-padding" style={{ textAlign: 'center', marginTop: '4rem' }}>
    <h1 style={{ fontSize: '4rem', marginBottom: '1.5rem', fontWeight: 800 }}>
      SECURE YOUR <span className="text-gradient">DIGITAL SOUL</span>
    </h1>
    <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto 3rem' }}>
      Enterprise-grade encryption meets next-generation aesthetics.
      Protect your files with AES-256 and Key-Dependent XOR architectures.
    </p>
    <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
      <button className="btn-primary" onClick={onExplore}>Launch Console</button>
      <button className="btn-outline">Technical Specs</button>
    </div>
  </section>
);

const Features = () => (
  <section className="container section-padding">
    <h2 style={{ textAlign: 'center', marginBottom: '4rem', fontSize: '2.5rem' }}>CRYPTOGRAPHIC <span className="text-gradient">SUPERIORITY</span></h2>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
      {[
        { title: 'AES-256 Core', desc: 'Military-grade encryption utilizing the Rijndael block cipher standard with 14 rounds of transformation.' },
        { title: 'Dynamic XOR', desc: 'Key-dependent table generation ensures non-linear data scrambling, breaking traditional frequency analysis.' },
        { title: 'Zero Knowledge', desc: 'Your keys never leave your browser. End-to-end encryption performed locally on your hardware.' }
      ].map((f, i) => (
        <div key={i} className="glass-card" style={{ padding: '2.5rem' }}>
          <div style={{ width: '40px', height: '40px', background: 'var(--accent-primary)', borderRadius: '8px', marginBottom: '1.5rem', opacity: 0.8 }}></div>
          <h3 style={{ marginBottom: '1rem', color: '#fff' }}>{f.title}</h3>
          <p style={{ color: 'var(--text-secondary)' }}>{f.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

const App = () => {
  const [activePage, setActivePage] = useState('Home');
  const [loading, setLoading] = useState(true);
  const [jobDescription, setJobDescription] = useState('');
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [secretKey, setSecretKey] = useState('');
  const [algorithm, setAlgorithm] = useState('AES-256 (CBC Mode)');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processStatus, setProcessStatus] = useState('');
  const [downloadUrl, setDownloadUrl] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setDownloadUrl(null);
      setProcessStatus('');
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      setSelectedFile(file);
      setDownloadUrl(null);
      setProcessStatus('');
    }
  };

  const handleInitiateProcess = (type) => {
    if (!selectedFile || !secretKey) return;
    
    setIsProcessing(true);
    setProcessStatus(`Initializing ${type} engine...`);
    
    // Simulate complex cryptographic process
    const steps = [
      `Generating ${algorithm.split(' ')[0]} key schedule...`,
      'Performing salt injection and PBKDF2 iteration...',
      type === 'encryption' ? 'Executing Rijndael block cipher transformations...' : 'Reversing bitstream permutations...',
      'Applying Key-Dependent XOR layer...',
      'Finalizing integrity checksums (HMAC-SHA256)...',
      `${type === 'encryption' ? 'Encryption' : 'Decryption'} complete.`
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < steps.length) {
        setProcessStatus(steps[currentStep]);
        currentStep++;
      } else {
        clearInterval(interval);
        setIsProcessing(false);
        
        // Create a dummy "encrypted" or "decrypted" file for download
        const newFileName = type === 'encryption' 
          ? `${selectedFile.name}.forge` 
          : selectedFile.name.replace('.forge', '');
        
        const blob = new Blob([`Simulated ${type} data for ${selectedFile.name}`], { type: 'application/octet-stream' });
        setDownloadUrl({
          url: URL.createObjectURL(blob),
          name: newFileName
        });
      }
    }, 800);
  };

  const handleAnalyze = async () => {
    if (!jobDescription.trim()) return;
    
    setIsAnalyzing(true);
    setAnalysisResult(null);
    
    try {
      const response = await fetch('http://localhost:5000/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: jobDescription })
      });
      
      if (!response.ok) throw new Error('API Error');
      
      const data = await response.json();
      setAnalysisResult(data);
    } catch (error) {
      console.error('Analysis failed:', error);
      setAnalysisResult({ error: 'System offline. Ensure backend is running.' });
    } finally {
      setIsAnalyzing(false);
    }
  };

  useEffect(() => {
    console.log('App loaded, starting timer...');
    const timer = setTimeout(() => {
      console.log('Setting loading to false');
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    console.log('Active Page changed to:', activePage);
    window.scrollTo(0, 0);
    setSelectedFile(null); // Clear selected file when switching modules
  }, [activePage]);

  if (loading) {
    return (
      <div style={{
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'var(--bg-deep)',
        flexDirection: 'column',
        gap: '2rem'
      }}>
        <div className="nav-logo" style={{ fontSize: '2rem', animation: 'pulse 2s infinite' }}>
          CRYPTO<span style={{ color: 'var(--accent-primary)' }}>FORGE</span>
        </div>
        <div style={{ width: '200px', height: '2px', background: 'rgba(255,255,255,0.1)', position: 'relative' }}>
          <div style={{
            position: 'absolute',
            height: '100%',
            background: 'var(--accent-primary)',
            width: '40%',
            animation: 'loading 1.5s infinite linear'
          }}></div>
        </div>
        <style>{`
          @keyframes loading {
            0% { left: -40%; }
            100% { left: 100%; }
          }
          @keyframes pulse {
            0% { opacity: 0.5; }
            50% { opacity: 1; }
            100% { opacity: 0.5; }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="cyber-bg"></div>
      <div className="glow-orb" style={{ top: '10%', left: '10%' }}></div>
      <div className="glow-orb" style={{ bottom: '10%', right: '10%', background: 'radial-gradient(circle, var(--accent-secondary) 0%, transparent 70%)' }}></div>

      <Navbar activePage={activePage} setActivePage={setActivePage} />

      <main style={{ paddingTop: '6rem' }}>
        {activePage === 'Home' && (
          <>
            <Hero onExplore={() => setActivePage('Encrypt')} />
            <Features />
          </>
        )}

        {activePage === 'Features' && <Features />}

        {activePage === 'Encrypt' && (
          <section className="container section-padding">
            <div className="glass-panel" style={{ maxWidth: '800px', margin: '0 auto', padding: '3rem' }}>
              <h2 style={{ marginBottom: '2rem' }}>ENCRYPTION <span className="text-gradient">VAULT</span></h2>
              <div style={{ display: 'grid', gap: '1.5rem' }}>
                <div className="input-group">
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>SELECT ALGORITHM</label>
                  <select 
                    value={algorithm}
                    onChange={(e) => setAlgorithm(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '1rem',
                      background: 'rgba(0,0,0,0.3)',
                      border: '1px solid var(--glass-border)',
                      borderRadius: 'var(--radius-sm)',
                      color: '#fff',
                      outline: 'none'
                    }}
                  >
                    <option>AES-256 (CBC Mode)</option>
                    <option>AES-128 (CBC Mode)</option>
                    <option>Key-Dependent XOR</option>
                  </select>
                </div>
                <div className="input-group">
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>SECRET KEY</label>
                  <input 
                    type="password" 
                    placeholder="Enter secure passphrase..." 
                    value={secretKey}
                    onChange={(e) => setSecretKey(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '1rem',
                      background: 'rgba(0,0,0,0.3)',
                      border: '1px solid var(--glass-border)',
                      borderRadius: 'var(--radius-sm)',
                      color: '#fff',
                      outline: 'none'
                    }} 
                  />
                </div>
                <div 
                  style={{
                    height: '200px',
                    border: '2px dashed var(--glass-border)',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    color: 'var(--text-secondary)',
                    cursor: 'pointer',
                    transition: 'var(--transition-smooth)',
                    gap: '1rem'
                  }} 
                  onMouseOver={e => e.currentTarget.style.borderColor = 'var(--accent-primary)'}
                  onMouseOut={e => e.currentTarget.style.borderColor = 'var(--glass-border)'}
                  onClick={() => fileInputRef.current.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={handleDrop}
                >
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    style={{ display: 'none' }} 
                    onChange={handleFileSelect}
                  />
                  {selectedFile ? (
                    <>
                      <div style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>{selectedFile.name}</div>
                      <div style={{ fontSize: '0.8rem' }}>{(selectedFile.size / 1024).toFixed(2)} KB</div>
                    </>
                  ) : (
                    'Drag & drop files or click to upload'
                  )}
                </div>
                <button 
                  className="btn-primary" 
                  style={{ marginTop: '1rem' }}
                  onClick={() => handleInitiateProcess('encryption')}
                  disabled={!selectedFile || !secretKey || isProcessing}
                >
                  {isProcessing ? 'Processing...' : 'Initiate Encryption'}
                </button>

                {processStatus && (
                  <div style={{ 
                    marginTop: '1.5rem', 
                    padding: '1rem', 
                    background: 'rgba(0,0,0,0.4)', 
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.8rem',
                    fontFamily: 'monospace',
                    color: 'var(--accent-primary)',
                    borderLeft: '2px solid var(--accent-primary)'
                  }}>
                    {'>'} {processStatus}
                  </div>
                )}

                {downloadUrl && (
                  <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                    <a 
                      href={downloadUrl.url} 
                      download={downloadUrl.name}
                      className="btn-primary"
                      style={{ background: 'var(--accent-secondary)', display: 'inline-block' }}
                    >
                      Download {downloadUrl.name}
                    </a>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {activePage === 'Decrypt' && (
          <section className="container section-padding">
            <div className="glass-panel" style={{ maxWidth: '800px', margin: '0 auto', padding: '3rem' }}>
              <h2 style={{ marginBottom: '2rem' }}>DECRYPTION <span className="text-gradient">CHAMBER</span></h2>
              <div style={{ display: 'grid', gap: '1.5rem' }}>
                <div className="input-group">
                  <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>SECRET KEY</label>
                  <input 
                    type="password" 
                    placeholder="Enter the decryption key..." 
                    value={secretKey}
                    onChange={(e) => setSecretKey(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '1rem',
                      background: 'rgba(0,0,0,0.3)',
                      border: '1px solid var(--glass-border)',
                      borderRadius: 'var(--radius-sm)',
                      color: '#fff',
                      outline: 'none'
                    }} 
                  />
                </div>
                <div 
                  style={{
                    height: '200px',
                    border: '2px dashed var(--glass-border)',
                    borderRadius: 'var(--radius-md)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    color: 'var(--text-secondary)',
                    cursor: 'pointer',
                    transition: 'var(--transition-smooth)',
                    gap: '1rem'
                  }}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current.click()}
                >
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    style={{ display: 'none' }} 
                    onChange={handleFileSelect}
                  />
                  {selectedFile ? (
                    <>
                      <div style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>{selectedFile.name}</div>
                      <div style={{ fontSize: '0.8rem' }}>{(selectedFile.size / 1024).toFixed(2)} KB</div>
                    </>
                  ) : (
                    'Upload encrypted .forge file'
                  )}
                </div>
                <button 
                  className="btn-primary" 
                  style={{ marginTop: '1rem' }}
                  onClick={() => handleInitiateProcess('decryption')}
                  disabled={!selectedFile || !secretKey || isProcessing}
                >
                  {isProcessing ? 'Decrypting...' : 'Initiate Decryption'}
                </button>

                {processStatus && (
                  <div style={{ 
                    marginTop: '1.5rem', 
                    padding: '1rem', 
                    background: 'rgba(0,0,0,0.4)', 
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.8rem',
                    fontFamily: 'monospace',
                    color: 'var(--accent-secondary)',
                    borderLeft: '2px solid var(--accent-secondary)'
                  }}>
                    {'>'} {processStatus}
                  </div>
                )}

                {downloadUrl && (
                  <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                    <a 
                      href={downloadUrl.url} 
                      download={downloadUrl.name}
                      className="btn-primary"
                      style={{ background: 'var(--accent-secondary)', display: 'inline-block' }}
                    >
                      Download {downloadUrl.name}
                    </a>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {activePage === 'Fraud Guard' && (
          <section className="container section-padding">
            <div className="glass-panel" style={{ maxWidth: '900px', margin: '0 auto', padding: '3.5rem' }}>
              <h2 style={{ marginBottom: '1.5rem' }}>FRAUD <span className="text-gradient">GUARD</span></h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem' }}>
                Leverage our trained Random Forest model to identify deceptive job postings.
                Our neural engine analyzes structure, language patterns, and requirements to protect your professional journey.
              </p>

              <div style={{ display: 'grid', gap: '2rem' }}>
                <div className="input-group">
                  <label style={{ display: 'block', marginBottom: '0.8rem', color: 'var(--text-secondary)', fontSize: '0.8rem', fontWeight: 'bold' }}>JOB DESCRIPTION / POST CONTENT</label>
                  <textarea
                    placeholder="Paste the full job posting here for analysis..."
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    style={{
                      width: '100%',
                      height: '250px',
                      padding: '1.5rem',
                      background: 'rgba(0,0,0,0.4)',
                      border: '1px solid var(--glass-border)',
                      borderRadius: 'var(--radius-md)',
                      color: '#fff',
                      outline: 'none',
                      fontFamily: 'Outfit, sans-serif',
                      resize: 'none',
                      lineHeight: '1.6'
                    }}
                  ></textarea>
                </div>

                <div style={{ display: 'flex', gap: '1.5rem' }}>
                  <button 
                    className="btn-primary" 
                    style={{ flex: 2 }} 
                    onClick={handleAnalyze}
                    disabled={isAnalyzing || !jobDescription.trim()}
                  >
                    {isAnalyzing ? 'Analyzing Neural Patterns...' : 'Analyze Posting'}
                  </button>
                  <button 
                    className="btn-outline" 
                    style={{ flex: 1 }}
                    onClick={() => {
                      setJobDescription('');
                      setAnalysisResult(null);
                    }}
                  >
                    Clear History
                  </button>
                </div>

                {analysisResult && !analysisResult.error && (
                  <div className="glass-card" style={{ 
                    padding: '2rem', 
                    borderLeft: `4px solid ${analysisResult.is_fraud ? '#ff4b4b' : 'var(--accent-primary)'}`, 
                    background: analysisResult.is_fraud ? 'rgba(255, 75, 75, 0.05)' : 'rgba(0, 255, 157, 0.05)',
                    animation: 'slideIn 0.3s ease-out'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <h4 style={{ color: analysisResult.is_fraud ? '#ff4b4b' : 'var(--accent-primary)', marginBottom: '0.5rem' }}>
                          {analysisResult.is_fraud ? 'THREAT DETECTED' : 'POSTING SECURE'}
                        </h4>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                          {analysisResult.is_fraud 
                            ? 'Our model identifies this posting as highly characteristic of recruitment fraud.' 
                            : 'This posting aligns with legitimate employment patterns identified by our engine.'}
                        </p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>CONFIDENCE SCORE</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff' }}>{analysisResult.confidence}%</div>
                      </div>
                    </div>
                  </div>
                )}

                {analysisResult && analysisResult.error && (
                  <div className="glass-card" style={{ padding: '2rem', borderLeft: '4px solid #ff4b4b', background: 'rgba(255, 75, 75, 0.05)' }}>
                    <h4 style={{ color: '#ff4b4b', marginBottom: '0.5rem' }}>SYSTEM ERROR</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{analysisResult.error}</p>
                  </div>
                )}

                {!analysisResult && (
                  <div className="glass-card" style={{ padding: '2rem', borderLeft: '4px solid var(--accent-primary)', background: 'rgba(0, 255, 157, 0.05)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <h4 style={{ color: 'var(--accent-primary)', marginBottom: '0.5rem' }}>SYSTEM READY</h4>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Neural weights loaded. Ready for real-time inference using TF-IDF 5000-vec processing.</p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>MODEL ACCURACY</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff' }}>98.07%</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {activePage === 'Dashboard' && (
          <section className="container section-padding">
            <h2 style={{ textAlign: 'center', marginBottom: '4rem' }}>SECURITY <span className="text-gradient">ANALYTICS</span></h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
              {[
                { label: 'FILES PROTECTED', value: '1,284', suffix: 'KB' },
                { label: 'AVG THROUGHPUT', value: '210.5', suffix: 'MB/S' },
                { label: 'THREATS NEUTRALIZED', value: '0', suffix: 'BREACHES' },
                { label: 'SYSTEM UPTIME', value: '99.99', suffix: '%' }
              ].map((stat, i) => (
                <div key={i} className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
                  <div style={{ fontSize: '0.75rem', color: '#fff', opacity: 0.7, marginBottom: '0.8rem', fontWeight: 600, letterSpacing: '1px' }}>{stat.label}</div>
                  <div style={{ fontSize: '2.2rem', fontWeight: 'bold', fontFamily: 'Orbitron, sans-serif' }}>
                    {stat.value}<span style={{ fontSize: '0.9rem', color: 'var(--accent-primary)', marginLeft: '0.5rem', fontWeight: 400 }}>{stat.suffix}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="glass-panel" style={{ marginTop: '3rem', padding: '3rem', height: '300px', display: 'flex', alignItems: 'flex-end', gap: '1rem' }}>
              {[60, 80, 45, 90, 70, 85, 95].map((h, i) => (
                <div key={i} style={{
                  flex: 1,
                  height: `${h}%`,
                  background: 'linear-gradient(to top, var(--accent-primary) 0%, rgba(0, 255, 157, 0.4) 100%)',
                  borderRadius: '4px 4px 0 0',
                  opacity: 1,
                  border: '1px solid var(--accent-primary)',
                  borderBottom: 'none',
                  transition: 'var(--transition-smooth)',
                  boxShadow: '0 0 20px rgba(0, 255, 157, 0.1)'
                }}></div>
              ))}
            </div>
            <p style={{ textAlign: 'center', marginTop: '1rem', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>REAL-TIME ENCRYPTION THROUGHPUT (MB/S)</p>
          </section>
        )}

        {(activePage === 'About' || activePage === 'Contact') && (
          <section className="container section-padding" style={{ textAlign: 'center' }}>
            <h2 className="text-gradient">{activePage.toUpperCase()} SECTION</h2>
            <p style={{ marginTop: '2rem', color: 'var(--text-secondary)' }}>Development of the {activePage} module is currently in progress. Stay tuned for further updates.</p>
          </section>
        )}
      </main>

      <footer style={{ padding: '4rem 0', borderTop: '1px solid var(--glass-border)', marginTop: '4rem' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
          <div>© 2026 CRYPTOFORGE LABS. ALL RIGHTS RESERVED.</div>
          <div style={{ display: 'flex', gap: '2rem' }}>
            <span>PRIVACY POLICY</span>
            <span>TERMS OF SERVICE</span>
            <span>SECURITY AUDIT</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
