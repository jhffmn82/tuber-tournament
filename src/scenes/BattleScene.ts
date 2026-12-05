import Phaser from 'phaser';
import { ensureFighterAnimations, queueFighterAnimTextures } from '../animLoader';
import { AudioCtrl } from '../audio';
import {
  ARENA_LEFT,
  ARENA_RIGHT,
  Fighter,
  FighterInput,
  FLOOR_Y,
  HitboxEvent,
  WORLD_H,
  WORLD_W,
} from '../fighter';
import { loadRecords, saveRecords, setTouchGamepad } from '../platform';
import { getFighterDef } from '../roster';
import type { FighterId, GameMode, SpecialMoveDef } from '../types';

interface BattleData {
  mode?: GameMode;
  p1Id?: FighterId;
  p2Id?: FighterId;
}

type MatchPhase =
  | 'intro'
  | 'fight'
  | 'round_end'
  | 'finisher_window'
  | 'finisher_anim'
  | 'match_over';

interface ActiveProjectile {
  sprite: Phaser.GameObjects.Container;
  owner: 'p1' | 'p2';
  x: number;
  y: number;
  vx: number;
  vy: number;
  damage: number;
  knockbackX: number;
  knockbackY: number;
  color: number;
  life: number;
  boomerang: boolean;
  hasReturned: boolean;
  hitIds: Set<'p1' | 'p2'>;
}

export class BattleScene extends Phaser.Scene {
  private mode: GameMode = '1p_ai';
  private p1Id: FighterId = 'russet_bruiser';
  private p2Id: FighterId = 'sweet_spud';

  private worldLayer!: Phaser.GameObjects.Container;
  private hudLayer!: Phaser.GameObjects.Container;
  private hudCam!: Phaser.Cameras.Scene2D.Camera;

  private p1!: Fighter;
  private p2!: Fighter;
  private projectiles: ActiveProjectile[] = [];

  private round = 1;
  private roundTimer = 99;
  private phase: MatchPhase = 'intro';
  private phaseTimer = 0;
  private hitstopTimer = 0;
  private isPaused = false;
  private score = 0;
  private finisherCount = 0;
  private bestCombo = 0;
  private winnerSlot: 'p1' | 'p2' | null = null;

  // Input keys
  private keys!: Record<string, Phaser.Input.Keyboard.Key>;
  private p1Prev = { punch: false, kick: false, s1: false, s2: false, s3: false };
  private p2Prev = { punch: false, kick: false, s1: false, s2: false, s3: false };
  private aiThinkTimer = 0;
  private aiPlan: 'approach' | 'retreat' | 'block' | 'attack' | 'jump' = 'approach';

  // HUD elements (screen-space)
  private p1HpFill!: Phaser.GameObjects.Rectangle;
  private p2HpFill!: Phaser.GameObjects.Rectangle;
  private p1HpLag!: Phaser.GameObjects.Rectangle;
  private p2HpLag!: Phaser.GameObjects.Rectangle;
  private p1LagRatio = 1;
  private p2LagRatio = 1;
  private p1MeterFill!: Phaser.GameObjects.Rectangle;
  private p2MeterFill!: Phaser.GameObjects.Rectangle;
  private p1RoundDots: Phaser.GameObjects.Arc[] = [];
  private p2RoundDots: Phaser.GameObjects.Arc[] = [];
  private timerText!: Phaser.GameObjects.Text;
  private roundBanner!: Phaser.GameObjects.Text;
  private subBanner!: Phaser.GameObjects.Text;
  private p1ComboText!: Phaser.GameObjects.Text;
  private p2ComboText!: Phaser.GameObjects.Text;
  private p1SpecialBtns: Phaser.GameObjects.Text[] = [];
  private finisherPromptContainer!: Phaser.GameObjects.Container;
  private postMatchContainer: Phaser.GameObjects.Container | null = null;
  private controlsHelpOverlay: Phaser.GameObjects.Container | null = null;
  private finisherSpotlight: Phaser.GameObjects.Rectangle | null = null;
  private finisherDishSprite: Phaser.GameObjects.Sprite | null = null;

  private resizeHandler?: () => void;

  // Layout metrics
  private hpBarW = 360;
  private meterBarW = 280;

  constructor() {
    super({ key: 'BattleScene' });
  }

  public init(data?: BattleData): void {
    this.mode = data?.mode ?? '1p_ai';
    this.p1Id = data?.p1Id ?? 'russet_bruiser';
    this.p2Id = data?.p2Id ?? 'sweet_spud';
    this.round = 1;
    this.roundTimer = 99;
    this.phase = 'intro';
    this.phaseTimer = 1.6;
    this.hitstopTimer = 0;
    this.isPaused = false;
    this.score = 0;
    this.winnerSlot = null;
    this.projectiles = [];
    this.p1RoundDots = [];
    this.p2RoundDots = [];
    this.p1SpecialBtns = [];
    this.postMatchContainer = null;
    this.controlsHelpOverlay = null;
    this.finisherSpotlight = null;
    this.finisherDishSprite = null;
  }

  public preload(): void {
    queueFighterAnimTextures(this, this.p1Id);
    queueFighterAnimTextures(this, this.p2Id);
  }

  public create(): void {
    ensureFighterAnimations(this, this.p1Id);
    ensureFighterAnimations(this, this.p2Id);
    this.worldLayer = this.add.container(0, 0);
    this.hudLayer = this.add.container(0, 0).setDepth(50);

    // Arena Background inside worldLayer
    const bg = this.add.image(WORLD_W * 0.5, WORLD_H * 0.5, 'kitchen_pot_arena');
    const bgScale = Math.max(WORLD_W / bg.width, WORLD_H / bg.height) * 1.15;
    bg.setScale(bgScale);
    this.worldLayer.add(bg);

    // Subtle dark pot-rim vignette & floor shadow strip
    const floorBand = this.add.rectangle(WORLD_W * 0.5, FLOOR_Y + 60, WORLD_W * 1.4, 140, 0x1e0e06, 0.25);
    this.worldLayer.add(floorBand);

    // Ambient kitchen steam & boiling broth sparks inside worldLayer
    const steam = this.add.particles(0, 0, 'steam_puff', {
      x: { min: 130, max: WORLD_W - 130 },
      y: FLOOR_Y - 110,
      speedY: { min: -55, max: -22 },
      speedX: { min: -14, max: 14 },
      scale: { start: 0.35, end: 1.25 },
      alpha: { start: 0.22, end: 0 },
      lifespan: 3200,
      frequency: 260,
    });
    const bubbles = this.add.particles(0, 0, 'grease_drop', {
      x: { min: 160, max: WORLD_W - 160 },
      y: FLOOR_Y - 65,
      speedY: { min: -85, max: -35 },
      scale: { start: 0.3, end: 0.08 },
      alpha: { start: 0.75, end: 0 },
      lifespan: 1200,
      frequency: 380,
    });
    this.worldLayer.add([steam, bubbles]);

    // Fighters
    this.p1 = new Fighter(this, this.worldLayer, 'p1', getFighterDef(this.p1Id), 380);
    this.p2 = new Fighter(this, this.worldLayer, 'p2', getFighterDef(this.p2Id), 900);

    // Dual-camera setup: cameras.main frames the 1280x720 arena responsively, hudCam renders crisp screen-space HUD on top
    this.hudCam = this.cameras.add(0, 0, this.scale.width, this.scale.height);
    this.hudCam.ignore(this.worldLayer);
    this.cameras.main.ignore(this.hudLayer);

    // Build HUD
    this.buildHUD();

    // Register Keyboard Controls
    const kb = this.input.keyboard!;
    this.keys = {
      A: kb.addKey(Phaser.Input.Keyboard.KeyCodes.A),
      D: kb.addKey(Phaser.Input.Keyboard.KeyCodes.D),
      W: kb.addKey(Phaser.Input.Keyboard.KeyCodes.W),
      S: kb.addKey(Phaser.Input.Keyboard.KeyCodes.S),
      J: kb.addKey(Phaser.Input.Keyboard.KeyCodes.J),
      K: kb.addKey(Phaser.Input.Keyboard.KeyCodes.K),
      L: kb.addKey(Phaser.Input.Keyboard.KeyCodes.L),
      U: kb.addKey(Phaser.Input.Keyboard.KeyCodes.U),
      I: kb.addKey(Phaser.Input.Keyboard.KeyCodes.I),
      O: kb.addKey(Phaser.Input.Keyboard.KeyCodes.O),
      SPACE: kb.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE),

      LEFT: kb.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT),
      RIGHT: kb.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT),
      UP: kb.addKey(Phaser.Input.Keyboard.KeyCodes.UP),
      DOWN: kb.addKey(Phaser.Input.Keyboard.KeyCodes.DOWN),
      M: kb.addKey(Phaser.Input.Keyboard.KeyCodes.M),
      COMMA: kb.addKey(Phaser.Input.Keyboard.KeyCodes.COMMA),
      PERIOD: kb.addKey(Phaser.Input.Keyboard.KeyCodes.PERIOD),
      N: kb.addKey(Phaser.Input.Keyboard.KeyCodes.N),
      SLASH: kb.addKey(Phaser.Input.Keyboard.KeyCodes.FORWARD_SLASH),
      ENTER: kb.addKey(Phaser.Input.Keyboard.KeyCodes.ENTER),
    };

    // Touch gamepad for mobile play
    setTouchGamepad({
      dpad: 'wasd',
      a: { label: 'Punch', key: 'J' },
      b: { label: 'Kick', key: 'K' },
      x: { label: 'Block', key: 'L' },
      y: { label: 'Spec', key: 'U' },
    });

    // Load lifetime records for updating on match end
    loadRecords().then((rec) => {
      this.finisherCount = rec.finishersLanded;
      this.bestCombo = rec.bestCombo;
    });

    // Responsive resize handling
    this.applyLayout();
    this.resizeHandler = () => this.applyLayout();
    this.scale.on('resize', this.resizeHandler);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
      setTouchGamepad(null);
    });

    // Kick off Round 1 announcement
    this.startRoundIntro();
    this.syncDebugHandle();
  }

  private buildHUD(): void {
    const w = this.scale.width;
    const margin = Math.max(14, Math.round(w * 0.018));
    this.hpBarW = Math.max(150, Math.min(400, Math.floor((w - margin * 2 - 86 - 36) * 0.5)));
    this.meterBarW = Math.max(130, Math.min(290, Math.floor(w * 0.25)));

    const p1Def = this.p1.def;
    const p2Def = this.p2.def;

    // Top-left & Top-right Health Plates
    const plateBg1 = this.add.rectangle(0, 0, this.hpBarW + 12, 34, 0x1a0902, 0.9).setStrokeStyle(3, 0xf4a261).setOrigin(0, 0);
    const plateBg2 = this.add.rectangle(0, 0, this.hpBarW + 12, 34, 0x1a0902, 0.9).setStrokeStyle(3, 0xf4a261).setOrigin(0, 0);

    this.p1HpLag = this.add.rectangle(0, 0, this.hpBarW, 22, 0xffffff, 0.85).setOrigin(1, 0);
    this.p1HpFill = this.add.rectangle(0, 0, this.hpBarW, 22, 0xffbe0b).setOrigin(1, 0);

    this.p2HpLag = this.add.rectangle(0, 0, this.hpBarW, 22, 0xffffff, 0.85).setOrigin(0, 0);
    this.p2HpFill = this.add.rectangle(0, 0, this.hpBarW, 22, 0xffbe0b).setOrigin(0, 0);

    const p1Name = this.add.text(0, 0, p1Def.name.toUpperCase(), {
      fontFamily: 'Bangers, Impact, sans-serif',
      fontSize: '24px',
      color: '#fff8e7',
      stroke: '#1a0902',
      strokeThickness: 5,
    });
    const p2Name = this.add
      .text(0, 0, `${p2Def.name.toUpperCase()}${this.mode === '1p_ai' ? ' (CPU)' : ''}`, {
        fontFamily: 'Bangers, Impact, sans-serif',
        fontSize: '24px',
        color: '#fff8e7',
        stroke: '#1a0902',
        strokeThickness: 5,
      })
      .setOrigin(1, 0);

    // Round Win Dots (Best of 3 -> 2 dots per side)
    for (let i = 0; i < 2; i++) {
      this.p1RoundDots.push(this.add.circle(0, 0, 9, 0x3b2010).setStrokeStyle(2, 0xffbe0b));
      this.p2RoundDots.push(this.add.circle(0, 0, 9, 0x3b2010).setStrokeStyle(2, 0xffbe0b));
    }

    // Center Round Timer
    const timerBox = this.add.rectangle(0, 0, 82, 62, 0x261107, 0.95).setStrokeStyle(3, 0xffbe0b);
    this.timerText = this.add
      .text(0, 0, '99', {
        fontFamily: 'Bangers, Impact, sans-serif',
        fontSize: '42px',
        color: '#ffbe0b',
        stroke: '#1a0902',
        strokeThickness: 5,
      })
      .setOrigin(0.5);

    // Special Meters (Bottom-left & Bottom-right, leaving corners clear for mobile touch controls or safely compact)
    const meterBg1 = this.add.rectangle(0, 0, this.meterBarW + 8, 20, 0x1a0902, 0.88).setStrokeStyle(2, 0x9bf6ff).setOrigin(0, 0.5);
    this.p1MeterFill = this.add.rectangle(0, 0, this.meterBarW, 12, 0x00bbf9).setOrigin(0, 0.5);

    const meterBg2 = this.add.rectangle(0, 0, this.meterBarW + 8, 20, 0x1a0902, 0.88).setStrokeStyle(2, 0x9bf6ff).setOrigin(0, 0.5);
    this.p2MeterFill = this.add.rectangle(0, 0, this.meterBarW, 12, 0x00bbf9).setOrigin(1, 0.5);

    // Clickable / labeled P1 Special quick-chips (also shows U / I / O bindings!)
    const keys = ['U', 'I', 'O'];
    for (let i = 0; i < 3; i++) {
      const spec = p1Def.specials[i];
      const chip = this.add
        .text(0, 0, `[${keys[i]}] ${spec.name} (${spec.cost})`, {
          fontFamily: 'VarelaRound, sans-serif',
          fontSize: '12px',
          color: '#ffe8c2',
          backgroundColor: '#2c1408',
          padding: { x: 8, y: 4 },
        })
        .setInteractive({ useHandCursor: true });

      chip.on('pointerdown', () => {
        if (this.phase === 'fight' && !this.isPaused) {
          this.triggerSpecialFromUi(i as 0 | 1 | 2);
        } else if (this.phase === 'finisher_window' && this.winnerSlot === 'p1') {
          this.triggerFinisher();
        }
      });
      this.p1SpecialBtns.push(chip);
    }

    // Top-right Menu & Controls compact buttons
    const controlsBtn = this.add
      .text(0, 0, 'CONTROLS', {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '13px',
        color: '#ffe8c2',
        backgroundColor: '#3a1a0a',
        padding: { x: 10, y: 5 },
      })
      .setOrigin(0.5, 0)
      .setInteractive({ useHandCursor: true });
    controlsBtn.on('pointerdown', () => this.toggleControlsOverlay());

    const menuBtn = this.add
      .text(0, 0, 'MENU', {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '13px',
        color: '#ffe8c2',
        backgroundColor: '#5c260e',
        padding: { x: 10, y: 5 },
      })
      .setOrigin(0.5, 0)
      .setInteractive({ useHandCursor: true });
    menuBtn.on('pointerdown', () => {
      AudioCtrl.play(this, 'sfx_ui_select', 0.5);
      this.scene.start('TitleScene');
    });

    // Combo counters
    this.p1ComboText = this.add
      .text(0, 0, '', {
        fontFamily: 'Bangers, Impact, sans-serif',
        fontSize: '36px',
        color: '#ffbe0b',
        stroke: '#2b0900',
        strokeThickness: 7,
      })
      .setVisible(false);

    this.p2ComboText = this.add
      .text(0, 0, '', {
        fontFamily: 'Bangers, Impact, sans-serif',
        fontSize: '36px',
        color: '#4ea8de',
        stroke: '#001833',
        strokeThickness: 7,
      })
      .setOrigin(1, 0)
      .setVisible(false);

    // Center Round / Action Banner
    this.roundBanner = this.add
      .text(0, 0, '', {
        fontFamily: 'Bangers, Impact, sans-serif',
        fontSize: '76px',
        color: '#ffbe0b',
        stroke: '#2b0900',
        strokeThickness: 12,
        align: 'center',
      })
      .setOrigin(0.5)
      .setVisible(false);

    this.subBanner = this.add
      .text(0, 0, '', {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '20px',
        color: '#fff8e7',
        backgroundColor: '#2b1205',
        padding: { x: 16, y: 6 },
      })
      .setOrigin(0.5)
      .setVisible(false);

    // Finisher Prompt Container
    this.finisherPromptContainer = this.add.container(0, 0).setVisible(false);
    const finBtnBg = this.add
      .rectangle(0, 0, 390, 68, 0xe63946, 0.96)
      .setStrokeStyle(4, 0xffbe0b)
      .setInteractive({ useHandCursor: true });
    const finBtnTxt = this.add
      .text(0, 0, 'FINISH THE DISH! (PRESS SPECIAL / CLICK)', {
        fontFamily: 'Bangers, Impact, sans-serif',
        fontSize: '24px',
        color: '#fff8e7',
        stroke: '#2b0900',
        strokeThickness: 5,
      })
      .setOrigin(0.5);
    finBtnBg.on('pointerdown', () => {
      if (this.phase === 'finisher_window') {
        this.triggerFinisher();
      }
    });
    this.finisherPromptContainer.add([finBtnBg, finBtnTxt]);

    // Store layout references by tag names on hudLayer
    plateBg1.setName('plateBg1');
    plateBg2.setName('plateBg2');
    p1Name.setName('p1Name');
    p2Name.setName('p2Name');
    timerBox.setName('timerBox');
    meterBg1.setName('meterBg1');
    meterBg2.setName('meterBg2');
    controlsBtn.setName('controlsBtn');
    menuBtn.setName('menuBtn');

    this.hudLayer.add([
      plateBg1,
      plateBg2,
      this.p1HpLag,
      this.p1HpFill,
      this.p2HpLag,
      this.p2HpFill,
      p1Name,
      p2Name,
      ...this.p1RoundDots,
      ...this.p2RoundDots,
      timerBox,
      this.timerText,
      meterBg1,
      this.p1MeterFill,
      meterBg2,
      this.p2MeterFill,
      ...this.p1SpecialBtns,
      controlsBtn,
      menuBtn,
      this.p1ComboText,
      this.p2ComboText,
      this.roundBanner,
      this.subBanner,
      this.finisherPromptContainer,
    ]);
  }

  private applyLayout(): void {
    const w = this.scale.width;
    const h = this.scale.height;

    // Frame the 1280x720 arena inside cameras.main so both walls always stay visible on any aspect ratio
    if (this.cameras.main) {
      this.cameras.main.setSize(w, h);
      const zoom = Math.min(w / WORLD_W, h / WORLD_H);
      const fitZoom = Math.max(zoom, Math.min(w / WORLD_W, (h / WORLD_H) * 1.15));
      this.cameras.main.setZoom(fitZoom);
      this.cameras.main.centerOn(WORLD_W * 0.5, WORLD_H * 0.5);
    }
    if (this.hudCam) {
      this.hudCam.setSize(w, h);
    }

    const margin = Math.max(14, Math.round(w * 0.018));
    const timerW = 86;
    this.hpBarW = Math.max(150, Math.min(400, Math.floor((w - margin * 2 - timerW - 36) * 0.5)));
    this.meterBarW = Math.max(130, Math.min(290, Math.floor(w * 0.25)));

    const topY = 18;
    const barY = topY + 6;
    const cx = w * 0.5;

    const plateBg1 = this.hudLayer.getByName('plateBg1') as Phaser.GameObjects.Rectangle;
    const plateBg2 = this.hudLayer.getByName('plateBg2') as Phaser.GameObjects.Rectangle;
    const p1Name = this.hudLayer.getByName('p1Name') as Phaser.GameObjects.Text;
    const p2Name = this.hudLayer.getByName('p2Name') as Phaser.GameObjects.Text;
    const timerBox = this.hudLayer.getByName('timerBox') as Phaser.GameObjects.Rectangle;
    const meterBg1 = this.hudLayer.getByName('meterBg1') as Phaser.GameObjects.Rectangle;
    const meterBg2 = this.hudLayer.getByName('meterBg2') as Phaser.GameObjects.Rectangle;
    const controlsBtn = this.hudLayer.getByName('controlsBtn') as Phaser.GameObjects.Text;
    const menuBtn = this.hudLayer.getByName('menuBtn') as Phaser.GameObjects.Text;

    plateBg1.setPosition(margin, topY);
    plateBg2.setPosition(w - margin - (this.hpBarW + 12), topY);

    // P1 bar drains toward center-right
    const p1RightEdge = margin + 6 + this.hpBarW;
    this.p1HpLag.setPosition(p1RightEdge, barY);
    this.p1HpFill.setPosition(p1RightEdge, barY);

    // P2 bar drains toward center-left
    const p2LeftEdge = w - margin - 6 - this.hpBarW;
    this.p2HpLag.setPosition(p2LeftEdge, barY);
    this.p2HpFill.setPosition(p2LeftEdge, barY);

    p1Name.setPosition(margin + 2, topY + 38);
    p2Name.setPosition(w - margin - 2, topY + 38);

    // Round dots right under names
    for (let i = 0; i < 2; i++) {
      this.p1RoundDots[i].setPosition(margin + 12 + i * 24, topY + 76);
      this.p2RoundDots[i].setPosition(w - margin - 12 - i * 24, topY + 76);
    }

    timerBox.setPosition(cx, topY + 26);
    this.timerText.setPosition(cx, topY + 28);

    controlsBtn.setPosition(cx - 42, topY + 66);
    menuBtn.setPosition(cx + 42, topY + 66);

    const meterY = h - 26;
    meterBg1.setPosition(margin, meterY);
    this.p1MeterFill.setPosition(margin + 4, meterY);

    meterBg2.setPosition(w - margin - (this.meterBarW + 8), meterY);
    this.p2MeterFill.setPosition(w - margin - 4, meterY);

    // Special chips row above P1 meter (hide or compact on super small screens)
    let chipX = margin;
    const chipY = h - 58;
    for (let i = 0; i < this.p1SpecialBtns.length; i++) {
      const chip = this.p1SpecialBtns[i];
      chip.setPosition(chipX, chipY);
      chipX += chip.width + 6;
    }

    this.p1ComboText.setPosition(margin + 12, 130);
    this.p2ComboText.setPosition(w - margin - 12, 130);

    this.roundBanner.setPosition(cx, h * 0.36);
    this.subBanner.setPosition(cx, h * 0.48);
    this.finisherPromptContainer.setPosition(cx, h * 0.28);
  }

  private startRoundIntro(): void {
    this.phase = 'intro';
    this.phaseTimer = 1.65;
    this.roundTimer = 99;
    this.projectiles.forEach((p) => p.sprite.destroy());
    this.projectiles = [];

    this.p1.resetForRound(380);
    this.p2.resetForRound(900);
    this.p1LagRatio = 1;
    this.p2LagRatio = 1;

    const roundTitle =
      this.round === 1 ? 'ROUND 1' : this.round === 2 ? 'ROUND 2' : 'FINAL ROUND!';
    this.roundBanner.setText(roundTitle).setVisible(true).setScale(0.6);
    this.subBanner.setText('GET READY TO BOIL!').setVisible(true);

    this.tweens.add({
      targets: this.roundBanner,
      scaleX: 1,
      scaleY: 1,
      duration: 260,
      ease: 'Back.easeOut',
    });

    AudioCtrl.play(this, 'sfx_round_start', 0.65);
    const voKey = this.round === 1 ? 'vo_round1' : this.round === 2 ? 'vo_round2' : 'vo_final';
    AudioCtrl.play(this, voKey, 0.85);
  }

  public update(_time: number, deltaMs: number): void {
    const dt = Math.min(deltaMs / 1000, 0.05);
    if (!this.isPaused) {
      this.stepSimulation(dt);
    }
    this.updateHUD();
    this.syncDebugHandle();
  }

  private stepSimulation(dt: number): void {
    if (this.hitstopTimer > 0) {
      this.hitstopTimer -= dt;
      return;
    }

    // Update active projectiles
    this.updateProjectiles(dt);

    if (this.phase === 'intro') {
      this.phaseTimer -= dt;
      if (this.phaseTimer <= 0.45 && this.roundBanner.text !== 'BOIL!') {
        this.roundBanner.setText('BOIL!').setScale(1.25);
        this.subBanner.setVisible(false);
      }
      if (this.phaseTimer <= 0) {
        this.phase = 'fight';
        this.roundBanner.setVisible(false);
        this.subBanner.setVisible(false);
      }
      this.p1.update(dt, this.emptyInput(), this.p2, false, () => {}, () => {}, () => {});
      this.p2.update(dt, this.emptyInput(), this.p1, false, () => {}, () => {}, () => {});
      return;
    }

    if (this.phase === 'fight') {
      this.roundTimer = Math.max(0, this.roundTimer - dt);

      const p1Input = this.readP1Input();
      const p2Input = this.mode === '2p_local' ? this.readP2Input() : this.computeAiInput(dt);

      this.p1.update(
        dt,
        p1Input,
        this.p2,
        true,
        (ev) => this.resolveHitbox(ev),
        (spec) => this.executeSpecialVfx(this.p1, this.p2, spec),
        () => AudioCtrl.play(this, 'sfx_jump', 0.45),
      );

      this.p2.update(
        dt,
        p2Input,
        this.p1,
        true,
        (ev) => this.resolveHitbox(ev),
        (spec) => this.executeSpecialVfx(this.p2, this.p1, spec),
        () => AudioCtrl.play(this, 'sfx_jump', 0.45),
      );

      // Push fighters apart gently so they don't overlap on the same X
      this.resolveBodyPush();

      // Check KO or Timeout
      if (this.p1.hp <= 0 || this.p2.hp <= 0 || this.roundTimer <= 0) {
        this.handleRoundFinish();
      }
      return;
    }

    if (this.phase === 'finisher_window') {
      this.phaseTimer -= dt;
      this.p1.update(dt, this.emptyInput(), this.p2, false, () => {}, () => {}, () => {});
      this.p2.update(dt, this.emptyInput(), this.p1, false, () => {}, () => {}, () => {});

      const winner = this.winnerSlot === 'p1' ? this.p1 : this.p2;
      if (this.winnerSlot === 'p1') {
        const inp = this.readP1Input();
        if (
          inp.special1JustPressed ||
          inp.special2JustPressed ||
          inp.special3JustPressed ||
          Phaser.Input.Keyboard.JustDown(this.keys.SPACE)
        ) {
          this.triggerFinisher();
          return;
        }
      } else if (this.mode === '2p_local') {
        const inp = this.readP2Input();
        if (inp.special1JustPressed || inp.special2JustPressed || inp.special3JustPressed) {
          this.triggerFinisher();
          return;
        }
      } else if (this.phaseTimer < 3.1) {
        // AI auto-triggers finisher sometimes for spectacle!
        this.triggerFinisher();
        return;
      }

      if (this.phaseTimer <= 0) {
        this.finisherPromptContainer.setVisible(false);
        this.finisherSpotlight?.destroy();
        this.finisherSpotlight = null;
        const loser = winner === this.p1 ? this.p2 : this.p1;
        loser.enterKnockdown();
        winner.enterVictory();
        AudioCtrl.play(this, 'sfx_ko', 0.75);
        AudioCtrl.play(this, 'vo_ko', 0.85);
        this.roundBanner.setText('COOKED!').setVisible(true);
        this.phase = 'round_end';
        this.phaseTimer = 2.0;
      }
      return;
    }

    if (this.phase === 'finisher_anim') {
      this.phaseTimer -= dt;
      if (this.phaseTimer <= 0) {
        this.showMatchOverPanel(true);
      }
      return;
    }

    if (this.phase === 'round_end') {
      this.phaseTimer -= dt;
      this.p1.update(dt, this.emptyInput(), this.p2, false, () => {}, () => {}, () => {});
      this.p2.update(dt, this.emptyInput(), this.p1, false, () => {}, () => {}, () => {});
      if (this.phaseTimer <= 0) {
        if (this.p1.roundsWon >= 2 || this.p2.roundsWon >= 2) {
          this.showMatchOverPanel(false);
        } else {
          this.round += 1;
          this.startRoundIntro();
        }
      }
    }
  }

  private resolveBodyPush(): void {
    const minSep = (this.p1.def.colliderW + this.p2.def.colliderW) * 0.42;
    const dx = this.p2.x - this.p1.x;
    const dy = Math.abs(this.p2.y - this.p1.y);
    if (dy < 110 && Math.abs(dx) < minSep) {
      const push = (minSep - Math.abs(dx)) * 0.5;
      const sign = dx >= 0 ? 1 : -1;
      this.p1.x = Phaser.Math.Clamp(this.p1.x - sign * push, ARENA_LEFT, ARENA_RIGHT);
      this.p2.x = Phaser.Math.Clamp(this.p2.x + sign * push, ARENA_LEFT, ARENA_RIGHT);
    }
  }

  private resolveHitbox(ev: HitboxEvent): void {
    const attacker = ev.attackerSlot === 'p1' ? this.p1 : this.p2;
    const defender = ev.attackerSlot === 'p1' ? this.p2 : this.p1;

    const dx = defender.x - attacker.x;
    const inFront = attacker.facing === 1 ? dx >= -25 : dx <= 25;
    const dist = Math.abs(dx);
    const vertDist = Math.abs(defender.y - attacker.y);

    if (!inFront || dist > ev.range + defender.def.colliderW * 0.45 || vertDist > 125) {
      return;
    }

    const res = defender.receiveHit(
      ev.damage,
      ev.knockbackX,
      ev.knockbackY,
      ev.hitstunMs,
      attacker.facing,
    );

    if (res.blocked) {
      AudioCtrl.play(this, 'sfx_block', 0.65);
      this.spawnSparks((attacker.x + defender.x) * 0.5, defender.y - 95, 0x9bf6ff, 10);
      this.spawnFloatingLabel(defender.x, defender.y - 165, 'BLOCKED!', '#9bf6ff');
      this.hitstopTimer = 0.03;
    } else {
      attacker.meter = Math.min(100, attacker.meter + (ev.isHeavy ? 11 : 8));
      if (attacker === this.p1) {
        this.score += res.actualDamage * 15 * Math.max(1, defender.comboCount);
      }
      if (defender.comboCount > this.bestCombo) {
        this.bestCombo = defender.comboCount;
      }

      AudioCtrl.play(this, ev.isSpecial ? 'sfx_heavy' : ev.isHeavy ? 'sfx_kick' : 'sfx_punch', 0.72);
      this.spawnSparks((attacker.x + defender.x) * 0.5, defender.y - 95, ev.color, ev.isHeavy ? 18 : 11);
      this.spawnGreaseSplash(defender.x, defender.y - 90, ev.isHeavy ? 10 : 5);
      this.spawnFloatingLabel(
        defender.x,
        defender.y - 175,
        `${ev.label} -${res.actualDamage}`,
        ev.isSpecial ? '#ffbe0b' : '#ffffff',
      );
      this.cameras.main.shake(ev.isHeavy ? 140 : 75, ev.isHeavy ? 0.009 : 0.004);
      this.hitstopTimer = ev.isSpecial ? 0.085 : ev.isHeavy ? 0.055 : 0.035;
    }
  }

  private executeSpecialVfx(attacker: Fighter, defender: Fighter, spec: SpecialMoveDef): void {
    AudioCtrl.play(this, 'sfx_special', 0.72);
    this.spawnFloatingLabel(attacker.x, attacker.y - 205, spec.name.toUpperCase() + '!', attacker.def.accentHex);

    if (spec.kind === 'smoke_ambush') {
      this.spawnSteamBurst(attacker.x, attacker.y - 80, 14);
      const behindX = Phaser.Math.Clamp(defender.x + (defender.facing === 1 ? -95 : 95), ARENA_LEFT, ARENA_RIGHT);
      attacker.x = behindX;
      attacker.facing = defender.x >= attacker.x ? 1 : -1;
      this.spawnSteamBurst(attacker.x, attacker.y - 80, 14);
    } else if (spec.kind === 'projectile_wave' || spec.kind === 'boomerang') {
      this.spawnProjectile(
        attacker,
        attacker.x + attacker.facing * 55,
        attacker.y - 90,
        attacker.facing * 520,
        0,
        spec.damage,
        spec.knockbackX,
        spec.knockbackY,
        spec.color,
        spec.kind === 'boomerang',
      );
    } else if (spec.kind === 'multi_projectiles') {
      for (let i = -1; i <= 1; i++) {
        this.spawnProjectile(
          attacker,
          attacker.x + attacker.facing * 55,
          attacker.y - 95 + i * 26,
          attacker.facing * (540 + i * 35),
          i * 55,
          Math.round(spec.damage / 2.5),
          190,
          -140,
          spec.color,
          false,
        );
      }
    } else if (spec.kind === 'ground_wave' || spec.kind === 'triple_pillars' || spec.kind === 'geyser_trap') {
      const targets =
        spec.kind === 'geyser_trap'
          ? [defender.x]
          : spec.kind === 'triple_pillars'
          ? [attacker.x + attacker.facing * 150, attacker.x + attacker.facing * 290, attacker.x + attacker.facing * 430]
          : [attacker.x + attacker.facing * 170, attacker.x + attacker.facing * 320];

      targets.forEach((px, idx) => {
        const clampedX = Phaser.Math.Clamp(px, ARENA_LEFT, ARENA_RIGHT);
        this.time.delayedCall(idx * 120, () => {
          if (this.phase !== 'fight') return;
          const pillar = this.add
            .rectangle(clampedX, FLOOR_Y, 74, 210, spec.color, 0.78)
            .setOrigin(0.5, 1)
            .setStrokeStyle(3, 0xffffff);
          this.worldLayer.add(pillar);
          this.spawnGreaseSplash(clampedX, FLOOR_Y - 40, 10);
          this.tweens.add({
            targets: pillar,
            scaleY: 1.15,
            alpha: 0,
            duration: 360,
            onComplete: () => pillar.destroy(),
          });

          if (Math.abs(defender.x - clampedX) < 66 && Math.abs(defender.y - FLOOR_Y) < 170) {
            const res = defender.receiveHit(
              Math.round(spec.damage / targets.length) + 4,
              spec.knockbackX * 0.7,
              spec.knockbackY,
              360,
              attacker.facing,
            );
            AudioCtrl.play(this, res.blocked ? 'sfx_block' : 'sfx_heavy', 0.65);
            this.cameras.main.shake(120, 0.008);
          }
        });
      });
    } else if (spec.kind === 'steam_burst') {
      this.spawnSteamBurst(attacker.x, attacker.y - 80, 22);
      const ring = this.add.circle(attacker.x, attacker.y - 80, 30, spec.color, 0.45).setStrokeStyle(5, 0xffffff);
      this.worldLayer.add(ring);
      this.tweens.add({
        targets: ring,
        scale: 4.5,
        alpha: 0,
        duration: 340,
        onComplete: () => ring.destroy(),
      });
    }
  }

  private spawnProjectile(
    owner: Fighter,
    x: number,
    y: number,
    vx: number,
    vy: number,
    damage: number,
    knockbackX: number,
    knockbackY: number,
    color: number,
    boomerang: boolean,
  ): void {
    const container = this.add.container(x, y);
    const outer = this.add.circle(0, 0, 22, color, 0.92).setStrokeStyle(4, 0xfff8e7);
    const core = this.add.star(0, 0, 5, 8, 18, 0xffbe0b, 1);
    container.add([outer, core]);
    this.worldLayer.add(container);

    this.projectiles.push({
      sprite: container,
      owner: owner.slot,
      x,
      y,
      vx,
      vy,
      damage,
      knockbackX,
      knockbackY,
      color,
      life: boomerang ? 1.55 : 1.35,
      boomerang,
      hasReturned: false,
      hitIds: new Set(),
    });
  }

  private updateProjectiles(dt: number): void {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.life -= dt;
      if (p.boomerang && !p.hasReturned && p.life < 0.85) {
        p.hasReturned = true;
        p.vx = -p.vx;
        p.hitIds.clear();
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.sprite.setPosition(p.x, p.y);
      p.sprite.angle += 540 * dt;

      const target = p.owner === 'p1' ? this.p2 : this.p1;
      if (
        !p.hitIds.has(target.slot) &&
        Math.abs(target.x - p.x) < target.def.colliderW * 0.55 &&
        Math.abs(target.y - 85 - p.y) < 88
      ) {
        p.hitIds.add(target.slot);
        const dir: 1 | -1 = p.vx >= 0 ? 1 : -1;
        const res = target.receiveHit(p.damage, p.knockbackX, p.knockbackY, 280, dir);
        AudioCtrl.play(this, res.blocked ? 'sfx_block' : 'sfx_punch', 0.65);
        this.spawnSparks(p.x, p.y, p.color, 12);
        this.spawnFloatingLabel(target.x, target.y - 165, res.blocked ? 'BLOCKED!' : `-${res.actualDamage}`, '#ffbe0b');
        if (!p.boomerang) {
          p.life = 0;
        }
      }

      if (p.life <= 0 || p.x < -60 || p.x > WORLD_W + 60) {
        p.sprite.destroy();
        this.projectiles.splice(i, 1);
      }
    }
  }

  private handleRoundFinish(): void {
    let roundWinner: Fighter;
    if (this.p1.hp === this.p2.hp) {
      roundWinner = this.p1; // slight tie-breaker to P1
    } else {
      roundWinner = this.p1.hp > this.p2.hp ? this.p1 : this.p2;
    }
    const loser = roundWinner === this.p1 ? this.p2 : this.p1;

    roundWinner.roundsWon += 1;
    this.winnerSlot = roundWinner.slot;

    // Decisive Final Round KO -> Enter Culinary Finisher window!
    if (roundWinner.roundsWon >= 2 && loser.hp <= 0) {
      this.phase = 'finisher_window';
      this.phaseTimer = 4.2;
      loser.enterDizzy();
      roundWinner.enterVictory();

      this.finisherSpotlight = this.add.rectangle(WORLD_W * 0.5, WORLD_H * 0.5, WORLD_W * 1.4, WORLD_H * 1.4, 0x0b0300, 0.55);
      this.worldLayer.add(this.finisherSpotlight);
      this.worldLayer.bringToTop(roundWinner.sprite);
      this.worldLayer.bringToTop(loser.sprite);

      this.roundBanner.setText('FINISH THE DISH!').setVisible(true);
      this.finisherPromptContainer.setVisible(true);
      AudioCtrl.play(this, 'vo_finish', 0.9);
      return;
    }

    // Standard Round End
    loser.enterKnockdown();
    roundWinner.enterVictory();
    this.roundBanner.setText(this.roundTimer <= 0 ? 'TIME UP!' : 'COOKED!').setVisible(true);
    this.subBanner.setText(`${roundWinner.def.name.toUpperCase()} TAKES THE ROUND!`).setVisible(true);
    AudioCtrl.play(this, 'sfx_ko', 0.75);
    AudioCtrl.play(this, 'vo_ko', 0.85);

    this.phase = 'round_end';
    this.phaseTimer = 2.2;
  }

  private triggerFinisher(): void {
    if (this.phase !== 'finisher_window') return;
    this.phase = 'finisher_anim';
    this.phaseTimer = 2.6;
    this.finisherPromptContainer.setVisible(false);

    const winner = this.winnerSlot === 'p1' ? this.p1 : this.p2;
    const loser = winner === this.p1 ? this.p2 : this.p1;

    if (winner === this.p1) {
      this.score += 1500;
      this.finisherCount += 1;
    }

    // Dramatic zoom + flash + grease & steam eruption!
    this.cameras.main.shake(320, 0.018);
    this.cameras.main.flash(220, 255, 220, 120);
    AudioCtrl.play(this, 'sfx_finisher', 0.85);
    AudioCtrl.play(this, 'vo_mashed', 0.9);

    this.spawnGreaseSplash(loser.x, loser.y - 60, 28);
    this.spawnSteamBurst(loser.x, loser.y - 70, 24);
    this.spawnSparks(loser.x, loser.y - 80, 0xffbe0b, 30);

    // Transform defeated potato into the winner's signature finished dish!
    loser.state = 'finished';
    loser.sprite.setVisible(false);
    this.finisherDishSprite = this.add
      .sprite(loser.x, FLOOR_Y, 'finished_dishes', winner.def.finisherDishFrame)
      .setOrigin(0.5, 1)
      .setScale(0.05);
    this.worldLayer.add(this.finisherDishSprite);

    this.tweens.add({
      targets: this.finisherDishSprite,
      scaleX: 0.44,
      scaleY: 0.44,
      duration: 380,
      ease: 'Back.easeOut',
    });

    this.roundBanner.setText(winner.def.finisherBanner).setVisible(true);
    this.subBanner.setText(`${winner.def.finisherTitle.toUpperCase()}: ${winner.def.finisherFlavor}`).setVisible(true);
  }

  private showMatchOverPanel(wasFinisher: boolean): void {
    this.phase = 'match_over';
    this.roundBanner.setVisible(false);
    this.subBanner.setVisible(false);

    const winner = this.winnerSlot === 'p1' ? this.p1 : this.p2;
    const p1Won = winner === this.p1;

    // Persist lifetime tournament records
    loadRecords().then((rec) => {
      const updated = {
        wins: rec.wins + (p1Won ? 1 : 0),
        matchesPlayed: rec.matchesPlayed + 1,
        finishersLanded: Math.max(rec.finishersLanded, this.finisherCount),
        bestCombo: Math.max(rec.bestCombo, this.bestCombo),
      };
      saveRecords(updated);
    });

    const w = this.scale.width;
    const h = this.scale.height;
    const cx = w * 0.5;
    const cy = h * 0.5;

    const modal = this.add.container(cx, cy).setDepth(70);
    const panel = this.add.rectangle(0, 0, Math.min(540, w - 40), 330, 0x241007, 0.96).setStrokeStyle(4, 0xffbe0b);
    const title = this.add
      .text(0, -120, `${winner.def.name.toUpperCase()} WINS!`, {
        fontFamily: 'Bangers, Impact, sans-serif',
        fontSize: '48px',
        color: '#ffbe0b',
        stroke: '#1a0902',
        strokeThickness: 8,
      })
      .setOrigin(0.5);

    const subtitle = this.add
      .text(
        0,
        -56,
        wasFinisher
          ? `CULINARY FINISHER: ${winner.def.finisherTitle.toUpperCase()}!\nSCORE: ${this.score}   •   BEST COMBO: ${this.bestCombo} HITS`
          : `TOURNAMENT VICTORY! (${this.p1.roundsWon} - ${this.p2.roundsWon})\nSCORE: ${this.score}   •   BEST COMBO: ${this.bestCombo} HITS`,
        {
          fontFamily: 'VarelaRound, sans-serif',
          fontSize: '17px',
          color: '#ffe8c2',
          align: 'center',
          lineSpacing: 6,
        },
      )
      .setOrigin(0.5);

    const makeBtn = (bx: number, by: number, bw: number, text: string, color: number, cb: () => void) => {
      const bg = this.add
        .rectangle(bx, by, bw, 50, color, 0.98)
        .setStrokeStyle(3, 0xffbe0b)
        .setInteractive({ useHandCursor: true });
      const lbl = this.add
        .text(bx, by, text, {
          fontFamily: 'Bangers, Impact, sans-serif',
          fontSize: '25px',
          color: '#fff8e7',
          stroke: '#1a0902',
          strokeThickness: 5,
        })
        .setOrigin(0.5);
      bg.on('pointerdown', cb);
      return [bg, lbl];
    };

    const buttons = [
      ...makeBtn(-130, 48, 220, 'REMATCH', 0xe63946, () => {
        AudioCtrl.play(this, 'sfx_ui_select', 0.6);
        this.scene.restart({ mode: this.mode, p1Id: this.p1Id, p2Id: this.p2Id });
      }),
      ...makeBtn(130, 48, 220, 'FIGHTER SELECT', 0xff7b00, () => {
        AudioCtrl.play(this, 'sfx_ui_select', 0.6);
        this.scene.start('SelectScene', { mode: this.mode });
      }),
      ...makeBtn(0, 114, 220, 'MAIN MENU', 0x5c3018, () => {
        AudioCtrl.play(this, 'sfx_ui_select', 0.6);
        this.scene.start('TitleScene');
      }),
    ];

    modal.add([panel, title, subtitle, ...buttons]);
    this.hudLayer.add(modal);
    this.postMatchContainer = modal;
    setTouchGamepad(null);
  }

  private toggleControlsOverlay(): void {
    if (this.controlsHelpOverlay) {
      this.controlsHelpOverlay.destroy();
      this.controlsHelpOverlay = null;
      this.isPaused = false;
      return;
    }

    this.isPaused = true;
    const w = this.scale.width;
    const h = this.scale.height;
    const modal = this.add.container(w * 0.5, h * 0.5).setDepth(80);
    const dim = this.add.rectangle(0, 0, w, h, 0x000000, 0.65).setInteractive();
    const box = this.add.rectangle(0, 0, Math.min(620, w - 40), 340, 0x261208, 0.98).setStrokeStyle(4, 0xffbe0b);
    const title = this.add
      .text(0, -135, 'CONTROLS & SPECIALS', {
        fontFamily: 'Bangers, Impact, sans-serif',
        fontSize: '36px',
        color: '#ffbe0b',
      })
      .setOrigin(0.5);

    const body = this.add
      .text(
        0,
        -10,
        `P1: A/D Move • W Jump • S Crouch • J Punch • K Kick • L Block • U/I/O Specials\n` +
          `P2: Arrows Move/Jump/Crouch • M Punch • , Kick • . Block • N / / / Enter Specials\n\n` +
          `COMBO: Chain Punch (J) -> Kick (K) -> Special (U/I/O)!\n` +
          `FINISHER: On the final round KO, press any Special when "FINISH THE DISH!" appears!`,
        {
          fontFamily: 'VarelaRound, sans-serif',
          fontSize: '15px',
          color: '#ffe8c2',
          align: 'center',
          wordWrap: { width: 560 },
          lineSpacing: 8,
        },
      )
      .setOrigin(0.5);

    const closeBtn = this.add
      .text(0, 122, 'RESUME BRAWL', {
        fontFamily: 'Bangers, Impact, sans-serif',
        fontSize: '26px',
        color: '#fff8e7',
        backgroundColor: '#e63946',
        padding: { x: 24, y: 8 },
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    closeBtn.on('pointerdown', () => this.toggleControlsOverlay());
    dim.on('pointerdown', () => this.toggleControlsOverlay());

    modal.add([dim, box, title, body, closeBtn]);
    this.hudLayer.add(modal);
    this.controlsHelpOverlay = modal;
  }

  private triggerSpecialFromUi(idx: 0 | 1 | 2): void {
    const inp = this.emptyInput();
    if (idx === 0) inp.special1JustPressed = true;
    if (idx === 1) inp.special2JustPressed = true;
    if (idx === 2) inp.special3JustPressed = true;
    this.p1.update(
      0.016,
      inp,
      this.p2,
      true,
      (ev) => this.resolveHitbox(ev),
      (spec) => this.executeSpecialVfx(this.p1, this.p2, spec),
      () => AudioCtrl.play(this, 'sfx_jump', 0.45),
    );
  }

  private updateHUD(): void {
    const p1Ratio = Phaser.Math.Clamp(this.p1.hp / this.p1.maxHp, 0, 1);
    const p2Ratio = Phaser.Math.Clamp(this.p2.hp / this.p2.maxHp, 0, 1);

    this.p1LagRatio = Phaser.Math.Linear(this.p1LagRatio, p1Ratio, 0.1);
    this.p2LagRatio = Phaser.Math.Linear(this.p2LagRatio, p2Ratio, 0.1);

    this.p1HpFill.setScale(p1Ratio, 1);
    this.p2HpFill.setScale(p2Ratio, 1);
    this.p1HpLag.setScale(this.p1LagRatio, 1);
    this.p2HpLag.setScale(this.p2LagRatio, 1);

    this.p1HpFill.fillColor = p1Ratio < 0.28 ? 0xe63946 : 0xffbe0b;
    this.p2HpFill.fillColor = p2Ratio < 0.28 ? 0xe63946 : 0xffbe0b;

    this.p1MeterFill.setScale(Phaser.Math.Clamp(this.p1.meter / 100, 0.02, 1), 1);
    this.p2MeterFill.setScale(Phaser.Math.Clamp(this.p2.meter / 100, 0.02, 1), 1);

    for (let i = 0; i < 3; i++) {
      const ready = this.p1.meter >= this.p1.def.specials[i].cost;
      this.p1SpecialBtns[i].setAlpha(ready ? 1 : 0.45);
      this.p1SpecialBtns[i].setBackgroundColor(ready ? '#a4380c' : '#2c1408');
    }

    for (let i = 0; i < 2; i++) {
      this.p1RoundDots[i].fillColor = i < this.p1.roundsWon ? 0xffbe0b : 0x3b2010;
      this.p2RoundDots[i].fillColor = i < this.p2.roundsWon ? 0xffbe0b : 0x3b2010;
    }

    this.timerText.setText(String(Math.ceil(this.roundTimer)).padStart(2, '0'));

    if (this.p2.comboCount >= 2) {
      this.p1ComboText.setText(`${this.p2.comboCount} HIT COMBO!`).setVisible(true);
    } else {
      this.p1ComboText.setVisible(false);
    }

    if (this.p1.comboCount >= 2) {
      this.p2ComboText.setText(`${this.p1.comboCount} HIT COMBO!`).setVisible(true);
    } else {
      this.p2ComboText.setVisible(false);
    }
  }

  private readP1Input(): FighterInput {
    const punchDown = this.keys.J.isDown;
    const kickDown = this.keys.K.isDown;
    const s1Down = this.keys.U.isDown;
    const s2Down = this.keys.I.isDown;
    const s3Down = this.keys.O.isDown;

    // Also poll standard hardware Gamepad #0 if connected
    const pad = navigator.getGamepads?.()?.[0];
    const gpLeft = pad ? pad.axes[0] < -0.35 || pad.buttons[14]?.pressed : false;
    const gpRight = pad ? pad.axes[0] > 0.35 || pad.buttons[15]?.pressed : false;
    const gpUp = pad ? pad.axes[1] < -0.45 || pad.buttons[12]?.pressed : false;
    const gpDown = pad ? pad.axes[1] > 0.45 || pad.buttons[13]?.pressed : false;
    const gpBlock = pad ? Boolean(pad.buttons[4]?.pressed || pad.buttons[5]?.pressed) : false;

    const input: FighterInput = {
      left: this.keys.A.isDown || gpLeft,
      right: this.keys.D.isDown || gpRight,
      up: this.keys.W.isDown || gpUp,
      down: this.keys.S.isDown || gpDown,
      block: this.keys.L.isDown || gpBlock,
      punchJustPressed: punchDown && !this.p1Prev.punch,
      kickJustPressed: kickDown && !this.p1Prev.kick,
      special1JustPressed: s1Down && !this.p1Prev.s1,
      special2JustPressed: s2Down && !this.p1Prev.s2,
      special3JustPressed: s3Down && !this.p1Prev.s3,
    };

    this.p1Prev = { punch: punchDown, kick: kickDown, s1: s1Down, s2: s2Down, s3: s3Down };
    return input;
  }

  private readP2Input(): FighterInput {
    const punchDown = this.keys.M.isDown;
    const kickDown = this.keys.COMMA.isDown;
    const s1Down = this.keys.N.isDown;
    const s2Down = this.keys.SLASH.isDown;
    const s3Down = this.keys.ENTER.isDown;

    const input: FighterInput = {
      left: this.keys.LEFT.isDown,
      right: this.keys.RIGHT.isDown,
      up: this.keys.UP.isDown,
      down: this.keys.DOWN.isDown,
      block: this.keys.PERIOD.isDown,
      punchJustPressed: punchDown && !this.p2Prev.punch,
      kickJustPressed: kickDown && !this.p2Prev.kick,
      special1JustPressed: s1Down && !this.p2Prev.s1,
      special2JustPressed: s2Down && !this.p2Prev.s2,
      special3JustPressed: s3Down && !this.p2Prev.s3,
    };

    this.p2Prev = { punch: punchDown, kick: kickDown, s1: s1Down, s2: s2Down, s3: s3Down };
    return input;
  }

  private computeAiInput(dt: number): FighterInput {
    const inp = this.emptyInput();
    const dist = Math.abs(this.p2.x - this.p1.x);
    const toPlayer = this.p1.x >= this.p2.x ? 1 : -1;

    this.aiThinkTimer -= dt;
    if (this.aiThinkTimer <= 0) {
      this.aiThinkTimer = Phaser.Math.FloatBetween(0.18, 0.38);
      const p1Attacking =
        this.p1.state === 'punch' || this.p1.state === 'kick' || this.p1.state === 'special';

      if (p1Attacking && dist < 170 && Math.random() < 0.45) {
        this.aiPlan = 'block';
      } else if (dist > 145) {
        this.aiPlan = Math.random() < 0.14 ? 'jump' : 'approach';
      } else if (dist < 135) {
        this.aiPlan = Math.random() < 0.2 ? 'retreat' : 'attack';
      } else {
        this.aiPlan = 'approach';
      }
    }

    if (this.aiPlan === 'approach') {
      if (toPlayer > 0) inp.right = true;
      else inp.left = true;
      if (dist > 220 && this.p2.meter >= 25 && Math.random() < 0.04) {
        inp.special1JustPressed = true;
      }
    } else if (this.aiPlan === 'retreat') {
      if (toPlayer > 0) inp.left = true;
      else inp.right = true;
    } else if (this.aiPlan === 'block') {
      inp.block = true;
    } else if (this.aiPlan === 'jump') {
      inp.up = true;
      if (toPlayer > 0) inp.right = true;
      else inp.left = true;
    } else if (this.aiPlan === 'attack') {
      const r = Math.random();
      if (this.p2.meter >= 65 && r < 0.08) {
        inp.special3JustPressed = true;
      } else if (this.p2.meter >= 40 && r < 0.16) {
        inp.special2JustPressed = true;
      } else if (this.p2.meter >= 25 && r < 0.25) {
        inp.special1JustPressed = true;
      } else if (r < 0.55) {
        inp.punchJustPressed = true;
      } else if (r < 0.85) {
        inp.kickJustPressed = true;
      }
    }

    return inp;
  }

  private emptyInput(): FighterInput {
    return {
      left: false,
      right: false,
      up: false,
      down: false,
      block: false,
      punchJustPressed: false,
      kickJustPressed: false,
      special1JustPressed: false,
      special2JustPressed: false,
      special3JustPressed: false,
    };
  }

  private spawnSparks(x: number, y: number, color: number, count: number): void {
    const emitter = this.add.particles(x, y, 'spark_dot', {
      speed: { min: 140, max: 390 },
      scale: { start: 0.55, end: 0 },
      tint: color,
      lifespan: 280,
      blendMode: 'ADD',
      emitting: false,
    });
    this.worldLayer.add(emitter);
    emitter.explode(count);
    this.time.delayedCall(350, () => emitter.destroy());
  }

  private spawnGreaseSplash(x: number, y: number, count: number): void {
    const emitter = this.add.particles(x, y, 'grease_drop', {
      speed: { min: 110, max: 300 },
      angle: { min: 200, max: 340 },
      gravityY: 650,
      scale: { start: 0.65, end: 0.15 },
      lifespan: 480,
      emitting: false,
    });
    this.worldLayer.add(emitter);
    emitter.explode(count);
    this.time.delayedCall(540, () => emitter.destroy());
  }

  private spawnSteamBurst(x: number, y: number, count: number): void {
    const emitter = this.add.particles(x, y, 'steam_puff', {
      speed: { min: 60, max: 200 },
      scale: { start: 0.5, end: 1.6 },
      alpha: { start: 0.65, end: 0 },
      lifespan: 520,
      emitting: false,
    });
    this.worldLayer.add(emitter);
    emitter.explode(count);
    this.time.delayedCall(600, () => emitter.destroy());
  }

  private spawnFloatingLabel(x: number, y: number, text: string, color: string): void {
    const lbl = this.add
      .text(x, y, text, {
        fontFamily: 'Bangers, Impact, sans-serif',
        fontSize: '26px',
        color,
        stroke: '#1a0902',
        strokeThickness: 6,
      })
      .setOrigin(0.5);
    this.worldLayer.add(lbl);
    this.tweens.add({
      targets: lbl,
      y: y - 48,
      alpha: 0,
      duration: 580,
      ease: 'Cubic.easeOut',
      onComplete: () => lbl.destroy(),
    });
  }

  private syncDebugHandle(): void {
    const screen = this.phase === 'match_over' ? 'gameover' : 'playing';
    window.game = {
      state: {
        screen,
        mode: this.mode,
        round: this.round,
        timer: Math.ceil(this.roundTimer),
        phase: this.phase,
        score: this.score,
        lives: Math.max(0, 2 - this.p2.roundsWon),
        finisherWindow: this.phase === 'finisher_window',
        winner: this.winnerSlot,
        player: this.p1.toDebugState(),
        opponent: this.p2.toDebugState(),
      },
      sim: (seconds: number) => {
        const steps = Math.max(1, Math.round(seconds / 0.016));
        for (let i = 0; i < steps; i++) {
          this.stepSimulation(0.016);
        }
        this.updateHUD();
        this.syncDebugHandle();
      },
      pause: () => {
        this.isPaused = true;
      },
      resume: () => {
        this.isPaused = false;
      },
      setPlayerHp: (who: 'p1' | 'p2', hp: number) => {
        const f = who === 'p1' ? this.p1 : this.p2;
        f.hp = Phaser.Math.Clamp(hp, 0, f.maxHp);
      },
      setPlayerMeter: (who: 'p1' | 'p2', meter: number) => {
        const f = who === 'p1' ? this.p1 : this.p2;
        f.meter = Phaser.Math.Clamp(meter, 0, 100);
      },
    };
  }
}
