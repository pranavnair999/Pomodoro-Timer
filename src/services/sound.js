let context;

/** Call from a user gesture so the browser allows audio later. */
export function unlock() {
  context ??= new AudioContext();
  context.resume();
}

export function chime() {
  if (!context) return;
  [660, 880].forEach((frequency, i) => {
    const at = context.currentTime + i * 0.25;
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(0.2, at);
    gain.gain.exponentialRampToValueAtTime(0.001, at + 0.5);
    osc.connect(gain).connect(context.destination);
    osc.start(at);
    osc.stop(at + 0.5);
  });
}
