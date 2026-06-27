let playedForToken: string | null = null;

export function playTurnNotification(tokenKey: string) {
  if (typeof window === "undefined") return;
  if (playedForToken === tokenKey) return;

  playedForToken = tokenKey;

  try {
    const context = new AudioContext();
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(880, context.currentTime);
    gain.gain.setValueAtTime(0.0001, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.2, context.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.45);

    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.5);
  } catch {
    // Audio may be blocked until user interaction; safe to ignore.
  }
}

export function resetTurnNotification() {
  playedForToken = null;
}
