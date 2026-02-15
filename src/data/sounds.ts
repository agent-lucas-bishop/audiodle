export interface Sound {
  id: string;
  name: string;
  category: 'animal' | 'nature' | 'machine' | 'human' | 'music' | 'household';
  aliases: string[];
  oscillator: OscillatorConfig;
}

export interface OscillatorConfig {
  type: OscillatorType;
  frequency: number;
  modFreq?: number;
  modDepth?: number;
  attack: number;
  decay: number;
  noiseAmount?: number;
  filterFreq?: number;
  filterType?: BiquadFilterType;
  harmonics?: number[];
  tremoloRate?: number;
  tremoloDepth?: number;
  pitchEnvStart?: number;
  pitchEnvEnd?: number;
}

export const SOUNDS: Sound[] = [
  // ANIMAL
  { id: 'cat-purr', name: 'Cat Purring', category: 'animal', aliases: ['purr', 'cat'], oscillator: { type: 'sine', frequency: 26, modFreq: 26, modDepth: 20, attack: 0.3, decay: 0.3, noiseAmount: 0.15 } },
  { id: 'dog-bark', name: 'Dog Barking', category: 'animal', aliases: ['bark', 'dog', 'woof'], oscillator: { type: 'sawtooth', frequency: 450, attack: 0.01, decay: 0.15, pitchEnvStart: 600, pitchEnvEnd: 300, noiseAmount: 0.3 } },
  { id: 'bird-chirp', name: 'Bird Chirping', category: 'animal', aliases: ['chirp', 'bird', 'tweet', 'songbird'], oscillator: { type: 'sine', frequency: 2200, modFreq: 12, modDepth: 400, attack: 0.01, decay: 0.08, tremoloRate: 30, tremoloDepth: 0.3 } },
  { id: 'cricket', name: 'Cricket Chirping', category: 'animal', aliases: ['cricket', 'crickets'], oscillator: { type: 'square', frequency: 4200, modFreq: 60, modDepth: 100, attack: 0.001, decay: 0.02, tremoloRate: 60, tremoloDepth: 1 } },
  { id: 'frog-croak', name: 'Frog Croaking', category: 'animal', aliases: ['frog', 'croak', 'ribbit'], oscillator: { type: 'sawtooth', frequency: 180, attack: 0.02, decay: 0.2, pitchEnvStart: 250, pitchEnvEnd: 120, noiseAmount: 0.2, filterFreq: 600, filterType: 'lowpass' } },
  { id: 'bee-buzz', name: 'Bee Buzzing', category: 'animal', aliases: ['bee', 'buzz', 'wasp', 'hornet'], oscillator: { type: 'sawtooth', frequency: 150, modFreq: 150, modDepth: 30, attack: 0.1, decay: 0.1, filterFreq: 800, filterType: 'lowpass' } },
  { id: 'owl-hoot', name: 'Owl Hooting', category: 'animal', aliases: ['owl', 'hoot'], oscillator: { type: 'sine', frequency: 400, attack: 0.1, decay: 0.5, pitchEnvStart: 500, pitchEnvEnd: 350, modFreq: 5, modDepth: 20 } },
  { id: 'rooster', name: 'Rooster Crowing', category: 'animal', aliases: ['rooster', 'cock-a-doodle', 'crow'], oscillator: { type: 'sawtooth', frequency: 800, attack: 0.05, decay: 0.3, pitchEnvStart: 500, pitchEnvEnd: 1200, noiseAmount: 0.15, filterFreq: 2000, filterType: 'lowpass' } },
  { id: 'wolf-howl', name: 'Wolf Howling', category: 'animal', aliases: ['wolf', 'howl'], oscillator: { type: 'sine', frequency: 500, attack: 0.3, decay: 0.5, pitchEnvStart: 350, pitchEnvEnd: 600, modFreq: 6, modDepth: 30 } },
  { id: 'snake-hiss', name: 'Snake Hissing', category: 'animal', aliases: ['snake', 'hiss'], oscillator: { type: 'sawtooth', frequency: 5000, attack: 0.1, decay: 0.3, noiseAmount: 0.9, filterFreq: 6000, filterType: 'highpass' } },
  { id: 'horse-neigh', name: 'Horse Neighing', category: 'animal', aliases: ['horse', 'neigh', 'whinny'], oscillator: { type: 'sawtooth', frequency: 600, attack: 0.05, decay: 0.4, pitchEnvStart: 400, pitchEnvEnd: 900, modFreq: 8, modDepth: 100, noiseAmount: 0.1 } },
  { id: 'dolphin', name: 'Dolphin Clicking', category: 'animal', aliases: ['dolphin', 'click'], oscillator: { type: 'sine', frequency: 3000, attack: 0.001, decay: 0.02, pitchEnvStart: 4000, pitchEnvEnd: 2000, tremoloRate: 40, tremoloDepth: 0.8 } },
  { id: 'elephant', name: 'Elephant Trumpeting', category: 'animal', aliases: ['elephant', 'trumpet'], oscillator: { type: 'sawtooth', frequency: 300, attack: 0.1, decay: 0.5, pitchEnvStart: 200, pitchEnvEnd: 500, noiseAmount: 0.2, filterFreq: 1200, filterType: 'lowpass' } },
  { id: 'cow-moo', name: 'Cow Mooing', category: 'animal', aliases: ['cow', 'moo'], oscillator: { type: 'sawtooth', frequency: 150, attack: 0.2, decay: 0.6, pitchEnvStart: 130, pitchEnvEnd: 160, filterFreq: 500, filterType: 'lowpass', modFreq: 4, modDepth: 10 } },
  { id: 'chicken-cluck', name: 'Chicken Clucking', category: 'animal', aliases: ['chicken', 'cluck', 'hen'], oscillator: { type: 'square', frequency: 800, attack: 0.005, decay: 0.08, pitchEnvStart: 1000, pitchEnvEnd: 400, noiseAmount: 0.2 } },

  // NATURE
  { id: 'thunder', name: 'Thunder', category: 'nature', aliases: ['thunderstorm', 'lightning', 'storm'], oscillator: { type: 'sawtooth', frequency: 60, attack: 0.01, decay: 1.5, noiseAmount: 0.8, filterFreq: 200, filterType: 'lowpass', pitchEnvStart: 100, pitchEnvEnd: 30 } },
  { id: 'rain', name: 'Rain', category: 'nature', aliases: ['rainfall', 'raining', 'drizzle'], oscillator: { type: 'sawtooth', frequency: 1000, attack: 0.5, decay: 0.5, noiseAmount: 0.95, filterFreq: 3000, filterType: 'lowpass' } },
  { id: 'wind', name: 'Wind Blowing', category: 'nature', aliases: ['wind', 'breeze', 'gust'], oscillator: { type: 'sine', frequency: 300, modFreq: 0.5, modDepth: 200, attack: 0.5, decay: 0.5, noiseAmount: 0.6, filterFreq: 1000, filterType: 'lowpass' } },
  { id: 'ocean-waves', name: 'Ocean Waves', category: 'nature', aliases: ['ocean', 'waves', 'surf', 'sea'], oscillator: { type: 'sine', frequency: 200, modFreq: 0.15, modDepth: 150, attack: 0.8, decay: 0.8, noiseAmount: 0.7, filterFreq: 500, filterType: 'lowpass' } },
  { id: 'waterfall', name: 'Waterfall', category: 'nature', aliases: ['waterfall', 'cascade'], oscillator: { type: 'sawtooth', frequency: 500, attack: 0.3, decay: 0.3, noiseAmount: 0.85, filterFreq: 2000, filterType: 'lowpass' } },
  { id: 'fire-crackling', name: 'Fire Crackling', category: 'nature', aliases: ['fire', 'crackling', 'campfire', 'fireplace'], oscillator: { type: 'square', frequency: 100, attack: 0.001, decay: 0.05, noiseAmount: 0.9, filterFreq: 4000, filterType: 'lowpass', tremoloRate: 20, tremoloDepth: 0.9 } },
  { id: 'earthquake', name: 'Earthquake Rumble', category: 'nature', aliases: ['earthquake', 'rumble', 'tremor'], oscillator: { type: 'sine', frequency: 20, attack: 0.5, decay: 1.0, noiseAmount: 0.5, modFreq: 3, modDepth: 15, filterFreq: 100, filterType: 'lowpass' } },
  { id: 'volcano', name: 'Volcanic Eruption', category: 'nature', aliases: ['volcano', 'eruption', 'lava'], oscillator: { type: 'sawtooth', frequency: 40, attack: 0.2, decay: 1.2, noiseAmount: 0.7, filterFreq: 300, filterType: 'lowpass', pitchEnvStart: 30, pitchEnvEnd: 60 } },
  { id: 'hail', name: 'Hailstorm', category: 'nature', aliases: ['hail', 'hailstorm', 'ice'], oscillator: { type: 'square', frequency: 2000, attack: 0.001, decay: 0.01, noiseAmount: 0.8, tremoloRate: 15, tremoloDepth: 1, filterFreq: 5000, filterType: 'lowpass' } },
  { id: 'avalanche', name: 'Avalanche', category: 'nature', aliases: ['avalanche', 'landslide'], oscillator: { type: 'sawtooth', frequency: 80, attack: 0.3, decay: 1.5, noiseAmount: 0.8, filterFreq: 400, filterType: 'lowpass', pitchEnvStart: 120, pitchEnvEnd: 40 } },
  { id: 'stream', name: 'Babbling Brook', category: 'nature', aliases: ['stream', 'brook', 'creek', 'river'], oscillator: { type: 'sine', frequency: 800, modFreq: 3, modDepth: 300, attack: 0.3, decay: 0.3, noiseAmount: 0.5, filterFreq: 2000, filterType: 'lowpass' } },

  // MACHINE
  { id: 'dial-up', name: 'Dial-up Modem', category: 'machine', aliases: ['modem', 'dial-up', 'internet', 'dialup'], oscillator: { type: 'square', frequency: 1200, modFreq: 8, modDepth: 600, attack: 0.01, decay: 0.1, tremoloRate: 4, tremoloDepth: 0.5 } },
  { id: 'typewriter', name: 'Typewriter', category: 'machine', aliases: ['typewriter', 'typing', 'keys'], oscillator: { type: 'square', frequency: 3000, attack: 0.001, decay: 0.02, noiseAmount: 0.6, tremoloRate: 8, tremoloDepth: 1, filterFreq: 5000, filterType: 'lowpass' } },
  { id: 'car-engine', name: 'Car Engine', category: 'machine', aliases: ['car', 'engine', 'motor', 'vehicle'], oscillator: { type: 'sawtooth', frequency: 80, modFreq: 40, modDepth: 20, attack: 0.3, decay: 0.3, filterFreq: 400, filterType: 'lowpass', noiseAmount: 0.2 } },
  { id: 'helicopter', name: 'Helicopter', category: 'machine', aliases: ['helicopter', 'chopper', 'rotor'], oscillator: { type: 'sawtooth', frequency: 120, modFreq: 6, modDepth: 60, attack: 0.2, decay: 0.2, tremoloRate: 20, tremoloDepth: 0.7, filterFreq: 600, filterType: 'lowpass' } },
  { id: 'train', name: 'Train on Tracks', category: 'machine', aliases: ['train', 'railroad', 'railway', 'locomotive'], oscillator: { type: 'square', frequency: 200, attack: 0.01, decay: 0.1, tremoloRate: 4, tremoloDepth: 0.8, noiseAmount: 0.4, filterFreq: 800, filterType: 'lowpass' } },
  { id: 'clock-ticking', name: 'Clock Ticking', category: 'machine', aliases: ['clock', 'tick', 'ticking', 'tick-tock'], oscillator: { type: 'sine', frequency: 4000, attack: 0.001, decay: 0.01, tremoloRate: 2, tremoloDepth: 1, filterFreq: 5000, filterType: 'highpass' } },
  { id: 'camera-shutter', name: 'Camera Shutter', category: 'machine', aliases: ['camera', 'shutter', 'photo', 'snapshot'], oscillator: { type: 'square', frequency: 2000, attack: 0.001, decay: 0.03, noiseAmount: 0.7, filterFreq: 4000, filterType: 'lowpass' } },
  { id: 'chainsaw', name: 'Chainsaw', category: 'machine', aliases: ['chainsaw', 'saw'], oscillator: { type: 'sawtooth', frequency: 100, modFreq: 50, modDepth: 40, attack: 0.05, decay: 0.1, noiseAmount: 0.3, filterFreq: 1500, filterType: 'lowpass' } },
  { id: 'alarm-clock', name: 'Alarm Clock', category: 'machine', aliases: ['alarm', 'alarm clock', 'wake up'], oscillator: { type: 'square', frequency: 880, attack: 0.001, decay: 0.01, tremoloRate: 8, tremoloDepth: 1 } },
  { id: 'siren', name: 'Emergency Siren', category: 'machine', aliases: ['siren', 'ambulance', 'police', 'emergency'], oscillator: { type: 'sine', frequency: 700, attack: 0.1, decay: 0.1, pitchEnvStart: 500, pitchEnvEnd: 900, modFreq: 1.5, modDepth: 200 } },
  { id: 'jackhammer', name: 'Jackhammer', category: 'machine', aliases: ['jackhammer', 'drill', 'construction'], oscillator: { type: 'sawtooth', frequency: 60, attack: 0.001, decay: 0.03, tremoloRate: 25, tremoloDepth: 1, noiseAmount: 0.5, filterFreq: 500, filterType: 'lowpass' } },
  { id: 'airplane', name: 'Airplane Flying', category: 'machine', aliases: ['airplane', 'plane', 'jet', 'aircraft'], oscillator: { type: 'sawtooth', frequency: 150, attack: 0.5, decay: 0.5, noiseAmount: 0.4, filterFreq: 600, filterType: 'lowpass', modFreq: 2, modDepth: 20 } },
  { id: 'printer', name: 'Printer Printing', category: 'machine', aliases: ['printer', 'printing'], oscillator: { type: 'square', frequency: 500, attack: 0.001, decay: 0.05, tremoloRate: 12, tremoloDepth: 1, noiseAmount: 0.3, filterFreq: 2000, filterType: 'lowpass' } },
  { id: 'microwave', name: 'Microwave Beeping', category: 'machine', aliases: ['microwave', 'beep', 'beeping'], oscillator: { type: 'sine', frequency: 2400, attack: 0.01, decay: 0.15, tremoloRate: 5, tremoloDepth: 1 } },
  { id: 'washing-machine', name: 'Washing Machine', category: 'machine', aliases: ['washer', 'washing machine', 'laundry'], oscillator: { type: 'sine', frequency: 60, modFreq: 1, modDepth: 30, attack: 0.3, decay: 0.3, noiseAmount: 0.3, filterFreq: 300, filterType: 'lowpass' } },

  // HUMAN
  { id: 'snoring', name: 'Snoring', category: 'human', aliases: ['snore', 'snoring', 'sleep'], oscillator: { type: 'sawtooth', frequency: 100, modFreq: 0.4, modDepth: 50, attack: 0.3, decay: 0.5, noiseAmount: 0.3, filterFreq: 500, filterType: 'lowpass' } },
  { id: 'heartbeat', name: 'Heartbeat', category: 'human', aliases: ['heart', 'heartbeat', 'pulse'], oscillator: { type: 'sine', frequency: 50, attack: 0.02, decay: 0.15, tremoloRate: 1.2, tremoloDepth: 1, filterFreq: 200, filterType: 'lowpass' } },
  { id: 'clapping', name: 'Clapping', category: 'human', aliases: ['clap', 'clapping', 'applause'], oscillator: { type: 'sawtooth', frequency: 500, attack: 0.001, decay: 0.04, noiseAmount: 0.9, tremoloRate: 5, tremoloDepth: 1, filterFreq: 3000, filterType: 'lowpass' } },
  { id: 'laughter', name: 'Laughter', category: 'human', aliases: ['laugh', 'laughter', 'laughing', 'giggle'], oscillator: { type: 'sine', frequency: 300, attack: 0.02, decay: 0.1, tremoloRate: 8, tremoloDepth: 0.6, modFreq: 3, modDepth: 80, pitchEnvStart: 350, pitchEnvEnd: 250 } },
  { id: 'sneeze', name: 'Sneezing', category: 'human', aliases: ['sneeze', 'sneezing', 'achoo'], oscillator: { type: 'sawtooth', frequency: 800, attack: 0.01, decay: 0.3, noiseAmount: 0.8, pitchEnvStart: 200, pitchEnvEnd: 2000, filterFreq: 3000, filterType: 'lowpass' } },
  { id: 'cough', name: 'Coughing', category: 'human', aliases: ['cough', 'coughing'], oscillator: { type: 'sawtooth', frequency: 300, attack: 0.01, decay: 0.2, noiseAmount: 0.7, pitchEnvStart: 400, pitchEnvEnd: 200, filterFreq: 1500, filterType: 'lowpass' } },
  { id: 'whistle', name: 'Whistling', category: 'human', aliases: ['whistle', 'whistling'], oscillator: { type: 'sine', frequency: 1200, modFreq: 5, modDepth: 100, attack: 0.05, decay: 0.1 } },
  { id: 'footsteps', name: 'Footsteps', category: 'human', aliases: ['footsteps', 'walking', 'steps'], oscillator: { type: 'sine', frequency: 200, attack: 0.005, decay: 0.08, noiseAmount: 0.7, tremoloRate: 3, tremoloDepth: 1, filterFreq: 1000, filterType: 'lowpass' } },
  { id: 'baby-crying', name: 'Baby Crying', category: 'human', aliases: ['baby', 'crying', 'infant', 'wailing'], oscillator: { type: 'sawtooth', frequency: 500, attack: 0.05, decay: 0.3, pitchEnvStart: 400, pitchEnvEnd: 700, modFreq: 6, modDepth: 80, filterFreq: 2000, filterType: 'lowpass' } },
  { id: 'yawning', name: 'Yawning', category: 'human', aliases: ['yawn', 'yawning'], oscillator: { type: 'sine', frequency: 250, attack: 0.3, decay: 0.5, pitchEnvStart: 300, pitchEnvEnd: 150, modFreq: 3, modDepth: 30 } },
  { id: 'hiccup', name: 'Hiccupping', category: 'human', aliases: ['hiccup', 'hiccups'], oscillator: { type: 'sine', frequency: 400, attack: 0.005, decay: 0.08, pitchEnvStart: 500, pitchEnvEnd: 300, noiseAmount: 0.2 } },
  { id: 'snapping', name: 'Finger Snapping', category: 'human', aliases: ['snap', 'snapping', 'finger snap'], oscillator: { type: 'sine', frequency: 3500, attack: 0.001, decay: 0.05, noiseAmount: 0.3, filterFreq: 5000, filterType: 'highpass' } },
  { id: 'gargling', name: 'Gargling', category: 'human', aliases: ['gargle', 'gargling', 'mouthwash'], oscillator: { type: 'sine', frequency: 200, modFreq: 25, modDepth: 100, attack: 0.1, decay: 0.2, noiseAmount: 0.4, filterFreq: 1000, filterType: 'lowpass' } },
  { id: 'burp', name: 'Burping', category: 'human', aliases: ['burp', 'belch'], oscillator: { type: 'sawtooth', frequency: 100, attack: 0.02, decay: 0.3, pitchEnvStart: 150, pitchEnvEnd: 60, noiseAmount: 0.3, filterFreq: 400, filterType: 'lowpass' } },

  // MUSIC
  { id: 'drum-roll', name: 'Drum Roll', category: 'music', aliases: ['drum', 'drum roll', 'snare roll'], oscillator: { type: 'sine', frequency: 200, attack: 0.001, decay: 0.03, noiseAmount: 0.8, tremoloRate: 30, tremoloDepth: 0.7, filterFreq: 4000, filterType: 'lowpass' } },
  { id: 'cymbal-crash', name: 'Cymbal Crash', category: 'music', aliases: ['cymbal', 'crash'], oscillator: { type: 'sawtooth', frequency: 4000, attack: 0.001, decay: 0.8, noiseAmount: 0.9, filterFreq: 8000, filterType: 'highpass' } },
  { id: 'guitar-strum', name: 'Guitar Strum', category: 'music', aliases: ['guitar', 'strum'], oscillator: { type: 'sawtooth', frequency: 330, attack: 0.005, decay: 0.5, harmonics: [1, 2, 3, 4], filterFreq: 2000, filterType: 'lowpass' } },
  { id: 'piano-chord', name: 'Piano Chord', category: 'music', aliases: ['piano', 'chord', 'keys'], oscillator: { type: 'sine', frequency: 262, attack: 0.01, decay: 0.8, harmonics: [1, 1.26, 1.5] } },
  { id: 'trumpet-blast', name: 'Trumpet Blast', category: 'music', aliases: ['trumpet', 'brass', 'horn', 'fanfare'], oscillator: { type: 'sawtooth', frequency: 466, attack: 0.05, decay: 0.4, filterFreq: 2000, filterType: 'lowpass', harmonics: [1, 2, 3] } },
  { id: 'violin', name: 'Violin Playing', category: 'music', aliases: ['violin', 'fiddle', 'strings'], oscillator: { type: 'sawtooth', frequency: 440, attack: 0.1, decay: 0.4, modFreq: 6, modDepth: 5, filterFreq: 3000, filterType: 'lowpass' } },
  { id: 'bass-drop', name: 'Bass Drop', category: 'music', aliases: ['bass', 'bass drop', 'sub', 'wub'], oscillator: { type: 'sine', frequency: 40, attack: 0.01, decay: 1.0, pitchEnvStart: 200, pitchEnvEnd: 30, modFreq: 3, modDepth: 15 } },
  { id: 'record-scratch', name: 'Record Scratch', category: 'music', aliases: ['record', 'scratch', 'vinyl', 'dj'], oscillator: { type: 'sawtooth', frequency: 500, attack: 0.01, decay: 0.15, pitchEnvStart: 2000, pitchEnvEnd: 200, noiseAmount: 0.4, filterFreq: 3000, filterType: 'lowpass' } },
  { id: 'tambourine', name: 'Tambourine', category: 'music', aliases: ['tambourine', 'jingle'], oscillator: { type: 'square', frequency: 6000, attack: 0.001, decay: 0.1, noiseAmount: 0.7, tremoloRate: 15, tremoloDepth: 0.5, filterFreq: 8000, filterType: 'highpass' } },
  { id: 'harmonica', name: 'Harmonica', category: 'music', aliases: ['harmonica', 'mouth organ', 'blues harp'], oscillator: { type: 'square', frequency: 523, modFreq: 5, modDepth: 10, attack: 0.05, decay: 0.3, filterFreq: 2000, filterType: 'lowpass' } },

  // HOUSEHOLD
  { id: 'door-knock', name: 'Door Knocking', category: 'household', aliases: ['knock', 'knocking', 'door'], oscillator: { type: 'sine', frequency: 400, attack: 0.001, decay: 0.06, tremoloRate: 4, tremoloDepth: 1, noiseAmount: 0.4, filterFreq: 2000, filterType: 'lowpass' } },
  { id: 'doorbell', name: 'Doorbell', category: 'household', aliases: ['doorbell', 'ding-dong', 'bell'], oscillator: { type: 'sine', frequency: 880, attack: 0.01, decay: 0.5, harmonics: [1, 1.5] } },
  { id: 'phone-ring', name: 'Phone Ringing', category: 'household', aliases: ['phone', 'ringing', 'telephone', 'ringtone'], oscillator: { type: 'sine', frequency: 1400, attack: 0.01, decay: 0.05, tremoloRate: 20, tremoloDepth: 1, harmonics: [1, 1.2] } },
  { id: 'glass-breaking', name: 'Glass Breaking', category: 'household', aliases: ['glass', 'breaking', 'shatter', 'smash'], oscillator: { type: 'square', frequency: 3000, attack: 0.001, decay: 0.3, noiseAmount: 0.9, filterFreq: 6000, filterType: 'highpass', pitchEnvStart: 5000, pitchEnvEnd: 1000 } },
  { id: 'zipper', name: 'Zipper', category: 'household', aliases: ['zipper', 'zip', 'unzip'], oscillator: { type: 'sawtooth', frequency: 2000, attack: 0.01, decay: 0.3, noiseAmount: 0.5, pitchEnvStart: 1000, pitchEnvEnd: 3000, filterFreq: 4000, filterType: 'lowpass' } },
  { id: 'water-dripping', name: 'Water Dripping', category: 'household', aliases: ['drip', 'dripping', 'faucet', 'leak'], oscillator: { type: 'sine', frequency: 1500, attack: 0.001, decay: 0.1, pitchEnvStart: 2000, pitchEnvEnd: 800, tremoloRate: 2, tremoloDepth: 1 } },
  { id: 'toilet-flush', name: 'Toilet Flushing', category: 'household', aliases: ['toilet', 'flush', 'flushing'], oscillator: { type: 'sawtooth', frequency: 300, attack: 0.1, decay: 1.0, noiseAmount: 0.7, pitchEnvStart: 400, pitchEnvEnd: 100, filterFreq: 800, filterType: 'lowpass' } },
  { id: 'blender', name: 'Blender', category: 'household', aliases: ['blender', 'blending', 'smoothie'], oscillator: { type: 'sawtooth', frequency: 200, modFreq: 100, modDepth: 80, attack: 0.1, decay: 0.1, noiseAmount: 0.4, filterFreq: 1500, filterType: 'lowpass' } },
  { id: 'vacuum', name: 'Vacuum Cleaner', category: 'household', aliases: ['vacuum', 'hoover', 'vacuuming'], oscillator: { type: 'sawtooth', frequency: 120, attack: 0.3, decay: 0.3, noiseAmount: 0.5, filterFreq: 600, filterType: 'lowpass', modFreq: 2, modDepth: 20 } },
  { id: 'scissors', name: 'Scissors Cutting', category: 'household', aliases: ['scissors', 'cutting', 'snip'], oscillator: { type: 'sawtooth', frequency: 3000, attack: 0.001, decay: 0.04, noiseAmount: 0.6, tremoloRate: 3, tremoloDepth: 1, filterFreq: 5000, filterType: 'lowpass' } },
  { id: 'keys-jingling', name: 'Keys Jingling', category: 'household', aliases: ['keys', 'jingling', 'keychain'], oscillator: { type: 'sine', frequency: 5000, attack: 0.001, decay: 0.08, tremoloRate: 10, tremoloDepth: 0.8, harmonics: [1, 1.3, 1.7] } },
  { id: 'cork-pop', name: 'Cork Popping', category: 'household', aliases: ['cork', 'pop', 'bottle', 'champagne', 'wine'], oscillator: { type: 'sine', frequency: 600, attack: 0.001, decay: 0.08, pitchEnvStart: 300, pitchEnvEnd: 1200, noiseAmount: 0.4 } },
  { id: 'bubble-wrap', name: 'Bubble Wrap Popping', category: 'household', aliases: ['bubble wrap', 'popping', 'bubbles'], oscillator: { type: 'sine', frequency: 2000, attack: 0.001, decay: 0.02, tremoloRate: 6, tremoloDepth: 1, noiseAmount: 0.3 } },
  { id: 'match-strike', name: 'Match Striking', category: 'household', aliases: ['match', 'striking', 'lighter', 'flame'], oscillator: { type: 'sawtooth', frequency: 4000, attack: 0.001, decay: 0.15, noiseAmount: 0.8, filterFreq: 5000, filterType: 'highpass', pitchEnvStart: 6000, pitchEnvEnd: 2000 } },
  { id: 'creaky-door', name: 'Creaky Door', category: 'household', aliases: ['creak', 'creaky', 'squeaky door', 'hinge'], oscillator: { type: 'sine', frequency: 400, modFreq: 7, modDepth: 200, attack: 0.1, decay: 0.4, pitchEnvStart: 300, pitchEnvEnd: 600 } },
  { id: 'bowling', name: 'Bowling Strike', category: 'household', aliases: ['bowling', 'strike', 'pins', 'bowling alley'], oscillator: { type: 'sine', frequency: 300, attack: 0.01, decay: 0.5, noiseAmount: 0.7, pitchEnvStart: 200, pitchEnvEnd: 400, filterFreq: 2000, filterType: 'lowpass' } },
];

export const CATEGORIES = ['animal', 'nature', 'machine', 'human', 'music', 'household'] as const;
export type Category = typeof CATEGORIES[number];

export const CATEGORY_EMOJIS: Record<Category, string> = {
  animal: '🐾',
  nature: '🌿',
  machine: '⚙️',
  human: '🧑',
  music: '🎵',
  household: '🏠',
};
