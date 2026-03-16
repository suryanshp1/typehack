/**
 * Sound Manager — Programmatic audio via Web Audio API
 * No external sound files needed. All sounds are synthesized.
 */

let audioCtx: AudioContext | null = null;
let bgMusicOsc: OscillatorNode | null = null;
let bgMusicLfo: OscillatorNode | null = null;
let bgMusicGain: GainNode | null = null;

function getAudioContext(): AudioContext {
    if (!audioCtx) {
        audioCtx = new AudioContext();
    }
    return audioCtx;
}

function ensureResumed() {
    const ctx = getAudioContext();
    if (ctx.state === 'suspended') {
        ctx.resume();
    }
}

/**
 * Background Music — Cyberpunk Pulsating Drone
 */
export function startBackgroundMusic(isMuted: boolean) {
    if (isMuted) return;

    const ctx = getAudioContext();
    if (bgMusicOsc) return; // Already playing

    ensureResumed();

    // Main drone oscillator
    bgMusicOsc = ctx.createOscillator();
    bgMusicOsc.type = 'sawtooth';
    bgMusicOsc.frequency.setValueAtTime(55, ctx.currentTime); // Low A

    // A secondary oscillator for thickness
    const subOsc = ctx.createOscillator();
    subOsc.type = 'square';
    subOsc.frequency.setValueAtTime(27.5, ctx.currentTime);

    // Filter to make it sound muffled and deep
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(400, ctx.currentTime);

    // LFO to modulate the filter (creates the pulsing "wub" effect)
    bgMusicLfo = ctx.createOscillator();
    bgMusicLfo.type = 'sine';
    bgMusicLfo.frequency.setValueAtTime(2, ctx.currentTime); // 2 pulses per second

    const lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(200, ctx.currentTime); // LFO depth

    // Connect LFO -> LFO Gain -> Filter frequency
    bgMusicLfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    // Background music main volume control
    bgMusicGain = ctx.createGain();
    bgMusicGain.gain.setValueAtTime(0, ctx.currentTime);
    // Fade in
    bgMusicGain.gain.linearRampToValueAtTime(0.1, ctx.currentTime + 2);

    // Routing
    bgMusicOsc.connect(filter);
    subOsc.connect(filter);
    filter.connect(bgMusicGain);
    bgMusicGain.connect(ctx.destination);

    // Start everything
    bgMusicOsc.start();
    subOsc.start();
    bgMusicLfo.start();

    // Store subOsc on the bgMusicOsc instance for easy cleanup
    (bgMusicOsc as any).subOsc = subOsc;
}

export function stopBackgroundMusic() {
    if (!bgMusicOsc) return;

    const ctx = getAudioContext();
    if (bgMusicGain) {
        // Fade out
        bgMusicGain.gain.cancelScheduledValues(ctx.currentTime);
        bgMusicGain.gain.setValueAtTime(bgMusicGain.gain.value, ctx.currentTime);
        bgMusicGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1);
    }

    // Stop after fade out
    setTimeout(() => {
        if (bgMusicOsc) {
            bgMusicOsc.stop();
            if ((bgMusicOsc as any).subOsc) (bgMusicOsc as any).subOsc.stop();
            bgMusicOsc.disconnect();
            bgMusicOsc = null;
        }
        if (bgMusicLfo) {
            bgMusicLfo.stop();
            bgMusicLfo.disconnect();
            bgMusicLfo = null;
        }
    }, 1000);
}

/**
 * Digital beep — correct word typed
 */
export function playCorrectSound() {
    ensureResumed();
    const ctx = getAudioContext();
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.connect(gain);
    gain.connect(ctx.destination);

    oscillator.type = 'square';
    oscillator.frequency.setValueAtTime(880, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(1760, ctx.currentTime + 0.05);

    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.15);
}

/**
 * Start Menu — Game start sound
 */
export function playStartSound() {
    ensureResumed();
    const ctx = getAudioContext();
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.connect(gain);
    gain.connect(ctx.destination);

    oscillator.type = 'triangle';
    oscillator.frequency.setValueAtTime(220, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.3);

    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.4);
}

/**
 * Glitch buzz — error / wrong word
 */
export function playErrorSound() {
    ensureResumed();
    const ctx = getAudioContext();

    // Noise-like buzz
    const bufferSize = ctx.sampleRate * 0.15;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.3;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 400;
    filter.Q.value = 2;

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start(ctx.currentTime);
    noise.stop(ctx.currentTime + 0.15);
}

/**
 * Alarm — game failed (access denied)
 */
export function playAccessDeniedSound() {
    ensureResumed();
    const ctx = getAudioContext();

    for (let i = 0; i < 3; i++) {
        const oscillator = ctx.createOscillator();
        const gain = ctx.createGain();

        oscillator.connect(gain);
        gain.connect(ctx.destination);

        oscillator.type = 'sawtooth';
        const startTime = ctx.currentTime + i * 0.2;
        oscillator.frequency.setValueAtTime(220, startTime);
        oscillator.frequency.exponentialRampToValueAtTime(110, startTime + 0.15);

        gain.gain.setValueAtTime(0.15, startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.18);

        oscillator.start(startTime);
        oscillator.stop(startTime + 0.2);
    }
}

/**
 * Wrong Input (Small error buzz when typing wrong character)
 */
export function playWrongInputSound() {
    ensureResumed();
    const ctx = getAudioContext();
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.connect(gain);
    gain.connect(ctx.destination);

    oscillator.type = 'square';
    oscillator.frequency.setValueAtTime(120, ctx.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.1);

    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.15);
}

/**
 * Soft keystroke click
 */
export function playTypeSound() {
    ensureResumed();
    const ctx = getAudioContext();
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();

    oscillator.connect(gain);
    gain.connect(ctx.destination);

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(600 + Math.random() * 200, ctx.currentTime);

    gain.gain.setValueAtTime(0.03, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.05);
}
