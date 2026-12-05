import Phaser from 'phaser';
import { AudioCtrl } from '../audio';
import { loadRecords, setTouchGamepad, TournamentRecords } from '../platform';
import { FIGHTERS } from '../roster';
import type { GameMode } from '../types';

export class TitleScene extends Phaser.Scene {
  private _starting = false;
  private controlsModal: Phaser.GameObjects.Container | null = null;
  private records: TournamentRecords = {
    wins: 0,
    matchesPlayed: 0,
    finishersLanded: 0,
    bestCombo: 0,
  };
  private recordsText: Phaser.GameObjects.Text | null = null;
  private muteBtnText: Phaser.GameObjects.Text | null = null;

  constructor() {
    super({ key: 'TitleScene' });
  }

  public init(): void {
    this._starting = false;
    this.controlsModal = null;
    setTouchGamepad(null);
  }

  public create(): void {
    const { width, height } = this.scale;
    const cx = width * 0.5;
    const cy = height * 0.5;

    // Live animated Kitchen Pot Arena backdrop
    const bg = this.add.image(cx, cy, 'kitchen_pot_arena');
    const bgScale = Math.max(width / bg.width, height / bg.height);
    bg.setScale(bgScale);

    // Warm dark vignette overlay so title & showcase fighters pop
    this.add.rectangle(cx, cy, width, height, 0x1a0902, 0.32);

    // Rising kitchen steam & bubbling broth particles
    this.add.particles(0, 0, 'steam_puff', {
      x: { min: 100, max: width - 100 },
      y: height * 0.72,
      speedY: { min: -70, max: -30 },
      speedX: { min: -18, max: 18 },
      scale: { start: 0.4, end: 1.5 },
      alpha: { start: 0.35, end: 0 },
      lifespan: 3400,
      frequency: 220,
    });

    this.add.particles(0, 0, 'grease_drop', {
      x: { min: 140, max: width - 140 },
      y: height * 0.78,
      speedY: { min: -90, max: -40 },
      scale: { start: 0.35, end: 0.1 },
      alpha: { start: 0.85, end: 0 },
      lifespan: 1300,
      frequency: 360,
    });

    // Showcase champions sparring idle on stage floor
    const floorY = height * 0.85;
    const leftChamp = this.add
      .sprite(width * 0.22, floorY, FIGHTERS[0].moveAnimKey, 0)
      .setOrigin(0.5, 1)
      .setScale(0.48);
    leftChamp.play(`${FIGHTERS[0].id}_idle`);

    const rightChamp = this.add
      .sprite(width * 0.78, floorY, FIGHTERS[1].moveAnimKey, 0)
      .setOrigin(0.5, 1)
      .setScale(0.48)
      .setFlipX(true);
    rightChamp.play(`${FIGHTERS[1].id}_idle`);

    // Header badge + Title Logo
    const badge = this.add
      .text(cx, Math.max(42, height * 0.11), '8 CHAMPIONS  •  SIGNATURE SPECIALS  •  CULINARY FINISHERS', {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '15px',
        color: '#ffe599',
        backgroundColor: '#3a1608',
        padding: { x: 16, y: 6 },
      })
      .setOrigin(0.5);
    badge.setDepth(5);

    const titleShadow = this.add
      .text(cx + 5, height * 0.24 + 5, 'TUBER TOURNAMENT', {
        fontFamily: 'Bangers, Impact, sans-serif',
        fontSize: `${Math.round(Math.min(88, width * 0.082))}px`,
        color: '#2b0900',
      })
      .setOrigin(0.5)
      .setDepth(5);

    const titleText = this.add
      .text(cx, height * 0.24, 'TUBER TOURNAMENT', {
        fontFamily: 'Bangers, Impact, sans-serif',
        fontSize: `${Math.round(Math.min(88, width * 0.082))}px`,
        color: '#ffbe0b',
        stroke: '#5a1807',
        strokeThickness: 12,
      })
      .setOrigin(0.5)
      .setDepth(6);

    this.tweens.add({
      targets: [titleText, titleShadow],
      scaleX: 1.03,
      scaleY: 1.03,
      duration: 1300,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    this.add
      .text(cx, height * 0.345, 'BRAWL IN THE BUBBLING POT FOR CULINARY SUPREMACY!', {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '20px',
        color: '#fff3d1',
        stroke: '#2b1205',
        strokeThickness: 5,
      })
      .setOrigin(0.5)
      .setDepth(6);

    // Primary CTA Buttons
    const btnY1 = height * 0.49;
    const btnY2 = height * 0.60;
    const btnY3 = height * 0.70;

    this.createMenuButton(cx, btnY1, 310, 62, '1P VS CPU', 0xff7b00, 0xffbe0b, () => {
      this.startSelect('1p_ai');
    });

    this.createMenuButton(cx, btnY2, 310, 56, '2P LOCAL VERSUS', 0x2ec4b6, 0x9bf6ff, () => {
      this.startSelect('2p_local');
    });

    this.createMenuButton(cx, btnY3, 220, 44, 'CONTROLS', 0x5c3018, 0xf4a261, () => {
      AudioCtrl.unlockAndStartMusic(this);
      AudioCtrl.play(this, 'sfx_ui_select', 0.6);
      this.toggleControlsModal();
    });

    // Tournament records plate at bottom center
    this.recordsText = this.add
      .text(cx, height - 34, 'WINS: 0   •   FINISHERS: 0   •   BEST COMBO: 0', {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '15px',
        color: '#ffd166',
        backgroundColor: '#261107',
        padding: { x: 18, y: 7 },
      })
      .setOrigin(0.5)
      .setDepth(8);

    // Mute button top-right
    this.muteBtnText = this.add
      .text(width - 24, 22, AudioCtrl.isMuted() ? 'SOUND: OFF' : 'SOUND: ON', {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '14px',
        color: '#ffe8c2',
        backgroundColor: '#3a1a0a',
        padding: { x: 12, y: 7 },
      })
      .setOrigin(1, 0)
      .setDepth(10)
      .setInteractive({ useHandCursor: true });

    this.muteBtnText.on('pointerdown', () => {
      AudioCtrl.unlockAndStartMusic(this);
      const muted = AudioCtrl.toggleMute(this);
      this.muteBtnText?.setText(muted ? 'SOUND: OFF' : 'SOUND: ON');
    });

    // Keyboard shortcuts (Enter / Space starts 1P VS CPU)
    this.input.keyboard?.on('keydown-ENTER', () => this.startSelect('1p_ai'));
    this.input.keyboard?.on('keydown-SPACE', () => this.startSelect('1p_ai'));

    // Hydrate saved records asynchronously
    loadRecords().then((rec) => {
      if (!this.scene.isActive('TitleScene')) return;
      this.records = rec;
      this.recordsText?.setText(
        `WINS: ${rec.wins}   •   FINISHERS: ${rec.finishersLanded}   •   BEST COMBO: ${rec.bestCombo}`,
      );
    });

    this.syncDebugHandle();
  }

  private createMenuButton(
    x: number,
    y: number,
    w: number,
    h: number,
    label: string,
    fillColor: number,
    borderColor: number,
    onClick: () => void,
  ): Phaser.GameObjects.Container {
    const container = this.add.container(x, y).setDepth(7);
    const bg = this.add.rectangle(0, 0, w, h, fillColor, 0.96).setStrokeStyle(4, borderColor);
    const inner = this.add.rectangle(0, -h * 0.25, w - 12, h * 0.35, 0xffffff, 0.14);
    const text = this.add
      .text(0, 2, label, {
        fontFamily: 'Bangers, Impact, sans-serif',
        fontSize: `${Math.round(h * 0.56)}px`,
        color: '#fff8e7',
        stroke: '#2b0d00',
        strokeThickness: 6,
        letterSpacing: 1,
      })
      .setOrigin(0.5);

    container.add([bg, inner, text]);
    bg.setInteractive({ useHandCursor: true });

    bg.on('pointerover', () => {
      AudioCtrl.play(this, 'sfx_ui_hover', 0.4);
      this.tweens.add({ targets: container, scaleX: 1.05, scaleY: 1.05, duration: 90 });
    });
    bg.on('pointerout', () => {
      this.tweens.add({ targets: container, scaleX: 1, scaleY: 1, duration: 90 });
    });
    bg.on('pointerdown', () => {
      onClick();
    });

    return container;
  }

  private toggleControlsModal(): void {
    if (this.controlsModal) {
      this.controlsModal.destroy();
      this.controlsModal = null;
      return;
    }

    const { width, height } = this.scale;
    const cx = width * 0.5;
    const cy = height * 0.5;

    const modal = this.add.container(cx, cy).setDepth(30);
    const blocker = this.add.rectangle(0, 0, width, height, 0x000000, 0.65).setInteractive();
    const panel = this.add.rectangle(0, 0, Math.min(720, width - 48), 400, 0x261208, 0.98).setStrokeStyle(4, 0xffbe0b);
    const heading = this.add
      .text(0, -155, 'TOURNAMENT CONTROLS', {
        fontFamily: 'Bangers, Impact, sans-serif',
        fontSize: '40px',
        color: '#ffbe0b',
        stroke: '#1a0902',
        strokeThickness: 6,
      })
      .setOrigin(0.5);

    const p1Text = this.add
      .text(
        -165,
        -105,
        'PLAYER 1 (KEYBOARD)\n\nMove:  A / D\nJump:  W\nCrouch:  S\nPunch:  J\nKick:  K\nBlock:  L (or hold Back)\nSpecial 1 / 2 / 3:  U / I / O',
        {
          fontFamily: 'VarelaRound, sans-serif',
          fontSize: '16px',
          color: '#ffe8c2',
          lineSpacing: 6,
          align: 'center',
        },
      )
      .setOrigin(0.5, 0);

    const p2Text = this.add
      .text(
        165,
        -105,
        'PLAYER 2 (LOCAL VS)\n\nMove:  Left / Right\nJump:  Up\nCrouch:  Down\nPunch:  M (or Numpad 1)\nKick:  , (or Numpad 2)\nBlock:  . (or Numpad 3)\nSpecials:  N / / / Enter',
        {
          fontFamily: 'VarelaRound, sans-serif',
          fontSize: '16px',
          color: '#bde0fe',
          lineSpacing: 6,
          align: 'center',
        },
      )
      .setOrigin(0.5, 0);

    const tip = this.add
      .text(
        0,
        122,
        'COMBO TIP: Chain Punch -> Kick -> Special to rack up huge Starch Combos!\nOn the final round KO, hit any Special when "FINISH THE DISH!" appears!',
        {
          fontFamily: 'VarelaRound, sans-serif',
          fontSize: '14px',
          color: '#ffd166',
          align: 'center',
        },
      )
      .setOrigin(0.5);

    const closeBtn = this.add
      .text(0, 168, 'CLOSE', {
        fontFamily: 'Bangers, Impact, sans-serif',
        fontSize: '26px',
        color: '#fff8e7',
        backgroundColor: '#e63946',
        padding: { x: 24, y: 6 },
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });

    closeBtn.on('pointerdown', () => this.toggleControlsModal());
    blocker.on('pointerdown', () => this.toggleControlsModal());

    modal.add([blocker, panel, heading, p1Text, p2Text, tip, closeBtn]);
    this.controlsModal = modal;
  }

  private startSelect(mode: GameMode): void {
    if (this._starting) return;
    this._starting = true;
    AudioCtrl.unlockAndStartMusic(this);
    AudioCtrl.play(this, 'sfx_ui_select', 0.7);
    this.scene.start('SelectScene', { mode });
  }

  private syncDebugHandle(): void {
    window.game = {
      state: {
        screen: 'title',
        mode: '1p_ai',
        round: 0,
        timer: 99,
        phase: 'title',
        score: this.records.wins,
        lives: 2,
        finisherWindow: false,
        winner: null,
        player: null,
        opponent: null,
      },
      sim: (seconds: number) => {
        const steps = Math.max(1, Math.round(seconds / 0.016));
        for (let i = 0; i < steps; i++) {
          this.game.loop.tick();
        }
      },
      pause: () => this.scene.pause(),
      resume: () => this.scene.resume(),
    };
  }
}
