import Phaser from 'phaser';

export type SoundKey =
  | 'sfx_punch'
  | 'sfx_kick'
  | 'sfx_heavy'
  | 'sfx_block'
  | 'sfx_special'
  | 'sfx_ko'
  | 'sfx_finisher'
  | 'sfx_round_start'
  | 'sfx_ui_hover'
  | 'sfx_ui_select'
  | 'sfx_jump'
  | 'sfx_dash'
  | 'vo_round1'
  | 'vo_round2'
  | 'vo_final'
  | 'vo_finish'
  | 'vo_mashed'
  | 'vo_ko';

class SoundController {
  private bgm: Phaser.Sound.BaseSound | null = null;
  private muted = false;
  private unlocked = false;

  public unlockAndStartMusic(scene: Phaser.Scene): void {
    if (this.muted) return;
    this.unlocked = true;

    try {
      if (scene.sound instanceof Phaser.Sound.WebAudioSoundManager) {
        const ctx = scene.sound.context;
        if (ctx && ctx.state === 'suspended') {
          void ctx.resume();
        }
      }
      if (!this.bgm && scene.cache.audio.exists('bgm_arena')) {
        this.bgm = scene.sound.add('bgm_arena', {
          loop: true,
          volume: 0.28,
        });
        this.bgm.play();
      } else if (this.bgm && !this.bgm.isPlaying) {
        this.bgm.play();
      }
    } catch {
      // Audio playback skipped safely under headless/autoplay restrictions
    }
  }

  public play(scene: Phaser.Scene, key: SoundKey, volume = 0.65, rate = 1.0): void {
    if (this.muted || !this.unlocked) return;
    try {
      if (scene.cache.audio.exists(key)) {
        scene.sound.play(key, { volume, rate });
      }
    } catch {
      // Ignore audio errors
    }
  }

  public setMuted(muted: boolean, scene: Phaser.Scene): void {
    this.muted = muted;
    try {
      scene.sound.mute = muted;
    } catch {
      // Ignore
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public toggleMute(scene: Phaser.Scene): boolean {
    this.setMuted(!this.muted, scene);
    return this.muted;
  }
}

export const AudioCtrl = new SoundController();
