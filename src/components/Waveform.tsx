import { useRef, useEffect, useCallback } from 'react';
import { getAnalyser } from '../engine/audio';

interface WaveformProps {
  isPlaying: boolean;
  width?: number;
  height?: number;
}

export default function Waveform({ isPlaying, width = 300, height = 120 }: WaveformProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const idlePhaseRef = useRef(0);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    ctx.clearRect(0, 0, width, height);

    if (isPlaying) {
      try {
        const analyser = getAnalyser();
        const bufferLength = analyser.frequencyBinCount;
        const dataArray = new Uint8Array(bufferLength);
        analyser.getByteTimeDomainData(dataArray);

        ctx.lineWidth = 2;
        ctx.strokeStyle = '#00ff41';
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#00ff41';
        ctx.beginPath();

        const sliceWidth = width / bufferLength;
        let x = 0;
        for (let i = 0; i < bufferLength; i++) {
          const v = dataArray[i] / 128.0;
          const y = (v * height) / 2;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
          x += sliceWidth;
        }
        ctx.lineTo(width, height / 2);
        ctx.stroke();
      } catch {
        drawIdleWave(ctx, width, height);
      }
    } else {
      drawIdleWave(ctx, width, height);
    }

    animRef.current = requestAnimationFrame(draw);
  }, [isPlaying, width, height]);

  function drawIdleWave(ctx: CanvasRenderingContext2D, w: number, h: number) {
    idlePhaseRef.current += 0.02;
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(0, 255, 65, 0.3)';
    ctx.shadowBlur = 5;
    ctx.shadowColor = '#00ff41';
    ctx.beginPath();
    for (let x = 0; x < w; x++) {
      const y = h / 2 + Math.sin(x * 0.02 + idlePhaseRef.current) * 8 +
        Math.sin(x * 0.05 + idlePhaseRef.current * 1.5) * 4;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  useEffect(() => {
    animRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animRef.current);
  }, [draw]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width, height }}
      className="waveform-canvas"
    />
  );
}
