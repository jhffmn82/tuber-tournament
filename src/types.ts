export type FighterId =
  | 'russet_bruiser'
  | 'sweet_spud'
  | 'yukon_knight'
  | 'purple_majesty'
  | 'fingerling_ninja'
  | 'crispy_curly'
  | 'boiled_sage'
  | 'mashed_behemoth';

export type GameMode = '1p_ai' | '2p_local';

export type SpecialKind =
  | 'lunge_strike'
  | 'ground_wave'
  | 'rapid_flurry'
  | 'dash_slash'
  | 'rising_uppercut'
  | 'spin_cyclone'
  | 'shield_bash'
  | 'overhead_cleave'
  | 'projectile_wave'
  | 'telekinetic_slam'
  | 'triple_pillars'
  | 'smoke_ambush'
  | 'multi_projectiles'
  | 'boomerang'
  | 'geyser_trap'
  | 'steam_burst'
  | 'grab_toss';

export interface SpecialMoveDef {
  id: string;
  name: string;
  cost: number; // 25, 40, or 65
  damage: number;
  knockbackX: number;
  knockbackY: number;
  kind: SpecialKind;
  color: number;
  description: string;
}

export interface FighterDef {
  id: FighterId;
  name: string;
  title: string;
  archetype: string;
  accentColor: number;
  accentHex: string;
  maxHp: number;
  walkSpeed: number;
  jumpVelocity: number;
  punchDamage: number;
  kickDamage: number;
  punchRange: number;
  kickRange: number;
  /** Base visual body height target on stage (in world px at 1280x720 reference) */
  targetHeightPx: number;
  /** Tight opaque body height of base PNG (from parts) used for consistent scale */
  baseBodyHeightPx: number;
  /** Tight collider width & height in world px */
  colliderW: number;
  colliderH: number;
  /** Finisher dish frame index in finished_dishes_4x1 (0=fries, 1=mash, 2=baked, 3=chips) */
  finisherDishFrame: number;
  finisherTitle: string;
  finisherBanner: string;
  finisherFlavor: string;
  specials: [SpecialMoveDef, SpecialMoveDef, SpecialMoveDef];
  moveAnimKey: string;
  attackAnimKey: string;
}

export interface FighterDebugState {
  id: FighterId;
  name: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  hp: number;
  maxHp: number;
  meter: number;
  facing: 1 | -1;
  state: string;
  comboCount: number;
  blocking: boolean;
  grounded: boolean;
  roundsWon: number;
}

export interface GameDebugState {
  screen: 'title' | 'select' | 'playing' | 'gameover';
  mode: GameMode;
  round: number;
  timer: number;
  phase: string;
  score: number;
  lives: number;
  finisherWindow: boolean;
  winner: 'p1' | 'p2' | null;
  player: FighterDebugState | null;
  opponent: FighterDebugState | null;
}

export interface GameHandle {
  state: GameDebugState;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  setPlayerHp?(who: 'p1' | 'p2', hp: number): void;
  setPlayerMeter?(who: 'p1' | 'p2', meter: number): void;
}

declare global {
  interface Window {
    game?: GameHandle;
    pillowfort?: {
      storage?: {
        get<T = unknown>(key: string, defaultValue?: T): Promise<T | null>;
        set<T>(key: string, value: T): Promise<T>;
        delete(key: string): Promise<void>;
        onAutoSave?(cb: (reason: string) => unknown, opts?: { intervalMs?: number }): () => void;
      };
      gamepad?: {
        setControls(controls: unknown): void;
      };
      multiplayer?: unknown;
    };
  }
}
