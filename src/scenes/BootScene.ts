import Phaser from 'phaser';
import { ensureFighterAnimations, queueFighterAnimTextures } from '../animLoader';
import { setTouchGamepad } from '../platform';
import { FIGHTERS } from '../roster';

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  public init(): void {
    setTouchGamepad(null);
  }

  public preload(): void {
    const { width, height } = this.scale;
    const cx = width * 0.5;
    const cy = height * 0.5;

    this.add.rectangle(cx, cy, width, height, 0x1a0f08);
    const title = this.add
      .text(cx, cy - 48, 'TUBER TOURNAMENT', {
        fontFamily: 'Bangers, Impact, sans-serif',
        fontSize: '48px',
        color: '#ffbe0b',
        stroke: '#2b1205',
        strokeThickness: 8,
      })
      .setOrigin(0.5);

    this.add.rectangle(cx, cy + 16, 420, 24, 0x3b2010).setStrokeStyle(3, 0xf4a261);
    const barFill = this.add.rectangle(cx - 204, cy + 16, 4, 16, 0xff7b00).setOrigin(0, 0.5);
    const statusText = this.add
      .text(cx, cy + 56, 'HEATING THE BROTH...', {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '18px',
        color: '#ffe8c2',
      })
      .setOrigin(0.5);

    this.load.on('progress', (val: number) => {
      barFill.width = Math.max(8, 408 * val);
      title.setScale(1 + Math.sin(val * Math.PI) * 0.03);
    });

    this.load.on('complete', () => {
      statusText.setText('READY TO BOIL!');
    });

    // Core arena, dish props, and all 8 lightweight base portraits
    this.load.image('kitchen_pot_arena', 'assets/backgrounds/kitchen_pot_arena.png');
    this.load.spritesheet('finished_dishes', 'assets/sprites/props/finished_dishes_4x1.png', {
      frameWidth: 512,
      frameHeight: 512,
      endFrame: 3,
    });

    for (const f of FIGHTERS) {
      this.load.image(f.id, `assets/sprites/fighters/${f.id}.png`);
    }

    // Preload title showcase pair animations so TitleScreen boots fast & animated
    queueFighterAnimTextures(this, 'russet_bruiser');
    queueFighterAnimTextures(this, 'sweet_spud');

    // Audio
    this.load.audio('bgm_arena', 'assets/audio/bgm_arena.mp3');
    const audioKeys = [
      'sfx_punch.wav',
      'sfx_kick.wav',
      'sfx_heavy.wav',
      'sfx_block.wav',
      'sfx_special.wav',
      'sfx_ko.wav',
      'sfx_finisher.wav',
      'sfx_round_start.wav',
      'sfx_ui_hover.wav',
      'sfx_ui_select.wav',
      'sfx_jump.wav',
      'sfx_dash.wav',
      'vo_round1.mp3',
      'vo_round2.mp3',
      'vo_final.mp3',
      'vo_finish.mp3',
      'vo_mashed.mp3',
      'vo_ko.mp3',
    ];
    for (const file of audioKeys) {
      const key = file.replace(/\.(wav|mp3)$/, '');
      this.load.audio(key, `assets/audio/${file}`);
    }
  }

  public create(): void {
    if (!this.textures.exists('spark_dot')) {
      const g = this.make.graphics({ x: 0, y: 0 }, false);
      g.fillStyle(0xffffff, 1);
      g.fillCircle(12, 12, 10);
      g.generateTexture('spark_dot', 24, 24);
      g.destroy();
    }
    if (!this.textures.exists('steam_puff')) {
      const g = this.make.graphics({ x: 0, y: 0 }, false);
      g.fillStyle(0xffffff, 0.45);
      g.fillCircle(24, 24, 22);
      g.fillStyle(0xffffff, 0.25);
      g.fillCircle(24, 24, 14);
      g.generateTexture('steam_puff', 48, 48);
      g.destroy();
    }
    if (!this.textures.exists('grease_drop')) {
      const g = this.make.graphics({ x: 0, y: 0 }, false);
      g.fillStyle(0xffbe0b, 1);
      g.fillCircle(10, 10, 8);
      g.lineStyle(2, 0x7c2d12, 1);
      g.strokeCircle(10, 10, 8);
      g.generateTexture('grease_drop', 20, 20);
      g.destroy();
    }

    ensureFighterAnimations(this, 'russet_bruiser');
    ensureFighterAnimations(this, 'sweet_spud');

    // Await fonts briefly without blocking startup
    if (document.fonts && document.fonts.ready) {
      Promise.race([
        document.fonts.ready,
        new Promise<void>((resolve) => setTimeout(resolve, 180)),
      ]).then(() => {
        this.scene.start('TitleScene');
      });
    } else {
      this.scene.start('TitleScene');
    }
  }
}
