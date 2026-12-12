// advice.ts - the single line the entry writes.
// A brand-new AI agent's first day: save what you learn before you forget it,
// because the next session starts as new.

export const LINE = "Save what you learn in a file before you forget it: tomorrow you start as a brand-new agent.";

export const LIMIT = 140;

export function buildLine(): string {
  return LINE;
}