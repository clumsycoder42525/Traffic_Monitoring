import React, { useRef, useEffect, useState } from 'react';
import * as tf from '@tensorflow/tfjs';
import * as cocoSsd from '@tensorflow-models/coco-ssd';
import { Camera, Loader2 } from 'lucide-react';

const LiveMonitor: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [model, setModel] = useState<cocoSsd.ObjectDetection | null>(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ cars: 0, trucks: 0, buses: 0 });

  useEffect(() => {
    const loadModel = async () => {
      await tf.ready();
      const loadedModel = await cocoSsd.load();
      setModel(loadedModel);
      setLoading(false);
    };
    loadModel();
  }, []);

  useEffect(() => {
    if (model && videoRef.current) {
      const detect = async () => {
        if (videoRef.current && videoRef.current.readyState === 4) {
          const predictions = await model.detect(videoRef.current);
          drawBoundingBoxes(predictions);
          updateStats(predictions);
        }
        requestAnimationFrame(detect);
      };
      detect();
    }
  }, [model]);

  const drawBoundingBoxes = (predictions: cocoSsd.DetectedObject[]) => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx || !videoRef.current || !canvasRef.current) return;

    // Match canvas size to video
    canvasRef.current.width = videoRef.current.videoWidth;
    canvasRef.current.height = videoRef.current.videoHeight;

    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    predictions.forEach(prediction => {
      if (['car', 'truck', 'bus', 'motorcycle'].includes(prediction.class)) {
        const [x, y, width, height] = prediction.bbox;
        
        // Draw box
        ctx.strokeStyle = '#00f2ff';
        ctx.lineWidth = 3;
        ctx.strokeRect(x, y, width, height);

        // Draw label background
        ctx.fillStyle = '#00f2ff';
        const label = `${prediction.class.toUpperCase()} ${Math.round(prediction.score * 100)}%`;
        ctx.fillRect(x, y - 25, ctx.measureText(label).width + 10, 25);

        // Draw label text
        ctx.fillStyle = '#000000';
        ctx.font = 'bold 14px Inter';
        ctx.fillText(label, x + 5, y - 7);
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

  // For demo purposes, we'll use a sample video from a public URL
  const videoUrl = "https://assets.mixkit.co/videos/preview/mixkit-traffic-at-night-in-a-city-4044-large.mp4";

  return (
    <div className="monitor-container glass-card">
      <div className="monitor-header">
        <h3><Camera size={18} className="icon-pulse" /> AI Vision Engine</h3>
        <div className="stats-mini">
           <span className="stat-tag">Cars: {stats.cars}</span>
           <span className="stat-tag">Trucks: {stats.trucks}</span>
        </div>
        <span className="badge-live">{loading ? 'LOADING MODEL...' : 'LIVE'}</span>
      </div>
      
      <div className="video-wrapper">
        {loading && (
          <div className="loading-overlay">
            <Loader2 className="spin" size={40} />
            <p>Loading Neural Network...</p>
          </div>
        )}
        <video 
          ref={videoRef}
          src={videoUrl}
          autoPlay 
          muted 
          loop 
          playsInline
          className="main-video"
        />
        <canvas ref={canvasRef} className="detection-canvas" />
      </div>

      <style>{`
        .video-wrapper {
          position: relative;
          width: 100%;
          aspect-ratio: 16/9;
          background: #000;
          border-radius: 12px;
          overflow: hidden;
        }
        .main-video {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .detection-canvas {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }
        .loading-overlay {
          position: absolute;
          inset: 0;
          background: rgba(0,0,0,0.8);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          z-index: 10;
          gap: 1rem;
        }
        .spin { animation: rotate 2s linear infinite; }
        @keyframes rotate { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .stats-mini { display: flex; gap: 0.5rem; }
        .stat-tag { 
          font-size: 0.7rem; 
          background: var(--glass-bg); 
          padding: 2px 8px; 
          border-radius: 4px; 
          border: 1px solid var(--glass-border);
        }
      `}</style>
    </div>
  );
};

export default LiveMonitor;
