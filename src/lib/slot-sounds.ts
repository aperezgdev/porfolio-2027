const MUTED_KEY = "slot-machine-muted";
const VOLUME = 0.16;
const SILENCE = 0.0001;

const STOP_NOTES = [262, 330, 392];
const WIN_NOTES = [523, 659, 784, 1047, 784, 1047, 1319, 1568];
const WIN_NOTE_GAP = 0.09;
const LOSE_NOTES = [311, 294, 277, 220];
const LOSE_NOTE_GAP = 0.17;

interface Note {
  frequency: number;
  /** Frequency the note slides to before it ends. */
  slideTo?: number;
  delay?: number;
  duration: number;
  volume?: number;
  wave?: OscillatorType;
}

/** Chiptune effects synthesised on the fly, so there are no audio files to download. */
export const createSlotSounds = () => {
  let muted = localStorage.getItem(MUTED_KEY) === "true";
  let context: AudioContext | undefined;
  let output: GainNode | undefined;

  const play = ({
    frequency,
    slideTo = frequency,
    delay = 0,
    duration,
    volume = 1,
    wave = "square",
  }: Note) => {
    if (!context || !output) return;
    const startTime = context.currentTime + delay;
    const endTime = startTime + duration;

    const oscillator = context.createOscillator();
    oscillator.type = wave;
    oscillator.frequency.setValueAtTime(frequency, startTime);
    oscillator.frequency.exponentialRampToValueAtTime(slideTo, endTime);

    const envelope = context.createGain();
    envelope.gain.setValueAtTime(volume, startTime);
    envelope.gain.exponentialRampToValueAtTime(SILENCE, endTime);

    oscillator.connect(envelope).connect(output);
    oscillator.start(startTime);
    oscillator.stop(endTime);
  };

  return {
    start: () => {
      context ??= new AudioContext();
      context.resume().catch(() => {});
      output?.disconnect();
      output = context.createGain();
      output.gain.value = muted ? 0 : VOLUME;
      output.connect(context.destination);
    },
    /** Cuts everything off, including notes already scheduled. */
    stop: () => {
      output?.disconnect();
      output = undefined;
    },
    isMuted: () => muted,
    toggleMuted: () => {
      muted = !muted;
      localStorage.setItem(MUTED_KEY, String(muted));
      if (output) output.gain.value = muted ? 0 : VOLUME;
    },
    lever: () => {
      play({ frequency: 420, slideTo: 90, duration: 0.22 });
      play({ frequency: 90, slideTo: 60, delay: 0.2, duration: 0.09, wave: "triangle", volume: 2 });
      play({ frequency: 180, slideTo: 640, delay: 0.32, duration: 0.18, volume: 0.6 });
    },
    /** `tension` goes from 0 to 1 and raises the pitch while the last reel is in suspense. */
    tick: (tension: number) => {
      play({ frequency: 700 + tension * 900, duration: 0.03, volume: 0.3 + tension * 0.35 });
    },
    reelStop: (index: number) => {
      play({ frequency: 150, slideTo: 50, duration: 0.14, wave: "triangle", volume: 2.5 });
      play({ frequency: STOP_NOTES[index], duration: 0.16, volume: 0.8 });
    },
    win: () => {
      WIN_NOTES.forEach((frequency, index) => {
        const isLast = index === WIN_NOTES.length - 1;
        const delay = 0.15 + index * WIN_NOTE_GAP;
        play({ frequency, delay, duration: isLast ? 0.7 : 0.13 });
        play({ frequency: frequency / 2, delay, duration: isLast ? 0.7 : 0.13, wave: "triangle" });
      });
    },
    lose: () => {
      LOSE_NOTES.forEach((frequency, index) => {
        const isLast = index === LOSE_NOTES.length - 1;
        play({
          frequency,
          slideTo: isLast ? frequency / 2 : frequency * 0.96,
          delay: 0.2 + index * LOSE_NOTE_GAP,
          duration: isLast ? 0.5 : 0.15,
          volume: 0.7,
        });
      });
    },
  };
};
