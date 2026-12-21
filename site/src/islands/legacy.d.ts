// Types for the old site's scripts, loaded from public/legacy/pop/ (see scripts/copy-legacy.mjs).
export interface RunResult {
  ok: boolean; stdout?: string; stderr?: string; compileOutput?: string; exitCode?: number;
  timedOut?: boolean; runtimeError?: boolean; offline?: boolean; note?: string; pass?: boolean;
}
export interface LegacyTest { vars?: string; stdin?: string; files?: Record<string, string>; hidden?: boolean; expected?: string }
export interface LegacyProblem {
  id: string; title: string; level: number; desc: string; solution: string; topic: string; template: string; set?: string;
  outFiles?: string[]; tests: LegacyTest[]; generated?: boolean; family?: string; seed?: number;
}
export interface Family { key: string; group: string; level: number; name: string }

declare global {
  interface Window {
    Runner: { run(source: string, stdin?: string): Promise<RunResult> };
    buildSource(p: LegacyProblem, t: LegacyTest, answer: string): string;
    normalizeOutput(s: string): string;
    Generator: {
      families: Family[];
      parseId(id: string): LegacyProblem | null;
      randomSeed(): number;
      randomKey(group?: string): string;
    };
    Lockdown: {
      start(o: { count?: number; onViolation?: (type: string) => void }): void;
      stop(): void;
      isActive(): boolean;
      enterFullscreen(): void;
      warn(type: string): void;
      ask(text: string, onYes: () => void, yesText?: string): void;
    };
  }
}
