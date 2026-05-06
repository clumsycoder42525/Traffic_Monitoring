import React, { useState } from 'react';
import { Activity, Map as MapIcon, BarChart3, AlertCircle, Menu, X, Users, Zap, Globe, Shield, Radio } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import LiveMonitor from './components/LiveMonitor';
import TrafficStats from './components/TrafficStats';
import TrafficMap from './components/TrafficMap';
import './App.css';

const StatsPanel = () => (
  <div className="stats-grid">
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      whileHover={{ y: -5 }}
      className="stat-card glass-card"
    >
      <div className="stat-icon-wrapper cyan">
        <Zap size={24} />
      </div>
      <div className="stat-content">
        <span className="stat-label">Network Flow</span>
        <span className="stat-value gradient-text">1,402 <small style={{fontSize: '1rem', color: 'var(--text-secondary)'}}>vph</small></span>
        <div className="stat-trend trend-up">
          <Activity size={14} /> +18.4% surge
        </div>
      </div>
    </motion.div>
    
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      whileHover={{ y: -5 }}
      className="stat-card glass-card"
    >
      <div className="stat-icon-wrapper purple">
        <Users size={24} />
      </div>
      <div className="stat-content">
        <span className="stat-label">Commuter Pulse</span>
        <span className="stat-value gradient-text">12.8k <small style={{fontSize: '1rem', color: 'var(--text-secondary)'}}>active</small></span>
        <div className="stat-trend trend-down">
          <Activity size={14} /> -2.1% drop
        </div>
      </div>
    </motion.div>

    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      whileHover={{ y: -5 }}
      className="stat-card glass-card"
    >
      <div className="stat-icon-wrapper green">
        <Shield size={24} />
      </div>
      <div className="stat-content">
        <span className="stat-label">Safety Index</span>
        <span className="stat-value gradient-text">98.2%</span>
        <div className="stat-trend" style={{color: 'var(--success)'}}>
          <Zap size={14} /> High Fidelity
        </div>
      </div>
    </motion.div>
  </div>
);

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="app-container">
      <nav className="navbar glass-card">
        <div className="logo-section">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <Radio className="logo-icon" size={32} />
          </motion.div>
          <span className="logo-text gradient-text">GATI-PATH AI</span>
        </div>
        <div className="nav-actions">
           <div className="status-indicator">
              <span className="pulse-dot"></span>
              <span className="status-text">v3.0.1 Stable</span>
           </div>
           <button className="btn-primary">Enterprise Deploy</button>
           <button className="btn-icon mobile-only" onClick={() => setSidebarOpen(!isSidebarOpen)}>
             {isSidebarOpen ? <X /> : <Menu />}
           </button>
        </div>
      </nav>

      <main className="main-layout">
        <aside className={`sidebar glass-card ${isSidebarOpen ? 'open' : 'closed'}`}>
          <div className="sidebar-links">
            <button 
              className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`}
              onClick={() => setActiveTab('dashboard')}
            >
              <BarChart3 size={20} /> Dashboard
            </button>
            <button 
              className={`nav-link ${activeTab === 'map' ? 'active' : ''}`}
              onClick={() => setActiveTab('map')}
            >
              <MapIcon size={20} /> Traffic Map
            </button>
            <button 
              className={`nav-link ${activeTab === 'alerts' ? 'active' : ''}`}
              onClick={() => setActiveTab('alerts')}
            >
              <AlertCircle size={20} /> System Alerts
            </button>
            <button className="nav-link">
              <Globe size={20} /> Global Nodes
            </button>
          </div>
          
          <div className="sidebar-footer glass-card">
             <div className="user-profile">
                <div className="avatar">GP</div>
                <div className="user-info">
                   <p className="user-name">Gati Admin</p>
                   <p className="user-role">Superuser Access</p>
                </div>
             </div>
          </div>
        </aside>

        <section className="content-area">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div 
                key="dashboard"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
              >
                <header className="page-header">
                  <h1>Neural Dashboard</h1>
                  <p>Harnessing computer vision for next-generation urban mobility</p>
                </header>

                <div className="dashboard-grid">
                  <div className="main-content">
                     <LiveMonitor />
                     <motion.div 
                       initial={{ opacity: 0, scale: 0.95 }}
                       animate={{ opacity: 1, scale: 1 }}
                       className="chart-container glass-card"
                      >
                        <div className="chart-header">
                           <h3>Spatio-Temporal Analysis</h3>
                           <div className="chart-controls">
                             <select className="chart-select">
                                <option>Real-time Feed</option>
                                <option>Last 24 Hours</option>
                             </select>
                           </div>
                        </div>
                        <TrafficStats />
                     </motion.div>
                  </div>
                  <div className="side-content">
                     <StatsPanel />
                     <motion.div 
                       initial={{ opacity: 0, y: 20 }}
                       animate={{ opacity: 1, y: 0 }}
                       className="alert-list glass-card"
                     >
                        <h3>System Intelligence</h3>
                        <div className="alert-item">
                           <span className="alert-dot danger"></span>
                           <div>
                              <p className="alert-title">Congestion Anomaly</p>
                              <p className="alert-time">Just now • North Expressway</p>
                           </div>
                        </div>
                        <div className="alert-item">
                           <span className="alert-dot warning"></span>
                           <div>
                              <p className="alert-title">Detector Latency</p>
                              <p className="alert-time">12 mins ago • Node #42</p>
                           </div>
                        </div>
                        <div className="alert-item">
                           <span className="alert-dot success"></span>
                           <div>
                              <p className="alert-title">Optimization Peak</p>
                              <p className="alert-time">45 mins ago • Signal Sync</p>
                           </div>
                        </div>
                     </motion.div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'map' && (
              <motion.div 
                key="map"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.4 }}
              >
                <header className="page-header">
                  <h1>Geospatial Matrix</h1>
                  <p>Interactive neural node mapping and flow heatmaps</p>
                </header>
                <TrafficMap />
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      <style>{`
        .status-indicator {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          background: rgba(255, 255, 255, 0.03);
          padding: 0.5rem 1rem;
          border-radius: 100px;
          border: 1px solid var(--glass-border);
        }
        .pulse-dot {
          width: 8px;
          height: 8px;
          background: var(--success);
          border-radius: 50%;
          box-shadow: 0 0 10px var(--success);
          animation: pulse-ring 2s infinite;
        }
        .status-text {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-secondary);
        }
        @keyframes pulse-ring {
          0% { transform: scale(0.8); opacity: 0.5; }
          50% { transform: scale(1.2); opacity: 1; }
          100% { transform: scale(0.8); opacity: 0.5; }
        }
      `}</style>
    </div>
  );
};

export default App;
