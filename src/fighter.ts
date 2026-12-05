import Phaser from 'phaser';
import type { FighterDef, FighterDebugState, SpecialMoveDef } from './types';

export type FighterState =
  | 'idle'
  | 'walk'
  | 'jump'
  | 'crouch'
  | 'block'
  | 'punch'
  | 'kick'
  | 'special'
  | 'hitstun'
  | 'knockdown'
  | 'victory'
  | 'dizzy'
  | 'finished';

export interface FighterInput {
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
  block: boolean;
  punchJustPressed: boolean;
  kickJustPressed: boolean;
  special1JustPressed: boolean;
  special2JustPressed: boolean;
  special3JustPressed: boolean;
}

export interface HitboxEvent {
  attackerSlot: 'p1' | 'p2';
  damage: number;
  knockbackX: number;
  knockbackY: number;
  hitstunMs: number;
  range: number;
  isHeavy: boolean;
  isSpecial: boolean;
  color: number;
  label: string;
}

export const WORLD_W = 1280;
export const WORLD_H = 720;
export const FLOOR_Y = 618;
export const ARENA_LEFT = 95;
export const ARENA_RIGHT = 1185;
export const GRAVITY = 1650;

const MOVE_CELL_H = 300; // normalized internal body height inside 512x512 frames

export class Fighter {
  public readonly slot: 'p1' | 'p2';
  public readonly def: FighterDef;
  public readonly sprite: Phaser.GameObjects.Sprite;
  public readonly shadow: Phaser.GameObjects.Ellipse;

  public x: number;
  public y: number;
  public vx = 0;
  public vy = 0;
  public facing: 1 | -1;

  public hp: number;
  public maxHp: number;
  public meter = 30;
  public roundsWon = 0;

  public state: FighterState = 'idle';
  public stateTimer = 0;
  public stunTimer = 0;
  public comboCount = 0;
  public comboResetTimer = 0;
  public blocking = false;
  public grounded = true;

  public currentSpecial: SpecialMoveDef | null = null;
  public attackHasHit = false;
  public attackCanCancel = false;
  public queuedFollowup: 'kick' | 0 | 1 | 2 | null = null;
  public multiHitStage = 0;
  public armored = false;

  private baseScale: number;
  private yVisualOffset = 0;
  private flashTimer = 0;
  private blockHeld = false;

  constructor(
    scene: Phaser.Scene,
    parentContainer: Phaser.GameObjects.Container,
    slot: 'p1' | 'p2',
    def: FighterDef,
    startX: number,
  ) {
    this.slot = slot;
    this.def = def;
    this.x = startX;
    this.y = FLOOR_Y;
    this.facing = slot === 'p1' ? 1 : -1;
    this.hp = def.maxHp;
    this.maxHp = def.maxHp;
    this.baseScale = def.targetHeightPx / MOVE_CELL_H;

    // Purple Majesty's move sheet sits higher in the 512px cell (127px bottom margin)
    if (def.id === 'purple_majesty') {
      this.yVisualOffset = 82;
    }

    this.shadow = scene.add.ellipse(this.x, FLOOR_Y + 4, def.colliderW * 1.15, 22, 0x090300, 0.45);
    this.sprite = scene.add
      .sprite(this.x, this.y + this.yVisualOffset, def.moveAnimKey, 0)
      .setOrigin(0.5, 1)
      .setScale(this.baseScale)
      .setFlipX(this.facing === -1);

    parentContainer.add([this.shadow, this.sprite]);
    this.sprite.play(`${def.id}_idle`);
  }

  public resetForRound(startX: number): void {
    this.x = startX;
    this.y = FLOOR_Y;
    this.vx = 0;
    this.vy = 0;
    this.facing = this.slot === 'p1' ? 1 : -1;
    this.hp = this.maxHp;
    this.meter = Math.max(this.meter, 30);
    this.state = 'idle';
    this.stateTimer = 0;
    this.stunTimer = 0;
    this.comboCount = 0;
    this.comboResetTimer = 0;
    this.blocking = false;
    this.grounded = true;
    this.currentSpecial = null;
    this.attackHasHit = false;
    this.attackCanCancel = false;
    this.queuedFollowup = null;
    this.multiHitStage = 0;
    this.armored = false;
    this.flashTimer = 0;
    this.sprite.setVisible(true);
    this.sprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
    this.sprite.setScale(this.baseScale);
    this.sprite.setAngle(0);
    this.sprite.setAlpha(1);
    this.sprite.play(`${this.def.id}_idle`, true);
    this.syncVisuals();
  }

  public isBusy(): boolean {
    return (
      this.state === 'punch' ||
      this.state === 'kick' ||
      this.state === 'special' ||
      this.state === 'hitstun' ||
      this.state === 'knockdown' ||
      this.state === 'dizzy' ||
      this.state === 'finished' ||
      this.state === 'victory'
    );
  }

  public update(
    dt: number,
    input: FighterInput,
    opponent: Fighter,
    canAct: boolean,
    onAttackActive: (ev: HitboxEvent) => void,
    onSpecialExecute: (spec: SpecialMoveDef) => void,
    onJumpSfx: () => void,
  ): void {
    // Passive slight meter trickle
    if (canAct && this.state !== 'knockdown' && this.state !== 'dizzy' && this.state !== 'finished') {
      this.meter = Math.min(100, this.meter + dt * 2.4);
    }

    if (this.comboResetTimer > 0) {
      this.comboResetTimer -= dt;
      if (this.comboResetTimer <= 0 && this.state !== 'hitstun') {
        this.comboCount = 0;
      }
    }

    if (this.flashTimer > 0) {
      this.flashTimer -= dt;
      if (this.flashTimer <= 0) {
        this.sprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
      }
    }

    // Face opponent automatically when idle/walking/crouching/blocking on ground
    if (
      this.grounded &&
      (this.state === 'idle' || this.state === 'walk' || this.state === 'crouch' || this.state === 'block')
    ) {
      if (Math.abs(opponent.x - this.x) > 8) {
        this.facing = opponent.x >= this.x ? 1 : -1;
      }
    }

    // Handle active states
    if (this.state === 'hitstun') {
      this.stunTimer -= dt;
      this.vx *= Math.pow(0.08, dt);
      if (this.stunTimer <= 0 && this.grounded) {
        this.state = 'idle';
        this.comboCount = 0;
        this.sprite.play(`${this.def.id}_idle`, true);
      }
    } else if (this.state === 'knockdown') {
      this.vx *= Math.pow(0.15, dt);
    } else if (this.state === 'dizzy') {
      this.vx = 0;
      this.sprite.setAngle(Math.sin(performance.now() * 0.012) * 7);
    } else if (this.state === 'finished' || this.state === 'victory') {
      this.vx = 0;
    } else if (this.state === 'punch' || this.state === 'kick') {
      this.stateTimer += dt;
      this.vx *= Math.pow(0.05, dt);

      const isPunch = this.state === 'punch';
      const activeTime = isPunch ? 0.08 : 0.12;
      const cancelTime = isPunch ? 0.13 : 0.18;
      const totalTime = isPunch ? 0.27 : 0.36;

      if (!this.attackHasHit && this.stateTimer >= activeTime) {
        this.attackHasHit = true;
        onAttackActive({
          attackerSlot: this.slot,
          damage: isPunch ? this.def.punchDamage : this.def.kickDamage,
          knockbackX: isPunch ? 165 : 270,
          knockbackY: isPunch ? 0 : -150,
          hitstunMs: isPunch ? 240 : 320,
          range: isPunch ? this.def.punchRange : this.def.kickRange,
          isHeavy: !isPunch,
          isSpecial: false,
          color: this.def.accentColor,
          label: isPunch ? 'JAB!' : 'KICK!',
        });
      }

      if (this.stateTimer >= cancelTime) {
        this.attackCanCancel = true;
      }

      // Queue followups during punch/kick for fluid combo execution
      if (canAct) {
        if (isPunch && input.kickJustPressed) {
          this.queuedFollowup = 'kick';
        } else if (input.special1JustPressed && this.meter >= this.def.specials[0].cost) {
          this.queuedFollowup = 0;
        } else if (input.special2JustPressed && this.meter >= this.def.specials[1].cost) {
          this.queuedFollowup = 1;
        } else if (input.special3JustPressed && this.meter >= this.def.specials[2].cost) {
          this.queuedFollowup = 2;
        }
      }

      if (this.attackCanCancel && this.queuedFollowup !== null) {
        const next = this.queuedFollowup;
        this.queuedFollowup = null;
        if (next === 'kick') {
          this.startKick();
          return;
        } else {
          this.startSpecial(next, onSpecialExecute);
          return;
        }
      }

      if (this.stateTimer >= totalTime) {
        this.state = this.grounded ? 'idle' : 'jump';
        this.sprite.play(`${this.def.id}_idle`, true);
      }
    } else if (this.state === 'special' && this.currentSpecial) {
      this.stateTimer += dt;
      this.updateSpecialMotion(dt, opponent, onAttackActive);
    } else if (canAct) {
      // Neutral / Movement / Block / Attack initiation
      const holdingBack =
        (this.facing === 1 && input.left) || (this.facing === -1 && input.right);
      const opponentAttacking =
        opponent.state === 'punch' || opponent.state === 'kick' || opponent.state === 'special';
      this.blockHeld = this.grounded && (input.block || (holdingBack && opponentAttacking));
      this.blocking = this.blockHeld;

      // Priority: Specials -> Attacks -> Block -> Crouch -> Jump -> Walk -> Idle
      if (input.special3JustPressed && this.meter >= this.def.specials[2].cost) {
        this.startSpecial(2, onSpecialExecute);
      } else if (input.special2JustPressed && this.meter >= this.def.specials[1].cost) {
        this.startSpecial(1, onSpecialExecute);
      } else if (input.special1JustPressed && this.meter >= this.def.specials[0].cost) {
        this.startSpecial(0, onSpecialExecute);
      } else if (input.punchJustPressed) {
        this.startPunch();
      } else if (input.kickJustPressed) {
        this.startKick();
      } else if (this.blockHeld) {
        this.state = 'block';
        this.vx = 0;
        this.sprite.play(`${this.def.id}_idle`, true);
      } else if (this.grounded && input.down) {
        this.state = 'crouch';
        this.vx = 0;
        this.sprite.play(`${this.def.id}_idle`, true);
      } else {
        let moveDir = 0;
        if (input.left) moveDir -= 1;
        if (input.right) moveDir += 1;

        this.vx = moveDir * this.def.walkSpeed;

        if (this.grounded && input.up) {
          this.vy = this.def.jumpVelocity;
          this.grounded = false;
          this.state = 'jump';
          onJumpSfx();
          this.sprite.play(`${this.def.id}_idle`, true);
        } else if (this.grounded) {
          if (moveDir !== 0) {
            this.state = 'walk';
            if (this.sprite.anims.currentAnim?.key !== `${this.def.id}_walk`) {
              this.sprite.play(`${this.def.id}_walk`, true);
            }
          } else {
            this.state = 'idle';
            if (this.sprite.anims.currentAnim?.key !== `${this.def.id}_idle`) {
              this.sprite.play(`${this.def.id}_idle`, true);
            }
          }
        } else {
          this.state = 'jump';
        }
      }
    } else {
      this.vx = 0;
      this.blocking = false;
    }

    // Physics integration
    if (!this.grounded) {
      this.vy += GRAVITY * dt;
    }
    this.x += this.vx * dt;
    this.y += this.vy * dt;

    if (this.y >= FLOOR_Y) {
      this.y = FLOOR_Y;
      this.vy = 0;
      if (!this.grounded) {
        this.grounded = true;
        if (this.state === 'jump') {
          this.state = 'idle';
          this.sprite.play(`${this.def.id}_idle`, true);
        }
      }
    }

    this.x = Phaser.Math.Clamp(this.x, ARENA_LEFT, ARENA_RIGHT);
    this.syncVisuals();
  }

  private startPunch(): void {
    this.blocking = false;
    this.state = 'punch';
    this.stateTimer = 0;
    this.attackHasHit = false;
    this.attackCanCancel = false;
    this.queuedFollowup = null;
    this.vx = this.facing * 95;
    this.sprite.play(`${this.def.id}_punch`, true);
  }

  private startKick(): void {
    this.blocking = false;
    this.state = 'kick';
    this.stateTimer = 0;
    this.attackHasHit = false;
    this.attackCanCancel = false;
    this.queuedFollowup = null;
    this.vx = this.facing * 135;
    this.sprite.play(`${this.def.id}_kick`, true);
  }

  private startSpecial(index: 0 | 1 | 2, onSpecialExecute: (spec: SpecialMoveDef) => void): void {
    const spec = this.def.specials[index];
    if (this.meter < spec.cost) return;

    this.meter -= spec.cost;
    this.blocking = false;
    this.state = 'special';
    this.currentSpecial = spec;
    this.stateTimer = 0;
    this.attackHasHit = false;
    this.attackCanCancel = false;
    this.queuedFollowup = null;
    this.multiHitStage = 0;
    this.armored = spec.kind === 'shield_bash' || spec.kind === 'lunge_strike';

    if (spec.kind === 'rising_uppercut' || spec.kind === 'telekinetic_slam') {
      this.vy = -520;
      this.grounded = false;
      this.vx = this.facing * 240;
    } else if (spec.kind === 'lunge_strike' || spec.kind === 'dash_slash' || spec.kind === 'shield_bash') {
      this.vx = this.facing * 560;
    } else if (spec.kind === 'spin_cyclone' || spec.kind === 'rapid_flurry') {
      this.vx = this.facing * 320;
    } else if (spec.kind === 'grab_toss') {
      this.vx = this.facing * 490;
    } else {
      this.vx = 0;
    }

    this.sprite.play(spec.kind === 'rising_uppercut' || spec.kind === 'spin_cyclone' ? `${this.def.id}_kick` : `${this.def.id}_punch`, true);
    onSpecialExecute(spec);
  }

  private updateSpecialMotion(
    dt: number,
    opponent: Fighter,
    onAttackActive: (ev: HitboxEvent) => void,
  ): void {
    const spec = this.currentSpecial!;
    const kind = spec.kind;

    if (kind === 'rapid_flurry' || kind === 'spin_cyclone') {
      // Multi-hit rush (3 bursts)
      this.vx = this.facing * 290;
      const hitThresholds = [0.09, 0.21, 0.34];
      if (this.multiHitStage < hitThresholds.length && this.stateTimer >= hitThresholds[this.multiHitStage]) {
        const finalHit = this.multiHitStage === hitThresholds.length - 1;
        this.multiHitStage++;
        onAttackActive({
          attackerSlot: this.slot,
          damage: Math.round(spec.damage / 3),
          knockbackX: finalHit ? spec.knockbackX : 95,
          knockbackY: finalHit ? spec.knockbackY : -80,
          hitstunMs: 280,
          range: this.def.kickRange + 30,
          isHeavy: finalHit,
          isSpecial: true,
          color: spec.color,
          label: finalHit ? spec.name.toUpperCase() + '!' : 'HIT!',
        });
      }
      if (this.stateTimer >= 0.48) {
        this.finishSpecial();
      }
    } else if (
      kind === 'lunge_strike' ||
      kind === 'dash_slash' ||
      kind === 'shield_bash' ||
      kind === 'overhead_cleave' ||
      kind === 'rising_uppercut' ||
      kind === 'telekinetic_slam' ||
      kind === 'grab_toss'
    ) {
      if (kind === 'overhead_cleave' || kind === 'telekinetic_slam') {
        this.vx *= Math.pow(0.2, dt);
      }
      const activeAt = kind === 'overhead_cleave' ? 0.16 : 0.1;
      if (!this.attackHasHit && this.stateTimer >= activeAt) {
        this.attackHasHit = true;
        const rangeBoost = kind === 'overhead_cleave' || kind === 'grab_toss' ? 50 : 42;
        onAttackActive({
          attackerSlot: this.slot,
          damage: spec.damage,
          knockbackX: spec.knockbackX,
          knockbackY: spec.knockbackY,
          hitstunMs: 420,
          range: this.def.kickRange + rangeBoost,
          isHeavy: true,
          isSpecial: true,
          color: spec.color,
          label: spec.name.toUpperCase() + '!',
        });
      }
      // Subtle spin flair for cyclone/uppercut
      if (kind === 'telekinetic_slam' && !this.grounded && this.stateTimer > 0.2) {
        this.vy += 1200 * dt;
      }
      if (this.stateTimer >= 0.45 && (this.grounded || this.stateTimer >= 0.72)) {
        this.finishSpecial();
      }
    } else {
      // Projectile / Geyser / Steam Burst (handled by BattleScene spawn at start)
      this.vx *= Math.pow(0.08, dt);
      if (kind === 'steam_burst' && !this.attackHasHit && this.stateTimer >= 0.09) {
        this.attackHasHit = true;
        onAttackActive({
          attackerSlot: this.slot,
          damage: spec.damage,
          knockbackX: spec.knockbackX,
          knockbackY: spec.knockbackY,
          hitstunMs: 380,
          range: 175,
          isHeavy: true,
          isSpecial: true,
          color: spec.color,
          label: 'STEAM BURST!',
        });
      }
      if (this.stateTimer >= 0.36) {
        this.finishSpecial();
      }
    }
    void opponent;
  }

  private finishSpecial(): void {
    this.armored = false;
    this.currentSpecial = null;
    this.state = this.grounded ? 'idle' : 'jump';
    this.sprite.play(`${this.def.id}_idle`, true);
  }

  public receiveHit(
    damage: number,
    knockbackX: number,
    knockbackY: number,
    hitstunMs: number,
    attackerDir: 1 | -1,
  ): { blocked: boolean; actualDamage: number } {
    if (this.state === 'finished' || this.state === 'knockdown') {
      return { blocked: false, actualDamage: 0 };
    }

    if (this.blocking) {
      const chip = Math.max(1, Math.round(damage * 0.2));
      this.hp = Math.max(0, this.hp - chip);
      this.meter = Math.min(100, this.meter + 5);
      this.vx = attackerDir * (knockbackX * 0.35);
      this.flashTimer = 0.08;
      this.sprite.setTint(0x9bf6ff).setTintMode(Phaser.TintModes.FILL);
      return { blocked: true, actualDamage: chip };
    }

    this.hp = Math.max(0, this.hp - damage);
    this.meter = Math.min(100, this.meter + 6);
    this.comboCount += 1;
    this.comboResetTimer = 1.25;

    if (!this.armored) {
      this.state = 'hitstun';
      this.stunTimer = hitstunMs / 1000;
      this.currentSpecial = null;
      this.vx = attackerDir * knockbackX;
      if (knockbackY < 0) {
        this.vy = knockbackY;
        this.grounded = false;
      }
    } else {
      // Armor absorbs stun, still takes reduced knockback
      this.vx = attackerDir * (knockbackX * 0.25);
    }

    this.flashTimer = 0.11;
    this.sprite.setTint(0xffffff).setTintMode(Phaser.TintModes.FILL);
    return { blocked: false, actualDamage: damage };
  }

  public enterDizzy(): void {
    this.state = 'dizzy';
    this.vx = 0;
    this.vy = 0;
    this.y = FLOOR_Y;
    this.grounded = true;
    this.blocking = false;
    this.currentSpecial = null;
    this.sprite.play(`${this.def.id}_idle`, true);
  }

  public enterKnockdown(): void {
    this.state = 'knockdown';
    this.blocking = false;
    this.currentSpecial = null;
    this.sprite.setAngle(this.facing === 1 ? -78 : 78);
  }

  public enterVictory(): void {
    this.state = 'victory';
    this.vx = 0;
    this.blocking = false;
    this.sprite.setAngle(0);
    this.sprite.play(`${this.def.id}_idle`, true);
  }

  public syncVisuals(): void {
    const crouchScaleY = this.state === 'crouch' ? 0.74 : 1.0;
    const crouchScaleX = this.state === 'crouch' ? 1.12 : 1.0;
    const blockTint = this.state === 'block' && this.flashTimer <= 0;

    if (blockTint) {
      this.sprite.setTint(0x90e0ef);
    } else if (this.flashTimer <= 0) {
      this.sprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
    }

    this.sprite.setPosition(this.x, this.y + this.yVisualOffset);
    this.sprite.setScale(this.baseScale * crouchScaleX, this.baseScale * crouchScaleY);
    this.sprite.setFlipX(this.facing === -1);

    const airFactor = Phaser.Math.Clamp(1 - (FLOOR_Y - this.y) / 360, 0.45, 1);
    this.shadow.setPosition(this.x, FLOOR_Y + 4);
    this.shadow.setScale(airFactor);
  }

  public toDebugState(): FighterDebugState {
    return {
      id: this.def.id,
      name: this.def.name,
      x: Math.round(this.x),
      y: Math.round(this.y),
      vx: Math.round(this.vx),
      vy: Math.round(this.vy),
      hp: this.hp,
      maxHp: this.maxHp,
      meter: Math.round(this.meter),
      facing: this.facing,
      state: this.state,
      comboCount: this.comboCount,
      blocking: this.blocking,
      grounded: this.grounded,
      roundsWon: this.roundsWon,
    };
  }
}
