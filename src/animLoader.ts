import Phaser from 'phaser';
import { getFighterDef } from './roster';
import type { FighterId } from './types';

export interface AnimMeta {
  moveFile: string;
  moveFrames: number;
  atkFile: string;
  atkFrames: number;
}

export const FIGHTER_ANIMS: Record<FighterId, AnimMeta> = {
  russet_bruiser: {
    moveFile: 'russet_bruiser_move_8x4.png',
    moveFrames: 28,
    atkFile: 'russet_bruiser_atk_8x4.png',
    atkFrames: 27,
  },
  sweet_spud: {
    moveFile: 'sweet_spud_move_8x4.png',
    moveFrames: 29,
    atkFile: 'sweet_spud_atk_8x4.png',
    atkFrames: 26,
  },
  yukon_knight: {
    moveFile: 'yukon_knight_move_8x4.png',
    moveFrames: 25,
    atkFile: 'yukon_knight_atk_2x2.png',
    atkFrames: 4,
  },
  purple_majesty: {
    moveFile: 'purple_majesty_move_8x4.png',
    moveFrames: 28,
    atkFile: 'purple_majesty_atk_2x2.png',
    atkFrames: 4,
  },
  fingerling_ninja: {
    moveFile: 'fingerling_ninja_move_8x4.png',
    moveFrames: 27,
    atkFile: 'fingerling_ninja_atk_2x2.png',
    atkFrames: 4,
  },
  crispy_curly: {
    moveFile: 'crispy_curly_move_8x4.png',
    moveFrames: 29,
    atkFile: 'crispy_curly_atk_2x2.png',
    atkFrames: 4,
  },
  boiled_sage: {
    moveFile: 'boiled_sage_move_8x4.png',
    moveFrames: 26,
    atkFile: 'boiled_sage_atk_8x4.png',
    atkFrames: 26,
  },
  mashed_behemoth: {
    moveFile: 'mashed_behemoth_move_8x4.png',
    moveFrames: 27,
    atkFile: 'mashed_behemoth_atk_8x4.png',
    atkFrames: 24,
  },
};

export function queueFighterAnimTextures(scene: Phaser.Scene, id: FighterId): void {
  const f = getFighterDef(id);
  const meta = FIGHTER_ANIMS[id];
  if (!scene.textures.exists(f.moveAnimKey)) {
    scene.load.spritesheet(f.moveAnimKey, `assets/sprites/fighters/${meta.moveFile}`, {
      frameWidth: 512,
      frameHeight: 512,
      endFrame: meta.moveFrames - 1,
    });
  }
  if (!scene.textures.exists(f.attackAnimKey)) {
    scene.load.spritesheet(f.attackAnimKey, `assets/sprites/fighters/${meta.atkFile}`, {
      frameWidth: 512,
      frameHeight: 512,
      endFrame: meta.atkFrames - 1,
    });
  }
}

export function ensureFighterAnimations(scene: Phaser.Scene, id: FighterId): void {
  const f = getFighterDef(id);
  const meta = FIGHTER_ANIMS[id];

  const idleKey = `${f.id}_idle`;
  const walkKey = `${f.id}_walk`;
  const punchKey = `${f.id}_punch`;
  const kickKey = `${f.id}_kick`;

  if (!scene.anims.exists(idleKey) && scene.textures.exists(f.moveAnimKey)) {
    const idleEnd = Math.min(11, meta.moveFrames - 1);
    scene.anims.create({
      key: idleKey,
      frames: scene.anims.generateFrameNumbers(f.moveAnimKey, { start: 0, end: idleEnd }),
      frameRate: 10,
      repeat: -1,
    });
  }

  if (!scene.anims.exists(walkKey) && scene.textures.exists(f.moveAnimKey)) {
    const walkStart = Math.min(8, meta.moveFrames - 1);
    const walkEnd = Math.min(23, meta.moveFrames - 1);
    scene.anims.create({
      key: walkKey,
      frames: scene.anims.generateFrameNumbers(f.moveAnimKey, {
        start: walkStart,
        end: Math.max(walkStart, walkEnd),
      }),
      frameRate: 13,
      repeat: -1,
    });
  }

  if (!scene.anims.exists(punchKey) && scene.textures.exists(f.attackAnimKey)) {
    if (meta.atkFrames <= 4) {
      scene.anims.create({
        key: punchKey,
        frames: scene.anims.generateFrameNumbers(f.attackAnimKey, { frames: [0, 1, 0] }),
        frameRate: 10,
        repeat: 0,
      });
    } else {
      const mid = Math.max(4, Math.floor(meta.atkFrames * 0.45));
      const frames: number[] = [];
      for (let i = 0; i <= mid; i += 2) frames.push(i);
      scene.anims.create({
        key: punchKey,
        frames: scene.anims.generateFrameNumbers(f.attackAnimKey, { frames }),
        frameRate: 16,
        repeat: 0,
      });
    }
  }

  if (!scene.anims.exists(kickKey) && scene.textures.exists(f.attackAnimKey)) {
    if (meta.atkFrames <= 4) {
      scene.anims.create({
        key: kickKey,
        frames: scene.anims.generateFrameNumbers(f.attackAnimKey, { frames: [2, 3, 2] }),
        frameRate: 10,
        repeat: 0,
      });
    } else {
      const start = Math.floor(meta.atkFrames * 0.42);
      const end = meta.atkFrames - 1;
      const frames: number[] = [];
      for (let i = start; i <= end; i += 2) frames.push(i);
      scene.anims.create({
        key: kickKey,
        frames: scene.anims.generateFrameNumbers(f.attackAnimKey, { frames }),
        frameRate: 15,
        repeat: 0,
      });
    }
  }
}
