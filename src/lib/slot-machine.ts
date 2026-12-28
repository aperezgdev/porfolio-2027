import { launchConfetti } from "./confetti";
import { createSlotSounds } from "./slot-sounds";
import { REEL_HEIGHT, type SlotSymbol, slotSymbols } from "./slot-symbols";

const SVG_NAMESPACE = "http://www.w3.org/2000/svg";
const SYMBOLS = slotSymbols.map(({ name }) => name);

const WIN_CHANCE = 0.3;
const MAX_LOSING_STREAK = 4;

const AUTO_SPIN_DELAY_MS = 900;
const BASE_CELLS = 14;
const EXTRA_CELLS_PER_REEL = 7;
const BASE_SPIN_MS = 1300;
const EXTRA_SPIN_MS_PER_REEL = 750;
const SUSPENSE_EXTRA_CELLS = 8;
const SUSPENSE_EXTRA_MS = 1600;
const STOP_FLASH_MS = 120;
const SPIN_EASING = "cubic-bezier(0.2, 0.6, 0.35, 1.03)";

type State = "idle" | "spinning" | "win" | "lose";

export interface SlotMachineTexts {
  intro: string;
  spinning: string;
  suspense: string;
  win: string;
  lose: readonly string[];
  soundOn: string;
  soundOff: string;
}

const pickRandom = <T>(items: readonly T[]) => items[Math.floor(Math.random() * items.length)];

const pickResult = (isWin: boolean): SlotSymbol[] => {
  if (isWin) return Array(3).fill(pickRandom(SYMBOLS));

  const first = pickRandom(SYMBOLS);
  const second = pickRandom(SYMBOLS);
  const third = pickRandom(SYMBOLS.filter((symbol) => symbol !== first || symbol !== second));
  return [first, second, third];
};

const createCell = (symbol: SlotSymbol, row: number) => {
  const cell = document.createElementNS(SVG_NAMESPACE, "use");
  cell.setAttribute("href", `#slot-${symbol}`);
  cell.setAttribute("y", String(row * REEL_HEIGHT));
  return cell;
};

export const createSlotMachine = (dialog: HTMLDialogElement, texts: SlotMachineTexts) => {
  const find = <T extends Element>(selector: string) => dialog.querySelector<T>(selector) as T;
  const message = find<HTMLElement>("[data-message]");
  const spinButton = find<HTMLButtonElement>("[data-spin]");
  const soundButton = find<HTMLButtonElement>("[data-sound]");
  const canvas = find<HTMLCanvasElement>("canvas");
  const strips = [...dialog.querySelectorAll<SVGGElement>("[data-strip]")];
  const reels = [...dialog.querySelectorAll<SVGGElement>("[data-reel]")];
  const sounds = createSlotSounds();
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  let shownSymbols: SlotSymbol[] = ["invader", "robot", "terminal"];
  let losingStreak = 0;
  let stoppedReels = 0;
  let autoSpinTimer = 0;
  let stopConfetti = () => {};

  const setState = (state: State, text: string) => {
    dialog.dataset.state = state;
    message.textContent = text;
    spinButton.setAttribute("aria-disabled", String(state === "spinning"));
  };

  const spinReel = async (index: number, target: SlotSymbol, isSuspense: boolean) => {
    const strip = strips[index];
    const cellCount =
      BASE_CELLS + index * EXTRA_CELLS_PER_REEL + (isSuspense ? SUSPENSE_EXTRA_CELLS : 0);
    const duration =
      BASE_SPIN_MS + index * EXTRA_SPIN_MS_PER_REEL + (isSuspense ? SUSPENSE_EXTRA_MS : 0);
    // The row above the target stays visible while the reel overshoots.
    const fillers = Array.from({ length: cellCount - 1 }, (_, row) =>
      createCell(pickRandom(SYMBOLS), row + 1),
    );
    strip.replaceChildren(
      createCell(pickRandom(SYMBOLS), -1),
      createCell(target, 0),
      ...fillers,
      createCell(shownSymbols[index], cellCount),
    );
    const animation = strip.animate(
      [
        { transform: `translateY(${-cellCount * REEL_HEIGHT}px)` },
        { transform: "translateY(0px)" },
      ],
      { duration, easing: SPIN_EASING },
    );

    let passedCells = 0;
    const tickOnNewCell = () => {
      if (animation.playState !== "running") return;
      const progress = animation.effect?.getComputedTiming().progress ?? 0;
      const currentCell = Math.floor(progress * cellCount);
      if (currentCell > passedCells) {
        passedCells = currentCell;
        // Only the leftmost spinning reel ticks, so the three do not overlap.
        if (index === stoppedReels) sounds.tick(dialog.dataset.suspense ? progress ** 4 : 0);
      }
      requestAnimationFrame(tickOnNewCell);
    };
    requestAnimationFrame(tickOnNewCell);

    await animation.finished;
    strip.replaceChildren(createCell(target, 0));
    stoppedReels = index + 1;
    sounds.reelStop(index);
    reels[index].animate([{ filter: "invert(1)" }, { filter: "none" }], {
      duration: STOP_FLASH_MS,
      easing: "step-end",
    });
  };

  const spinReels = async (result: SlotSymbol[]) => {
    const isSuspense = result[0] === result[1];
    stoppedReels = 0;
    sounds.lever();
    const [first, second, third] = result.map((target, index) =>
      spinReel(index, target, isSuspense && index === result.length - 1),
    );
    await Promise.all([first, second]);
    if (isSuspense) {
      dialog.dataset.suspense = "true";
      message.textContent = texts.suspense;
    }
    await third;
    delete dialog.dataset.suspense;
  };

  const spin = async () => {
    clearTimeout(autoSpinTimer);
    if (dialog.dataset.state === "spinning") return;
    stopConfetti();
    setState("spinning", texts.spinning);

    const isWin = losingStreak >= MAX_LOSING_STREAK || Math.random() < WIN_CHANCE;
    const result = pickResult(isWin);
    if (reducedMotion.matches) {
      strips.forEach((strip, index) => {
        strip.replaceChildren(createCell(result[index], 0));
      });
    } else {
      await spinReels(result);
    }

    shownSymbols = result;
    losingStreak = isWin ? 0 : losingStreak + 1;
    setState(isWin ? "win" : "lose", isWin ? texts.win : pickRandom(texts.lose));
    if (isWin) sounds.win();
    else sounds.lose();
    if (isWin && dialog.open && !reducedMotion.matches) stopConfetti = launchConfetti(canvas);
  };

  const showSoundState = () => {
    soundButton.textContent = sounds.isMuted() ? texts.soundOff : texts.soundOn;
  };

  strips.forEach((strip, index) => {
    strip.replaceChildren(createCell(shownSymbols[index], 0));
  });
  showSoundState();
  soundButton.addEventListener("click", () => {
    sounds.toggleMuted();
    showSoundState();
  });
  spinButton.addEventListener("click", spin);
  find("[data-lever]").addEventListener("click", spin);
  find("[data-close]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", ({ target }) => {
    if (target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    clearTimeout(autoSpinTimer);
    stopConfetti();
    sounds.stop();
  });

  return {
    open: () => {
      if (dialog.open) return;
      dialog.showModal();
      sounds.start();
      if (dialog.dataset.state === "spinning") return;
      setState("idle", texts.intro);
      autoSpinTimer = window.setTimeout(spin, AUTO_SPIN_DELAY_MS);
    },
  };
};
