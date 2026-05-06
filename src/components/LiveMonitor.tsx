import React, { useRef, useEffect, useState } from 'react';
import * as tf from '@tensorflow/tfjs';
import * as cocoSsd from '@tensorflow-models/coco-ssd';
import { Camera, Loader2, Upload, Play, Pause } from 'lucide-react';

const LiveMonitor: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [model, setModel] = useState<cocoSsd.ObjectDetection | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState({ cars: 0, trucks: 0, buses: 0 });
  const [isPaused, setIsPaused] = useState(false);
  const [videoSource, setVideoSource] = useState("https://assets.mixkit.co/videos/preview/mixkit-traffic-at-night-in-a-city-4044-large.mp4");

  useEffect(() => {
    const loadModel = async () => {
      try {
        setLoading(true);
        await tf.ready();
        // Use a lightweight version of the model for faster loading
        const loadedModel = await cocoSsd.load({ base: 'mobilenet_v2' });
        setModel(loadedModel);
        setLoading(false);
      } catch (err) {
        console.error("Model loading failed:", err);
        setError("Failed to load AI model. Please check your connection.");
        setLoading(false);
      }
    };
    loadModel();
  }, []);

  useEffect(() => {
    let animationId: number;
    
    const detect = async () => {
      if (model && videoRef.current && videoRef.current.readyState === 4 && !isPaused) {
        const predictions = await model.detect(videoRef.current);
        drawBoundingBoxes(predictions);
        updateStats(predictions);
      }
      animationId = requestAnimationFrame(detect);
    };

    if (model) {
      detect();
    }
    
    return () => cancelAnimationFrame(animationId);
  }, [model, isPaused]);

  const drawBoundingBoxes = (predictions: cocoSsd.DetectedObject[]) => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx || !videoRef.current || !canvasRef.current) return;

    canvasRef.current.width = videoRef.current.videoWidth;
    canvasRef.current.height = videoRef.current.videoHeight;
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    predictions.forEach(prediction => {
      if (['car', 'truck', 'bus', 'motorcycle'].includes(prediction.class)) {
        const [x, y, width, height] = prediction.bbox;
        ctx.strokeStyle = '#00f2ff';
        ctx.lineWidth = 3;
        ctx.strokeRect(x, y, width, height);

        ctx.fillStyle = '#00f2ff';
        const label = `${prediction.class.toUpperCase()} ${Math.round(prediction.score * 100)}%`;
        ctx.font = 'bold 16px Inter';
        const textWidth = ctx.measureText(label).width;
        ctx.fillRect(x, y - 30, textWidth + 10, 30);

        ctx.fillStyle = '#000000';
        ctx.fillText(label, x + 5, y - 8);
      }
    });
  };

  const updateStats = (predictions: cocoSsd.DetectedObject[]) => {
    const newStats = predictions.reduce((acc, p) => {
      if (p.class === 'car') acc.cars++;
      if (p.class === 'truck') acc.trucks++;
      if (p.class === 'bus') acc.buses++;
      return acc;
    }, { cars: 0, trucks: 0, buses: 0 });
    setStats(newStats);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setVideoSource(url);
      setIsPaused(false);
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPaused) {
        videoRef.current.play();
      } else {
        videoRef.current.pause();
      }
      setIsPaused(!isPaused);
    }
  };

  return (
    <div className="monitor-container glass-card">
      <div className="monitor-header">
        <div className="header-left">
          <h3><Camera size={18} className="icon-pulse" /> AI Vision Engine</h3>
          <div className="stats-mini">
             <span className="stat-tag">Cars: {stats.cars}</span>
             <span className="stat-tag">Trucks: {stats.trucks}</span>
          </div>
        </div>
        <div className="header-actions">
           <button className="btn-icon-small" onClick={() => fileInputRef.current?.click()} title="Upload Video">
              <Upload size={16} />
           </button>
           <button className="btn-icon-small" onClick={togglePlay}>
              {isPaused ? <Play size={16} /> : <Pause size={16} />}
           </button>
           <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileUpload} 
              accept="video/*" 
              style={{ display: 'none' }} 
           />
           <span className={`badge-live ${isPaused ? 'paused' : ''}`}>
             {loading ? 'INITIALIZING...' : isPaused ? 'PAUSED' : 'LIVE'}
           </span>
        </div>
      </div>
      
      <div className="video-wrapper">
        {loading && (
          <div className="loading-overlay">
            <Loader2 className="spin" size={40} color="#00f2ff" />
            <p className="glow-text">Synchronizing Neural Layers...</p>
          </div>
        )}
        {error && (
          <div className="error-overlay">
            <p>{error}</p>
            <button className="btn-primary" onClick={() => window.location.reload()}>Retry</button>
          </div>
        )}
        <video 
          ref={videoRef}
          src={videoSource}
          autoPlay 
          muted 
          loop 
          playsInline
          className="main-video"
          onLoadedData={() => setLoading(false)}
        />
        <canvas ref={canvasRef} className="detection-canvas" />
      </div>

      <style>{`
        .header-left { display: flex; align-items: center; gap: 1rem; }
        .header-actions { display: flex; align-items: center; gap: 0.75rem; }
        .btn-icon-small {
          background: var(--glass-bg);
          border: 1px solid var(--glass-border);
          color: var(--text-primary);
          width: 32px;
          height: 32px;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s;
        }
        .btn-icon-small:hover { background: rgba(255,255,255,0.1); border-color: var(--accent-primary); }
        .video-wrapper {
          position: relative;
          width: 100%;
          aspect-ratio: 16/9;
          background: #000;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid var(--glass-border);
        }
        .main-video { width: 100%; height: 100%; object-fit: cover; }
        .detection-canvas {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }
        .loading-overlay, .error-overlay {
          position: absolute;
          inset: 0;
          background: rgba(5,5,5,0.9);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          z-index: 10;
          gap: 1rem;
        }
        .badge-live.paused { background: rgba(255, 170, 0, 0.15); color: var(--warning); border-color: var(--warning); }
        .stat-tag { font-size: 0.7rem; background: var(--glass-bg); padding: 2px 8px; border-radius: 4px; border: 1px solid var(--glass-border); color: var(--accent-primary); }
      `}</style>
    </div>
  );
};

export default LiveMonitor;
