/**
 * Headphones and sound cards switch off when a track is silent, and take a
 * moment to come back. The first words after the quiet time between two parts,
 * or after a question, are lost then. So a tone plays meanwhile that is too low
 * and too soft to hear, but is not silence.
 */
const TONE = { frequency: 25, volume: 0.005 };
/** How long they may take to come back, in milliseconds. */
const WAKES_IN = 1000;

let audio: AudioContext | undefined;
/** When the tone began. Nothing while it is off. */
let since: number | undefined;
let waiting: ReturnType<typeof setTimeout> | undefined;

/** Starts the tone, and says how long to wait until the first word. */
function wake() {
  try {
    if (!audio) {
      audio = new AudioContext();
      const tone = audio.createOscillator();
      const volume = audio.createGain();
      tone.frequency.value = TONE.frequency;
      volume.gain.value = TONE.volume;
      tone.connect(volume).connect(audio.destination);
      tone.start();
    }
    // A phone call stops it too.
    if (since === undefined || audio.state !== "running") {
      since = Date.now();
      audio.resume().catch(() => {});
    }
    return Math.max(0, WAKES_IN - (Date.now() - since));
  } catch {
    // No audio support. The voice plays without it.
    return 0;
  }
}

/** Plays the voice from where it is, once the speaker is awake. */
export function speak(player: HTMLAudioElement, speed: number) {
  clearTimeout(waiting);
  const wait = wake();
  // It plays at once but stands still, because Safari only lets a press start
  // it, and a press on Pause has to work meanwhile.
  player.playbackRate = wait ? 0 : speed;
  if (wait)
    waiting = setTimeout(() => {
      // Another speed may have been chosen, which starts it too.
      if (!player.playbackRate) player.playbackRate = speed;
    }, wait);
  return player.play();
}

/** Ends the tone, so that headphones can switch off again. */
export function letSleep() {
  since = undefined;
  if (audio?.state !== "closed") audio?.suspend().catch(() => {});
}
