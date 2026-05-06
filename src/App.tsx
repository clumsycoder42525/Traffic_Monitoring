import React, { useState } from 'react';
import { Activity, Map as MapIcon, BarChart3, AlertCircle, Menu, X, Users, Zap, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import LiveMonitor from './components/LiveMonitor';
import TrafficStats from './components/TrafficStats';
import TrafficMap from './components/TrafficMap';
import './App.css';

const StatsPanel = () => (
  <div className="stats-grid">
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className="stat-card glass-card"
    >
      <div className="stat-icon-wrapper cyan">
        <Zap size={20} />
      </div>
      <div className="stat-content">
        <span className="stat-label">Flow Rate</span>
        <span className="stat-value">1,284 <small>vph</small></span>
        <div className="stat-trend trend-up">+12% vs last hour</div>
      </div>
    </motion.div>
    
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className="stat-card glass-card"
    >
      <div className="stat-icon-wrapper purple">
        <Users size={20} />
      </div>
      <div className="stat-content">
        <span className="stat-label">Commuter Load</span>
        <span className="stat-value">8.4k <small>users</small></span>
        <div className="stat-trend trend-down">-5% from peak</div>
      </div>
    </motion.div>

    <motion.div 
      whileHover={{ scale: 1.02 }}
      className="stat-card glass-card"
    >
      <div className="stat-icon-wrapper green">
        <Globe size={20} />
      </div>
      <div className="stat-content">
        <span className="stat-label">System Health</span>
        <span className="stat-value">Optimal</span>
        <div className="stat-trend">Stable Latency</div>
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
          <Activity className="logo-icon" />
          <span className="logo-text gradient-text">LUMINA AI</span>
        </div>
        <div className="nav-actions">
           <button className="btn-secondary">v2.4 Stable</button>
           <button className="btn-primary">Enterprise Access</button>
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
          </div>
          
          <div className="sidebar-footer glass-card">
             <div className="user-profile">
                <div className="avatar">JD</div>
                <div className="user-info">
                   <p className="user-name">Admin Node</p>
                   <p className="user-role">Traffic Control</p>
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
                transition={{ duration: 0.3 }}
              >
                <header className="page-header">
                  <h1>Intelligence Hub</h1>
                  <p>Real-time computer vision monitoring & predictive analytics</p>
                </header>

                <div className="dashboard-grid">
                  <div className="main-content">
                     <LiveMonitor />
                     <div className="chart-container glass-card">
                        <div className="chart-header">
                           <h3>Temporal Traffic Analysis</h3>
                           <select className="chart-select">
                              <option>Last 24 Hours</option>
                              <option>Last 7 Days</option>
                           </select>
                        </div>
                        <TrafficStats />
                     </div>
                  </div>
                  <div className="side-content">
                     <StatsPanel />
                     <div className="alert-list glass-card">
                        <h3>Critical Insights</h3>
                        <div className="alert-item">
                           <span className="alert-dot danger"></span>
                           <div>
                              <p className="alert-title">Congestion Spike</p>
                              <p className="alert-time">2 mins ago • Manhattan Bridge</p>
                           </div>
                        </div>
                        <div className="alert-item">
                           <span className="alert-dot warning"></span>
                           <div>
                              <p className="alert-title">AI Confidence Drop</p>
                              <p className="alert-time">15 mins ago • Low Light Mode</p>
                           </div>
                        </div>
                        <div className="alert-item">
                           <span className="alert-dot success"></span>
                           <div>
                              <p className="alert-title">System Update</p>
                              <p className="alert-time">1 hour ago • YOLOv8 Engine</p>
                           </div>
                        </div>
                     </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'map' && (
              <motion.div 
                key="map"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <header className="page-header">
                  <h1>Geospatial Monitoring</h1>
                  <p>Interactive city-wide traffic node mapping</p>
                </header>
                <TrafficMap />
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>
    </div>
  );
};

export default App;
