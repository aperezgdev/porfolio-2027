const SEQUENCE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable || target.matches("input, textarea, select"));

export const onKonamiCode = (callback: () => void) => {
  let recentKeys: string[] = [];

  addEventListener("keydown", ({ key, repeat, target }) => {
    // Browser autofill dispatches keydown events without a key.
    if (!key || repeat || key === "Shift" || key === "CapsLock" || isTyping(target)) return;

    const normalizedKey = key.length === 1 ? key.toLowerCase() : key;
    recentKeys = [...recentKeys, normalizedKey].slice(-SEQUENCE.length);
    if (SEQUENCE.some((expected, index) => recentKeys[index] !== expected)) return;

    recentKeys = [];
    callback();
  });
};
