import Phaser from 'phaser';
import { AudioCtrl } from '../audio';
import { setTouchGamepad } from '../platform';
import { FIGHTERS } from '../roster';
import type { FighterDef, GameMode } from '../types';

interface SelectData {
  mode?: GameMode;
}

export class SelectScene extends Phaser.Scene {
  private mode: GameMode = '1p_ai';
  private p1Idx = 0;
  private p2Idx = 1;
  private pickingSlot: 'p1' | 'p2' = 'p1';
  private _starting = false;

  private p1PreviewSprite!: Phaser.GameObjects.Sprite;
  private p2PreviewSprite!: Phaser.GameObjects.Sprite;
  private p1NameText!: Phaser.GameObjects.Text;
  private p2NameText!: Phaser.GameObjects.Text;
  private p1DetailsText!: Phaser.GameObjects.Text;
  private p2DetailsText!: Phaser.GameObjects.Text;
  private slotHintText!: Phaser.GameObjects.Text;
  private cardBorders: Phaser.GameObjects.Rectangle[] = [];
  private cardBadges: Phaser.GameObjects.Text[] = [];

  constructor() {
    super({ key: 'SelectScene' });
  }

  public init(data?: SelectData): void {
    this.mode = data?.mode ?? '1p_ai';
    this.p1Idx = 0;
    this.p2Idx = 1;
    this.pickingSlot = 'p1';
    this._starting = false;
    this.cardBorders = [];
    this.cardBadges = [];
    setTouchGamepad(null);
  }

  public create(): void {
    const { width, height } = this.scale;
    const cx = width * 0.5;
    const cy = height * 0.5;

    // Background
    const bg = this.add.image(cx, cy, 'kitchen_pot_arena');
    bg.setScale(Math.max(width / bg.width, height / bg.height));
    this.add.rectangle(cx, cy, width, height, 0x160a04, 0.72);

    // Top bar
    this.add
      .text(cx, 32, 'SELECT YOUR CHAMPION', {
        fontFamily: 'Bangers, Impact, sans-serif',
        fontSize: '46px',
        color: '#ffbe0b',
        stroke: '#2b0d00',
        strokeThickness: 8,
      })
      .setOrigin(0.5);

    const modeBadge = this.mode === '1p_ai' ? 'MODE: 1P VS CPU' : 'MODE: 2P LOCAL VERSUS';
    this.add
      .text(width - 22, 22, modeBadge, {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '14px',
        color: '#ffe8c2',
        backgroundColor: '#3a1a0a',
        padding: { x: 12, y: 6 },
      })
      .setOrigin(1, 0);

    // Back button
    const backBtn = this.add
      .text(22, 22, '< BACK', {
        fontFamily: 'Bangers, Impact, sans-serif',
        fontSize: '24px',
        color: '#ffe8c2',
        backgroundColor: '#5c260e',
        padding: { x: 14, y: 6 },
      })
      .setInteractive({ useHandCursor: true });
    backBtn.on('pointerdown', () => {
      AudioCtrl.play(this, 'sfx_ui_select', 0.5);
      this.scene.start('TitleScene');
    });

    // Slot selector toggle (Pick P1 vs Pick P2/CPU)
    this.slotHintText = this.add
      .text(cx, 74, '', {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '16px',
        color: '#ffd166',
        backgroundColor: '#3a1608',
        padding: { x: 16, y: 5 },
      })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });
    this.slotHintText.on('pointerdown', () => {
      this.pickingSlot = this.pickingSlot === 'p1' ? 'p2' : 'p1';
      AudioCtrl.play(this, 'sfx_ui_hover', 0.5);
      this.refreshSelectionUI();
    });

    // Left & Right Champion Preview Panels
    const panelW = Math.min(275, Math.floor(width * 0.22));
    const panelH = Math.min(430, height - 180);
    const panelY = height * 0.49;

    const p1PanelX = Math.max(panelW * 0.5 + 18, width * 0.135);
    const p2PanelX = Math.min(width - panelW * 0.5 - 18, width * 0.865);

    this.add.rectangle(p1PanelX, panelY, panelW, panelH, 0x261208, 0.92).setStrokeStyle(3, 0xff7b00);
    this.add.rectangle(p2PanelX, panelY, panelW, panelH, 0x261208, 0.92).setStrokeStyle(3, 0x3a86ff);

    this.add
      .text(p1PanelX, panelY - panelH * 0.5 + 16, 'PLAYER 1', {
        fontFamily: 'Bangers, Impact, sans-serif',
        fontSize: '22px',
        color: '#ff9f1c',
      })
      .setOrigin(0.5, 0)
      .setInteractive({ useHandCursor: true })
      .on('pointerdown', () => {
        this.pickingSlot = 'p1';
        this.refreshSelectionUI();
      });

    this.add
      .text(p2PanelX, panelY - panelH * 0.5 + 16, this.mode === '1p_ai' ? 'CPU CHALLENGER' : 'PLAYER 2', {
        fontFamily: 'Bangers, Impact, sans-serif',
        fontSize: '22px',
        color: '#4ea8de',
      })
      .setOrigin(0.5, 0)
      .setInteractive({ useHandCursor: true })
      .on('pointerdown', () => {
        this.pickingSlot = 'p2';
        this.refreshSelectionUI();
      });

    this.p1PreviewSprite = this.add.sprite(p1PanelX, panelY - 20, FIGHTERS[0].id).setScale(0.36);
    this.p2PreviewSprite = this.add
      .sprite(p2PanelX, panelY - 20, FIGHTERS[1].id)
      .setScale(0.36)
      .setFlipX(true);

    this.tweens.add({
      targets: [this.p1PreviewSprite, this.p2PreviewSprite],
      y: panelY - 26,
      duration: 650,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    this.p1NameText = this.add
      .text(p1PanelX, panelY + 58, '', {
        fontFamily: 'Bangers, Impact, sans-serif',
        fontSize: '28px',
        color: '#fff8e7',
        stroke: '#1a0902',
        strokeThickness: 5,
      })
      .setOrigin(0.5);

    this.p2NameText = this.add
      .text(p2PanelX, panelY + 58, '', {
        fontFamily: 'Bangers, Impact, sans-serif',
        fontSize: '28px',
        color: '#fff8e7',
        stroke: '#1a0902',
        strokeThickness: 5,
      })
      .setOrigin(0.5);

    this.p1DetailsText = this.add
      .text(p1PanelX, panelY + 84, '', {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '12px',
        color: '#ffe8c2',
        align: 'center',
        wordWrap: { width: panelW - 22 },
        lineSpacing: 4,
      })
      .setOrigin(0.5, 0);

    this.p2DetailsText = this.add
      .text(p2PanelX, panelY + 84, '', {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '12px',
        color: '#bde0fe',
        align: 'center',
        wordWrap: { width: panelW - 22 },
        lineSpacing: 4,
      })
      .setOrigin(0.5, 0);

    // Center 2x4 Roster Grid
    const cols = 4;
    const cardW = Math.min(138, Math.floor((width - panelW * 2 - 96) / 4));
    const cardH = Math.min(170, Math.floor((height - 230) / 2));
    const gapX = 12;
    const gapY = 14;
    const gridW = cols * cardW + (cols - 1) * gapX;
    const startX = cx - gridW * 0.5 + cardW * 0.5;
    const startY = panelY - cardH * 0.5 - gapY * 0.5 - 10;

    FIGHTERS.forEach((f, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const x = startX + col * (cardW + gapX);
      const y = startY + row * (cardH + gapY);

      const cardBg = this.add.rectangle(x, y, cardW, cardH, 0x32190b, 0.95).setStrokeStyle(3, 0x8a4b24);
      const portrait = this.add.image(x, y - 16, f.id);
      const maxDim = Math.min(cardW - 18, cardH - 54);
      portrait.setScale(Math.min(maxDim / portrait.width, maxDim / portrait.height));

      const namePlate = this.add.rectangle(x, y + cardH * 0.5 - 20, cardW - 6, 36, 0x1a0b04, 0.88);
      const nameLbl = this.add
        .text(x, y + cardH * 0.5 - 20, f.name.toUpperCase(), {
          fontFamily: 'Bangers, Impact, sans-serif',
          fontSize: cardW < 115 ? '13px' : '16px',
          color: '#fff8e7',
          align: 'center',
          wordWrap: { width: cardW - 10 },
        })
        .setOrigin(0.5);

      const badge = this.add
        .text(x - cardW * 0.5 + 6, y - cardH * 0.5 + 4, '', {
          fontFamily: 'Bangers, Impact, sans-serif',
          fontSize: '15px',
          color: '#ffffff',
          backgroundColor: '#ff7b00',
          padding: { x: 6, y: 2 },
        })
        .setVisible(false);

      this.cardBorders.push(cardBg);
      this.cardBadges.push(badge);

      cardBg.setInteractive({ useHandCursor: true });
      cardBg.on('pointerover', () => {
        AudioCtrl.play(this, 'sfx_ui_hover', 0.35);
      });
      cardBg.on('pointerdown', () => {
        AudioCtrl.unlockAndStartMusic(this);
        AudioCtrl.play(this, 'sfx_ui_select', 0.65);
        if (this.pickingSlot === 'p1') {
          this.p1Idx = idx;
          if (this.mode === '1p_ai') {
            this.pickingSlot = 'p2';
          } else {
            this.pickingSlot = 'p2';
          }
        } else {
          this.p2Idx = idx;
        }
        this.refreshSelectionUI();
      });

      // Keep unused variables tidy
      void namePlate;
      void nameLbl;
    });

    // Bottom CTA Row: Randomize Opponent + FIGHT!
    const btnY = height - 48;
    const randBtn = this.add
      .rectangle(cx - 170, btnY, 200, 48, 0x5c3018, 0.96)
      .setStrokeStyle(3, 0xf4a261)
      .setInteractive({ useHandCursor: true });
    this.add
      .text(cx - 170, btnY, 'RANDOM MATCHUP', {
        fontFamily: 'Bangers, Impact, sans-serif',
        fontSize: '22px',
        color: '#ffe8c2',
      })
      .setOrigin(0.5);
    randBtn.on('pointerdown', () => {
      AudioCtrl.play(this, 'sfx_ui_select', 0.6);
      this.p1Idx = Phaser.Math.Between(0, FIGHTERS.length - 1);
      this.p2Idx = (this.p1Idx + Phaser.Math.Between(1, FIGHTERS.length - 1)) % FIGHTERS.length;
      this.refreshSelectionUI();
    });

    const fightBtn = this.add
      .rectangle(cx + 115, btnY, 260, 56, 0xe63946, 0.98)
      .setStrokeStyle(4, 0xffbe0b)
      .setInteractive({ useHandCursor: true });
    this.add
      .text(cx + 115, btnY + 1, 'BOIL & FIGHT!', {
        fontFamily: 'Bangers, Impact, sans-serif',
        fontSize: '32px',
        color: '#fff8e7',
        stroke: '#2b0d00',
        strokeThickness: 6,
      })
      .setOrigin(0.5);

    fightBtn.on('pointerover', () => fightBtn.setScale(1.04));
    fightBtn.on('pointerout', () => fightBtn.setScale(1));
    fightBtn.on('pointerdown', () => this.launchMatch());

    this.input.keyboard?.on('keydown-ENTER', () => this.launchMatch());
    this.input.keyboard?.on('keydown-SPACE', () => this.launchMatch());

    this.refreshSelectionUI();
    this.syncDebugHandle();
  }

  private formatFighterDetails(f: FighterDef): string {
    const spdStars = f.walkSpeed >= 360 ? '★★★★★' : f.walkSpeed >= 300 ? '★★★★' : '★★★';
    const pwrStars = f.punchDamage >= 10 ? '★★★★★' : f.punchDamage >= 8 ? '★★★★' : '★★★';
    return [
      `${f.archetype}  |  HP: ${f.maxHp}`,
      `SPD: ${spdStars}  PWR: ${pwrStars}`,
      `SPECIALS:`,
      `• ${f.specials[0].name} (${f.specials[0].cost})`,
      `• ${f.specials[1].name} (${f.specials[1].cost})`,
      `• ${f.specials[2].name} (${f.specials[2].cost})`,
    ].join('\n');
  }

  private refreshSelectionUI(): void {
    const p1 = FIGHTERS[this.p1Idx];
    const p2 = FIGHTERS[this.p2Idx];

    this.p1PreviewSprite.setTexture(p1.id);
    this.p1PreviewSprite.setScale(Math.min(145 / this.p1PreviewSprite.width, 145 / this.p1PreviewSprite.height));
    this.p1NameText.setText(p1.name.toUpperCase());
    this.p1DetailsText.setText(this.formatFighterDetails(p1));

    this.p2PreviewSprite.setTexture(p2.id);
    this.p2PreviewSprite.setScale(Math.min(145 / this.p2PreviewSprite.width, 145 / this.p2PreviewSprite.height));
    this.p2NameText.setText(p2.name.toUpperCase());
    this.p2DetailsText.setText(this.formatFighterDetails(p2));

    const slotLabel =
      this.pickingSlot === 'p1'
        ? 'PICKING: PLAYER 1  (Click a card or tap here to switch to P2/CPU)'
        : `PICKING: ${this.mode === '1p_ai' ? 'CPU CHALLENGER' : 'PLAYER 2'}  (Click a card or tap here to switch to P1)`;
    this.slotHintText.setText(slotLabel);

    this.cardBorders.forEach((border, idx) => {
      const badge = this.cardBadges[idx];
      if (idx === this.p1Idx && idx === this.p2Idx) {
        border.setStrokeStyle(4, 0xffbe0b);
        badge.setText('P1 & P2').setBackgroundColor('#9d4edd').setVisible(true);
      } else if (idx === this.p1Idx) {
        border.setStrokeStyle(4, 0xff7b00);
        badge.setText('P1').setBackgroundColor('#ff7b00').setVisible(true);
      } else if (idx === this.p2Idx) {
        border.setStrokeStyle(4, 0x3a86ff);
        badge
          .setText(this.mode === '1p_ai' ? 'CPU' : 'P2')
          .setBackgroundColor('#3a86ff')
          .setVisible(true);
      } else {
        border.setStrokeStyle(3, 0x8a4b24);
        badge.setVisible(false);
      }
    });
  }

  private launchMatch(): void {
    if (this._starting) return;
    this._starting = true;
    AudioCtrl.unlockAndStartMusic(this);
    AudioCtrl.play(this, 'sfx_round_start', 0.75);
    this.scene.start('BattleScene', {
      mode: this.mode,
      p1Id: FIGHTERS[this.p1Idx].id,
      p2Id: FIGHTERS[this.p2Idx].id,
    });
  }

  private syncDebugHandle(): void {
    window.game = {
      state: {
        screen: 'select',
        mode: this.mode,
        round: 0,
        timer: 99,
        phase: 'select',
        score: 0,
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
