import type { OscillatorConfig } from '../data/sounds';

let audioCtx: AudioContext | null = null;
let analyser: AnalyserNode | null = null;
let currentSource: AudioBufferSourceNode | null = null;

export function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function getAnalyser(): AnalyserNode {
  if (!analyser) {
    const ctx = getAudioContext();
    analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    analyser.connect(ctx.destination);
  }
  return analyser;
}

export function stopCurrentSound() {
  if (currentSource) {
    try { currentSource.stop(); } catch {}
    currentSource = null;
  }
}

export function synthesizeSound(config: OscillatorConfig, duration: number): AudioBuffer {
  const ctx = getAudioContext();
  const sampleRate = ctx.sampleRate;
  const length = Math.ceil(sampleRate * duration);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  for (let i = 0; i < length; i++) {
    const t = i / sampleRate;
    const progress = t / duration;

    // Envelope
    let envelope = 1;
    if (t < config.attack) {
      envelope = t / config.attack;
    } else if (t > duration - config.decay) {
      envelope = (duration - t) / config.decay;
    }
    envelope = Math.max(0, Math.min(1, envelope));

    // Pitch envelope
    let freq = config.frequency;
    if (config.pitchEnvStart !== undefined && config.pitchEnvEnd !== undefined) {
      freq = config.pitchEnvStart + (config.pitchEnvEnd - config.pitchEnvStart) * progress;
    }

    // FM modulation
    let modulation = 0;
    if (config.modFreq && config.modDepth) {
      modulation = Math.sin(2 * Math.PI * config.modFreq * t) * config.modDepth;
    }

    const actualFreq = freq + modulation;
    const phase = 2 * Math.PI * actualFreq * t;

    // Oscillator
    let sample = 0;
    switch (config.type) {
      case 'sine': sample = Math.sin(phase); break;
      case 'square': sample = Math.sin(phase) > 0 ? 1 : -1; break;
      case 'sawtooth': sample = 2 * ((actualFreq * t) % 1) - 1; break;
      case 'triangle': sample = 4 * Math.abs(((actualFreq * t) % 1) - 0.5) - 1; break;
    }

    // Harmonics
    if (config.harmonics) {
      let harmonicSum = sample;
      for (const h of config.harmonics) {
        harmonicSum += Math.sin(phase * h) * (1 / h);
      }
      sample = harmonicSum / (1 + config.harmonics.length);
    }

    // Tremolo
    if (config.tremoloRate && config.tremoloDepth) {
      const tremolo = 1 - config.tremoloDepth * 0.5 * (1 + Math.sin(2 * Math.PI * config.tremoloRate * t));
      sample *= tremolo;
    }

    // Noise mix
    if (config.noiseAmount) {
      const noise = (Math.random() * 2 - 1);
      sample = sample * (1 - config.noiseAmount) + noise * config.noiseAmount;
    }

    // Simple filter approximation
    if (config.filterFreq && config.filterType && i > 0) {
      const fc = config.filterFreq / sampleRate;
      const alpha = config.filterType === 'lowpass' ? fc : (1 - fc);
      sample = data[i - 1] + alpha * (sample - data[i - 1]);
    }

    data[i] = sample * envelope * 0.5;
  }

  return buffer;
}

export function playBuffer(buffer: AudioBuffer, duration: number, onEnd?: () => void): void {
  stopCurrentSound();
  const ctx = getAudioContext();
  const anal = getAnalyser();

  const source = ctx.createBufferSource();
  source.buffer = buffer;

  // Create a gain node to handle the duration cutoff
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(1, ctx.currentTime);
  gain.gain.setValueAtTime(1, ctx.currentTime + duration - 0.05);
  gain.gain.linearRampToValueAtTime(0, ctx.currentTime + duration);

  source.connect(gain);
  gain.connect(anal);

  source.start(0, 0, duration + 0.1);
  currentSource = source;

  source.onended = () => {
    currentSource = null;
    onEnd?.();
  };

  // Also stop after duration
  setTimeout(() => {
    stopCurrentSound();
    onEnd?.();
  }, duration * 1000 + 100);
}
