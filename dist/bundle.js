(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../tmp/pf-build-phaser-shim-CLl8Mi/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-CLl8Mi/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // src/main.ts
  var import_phaser7 = __toESM(require_phaser_global_shim());

  // src/scenes/BootScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());

  // src/roster.ts
  var FIGHTERS = [
    {
      id: "russet_bruiser",
      name: "Russet Bruiser",
      title: "Heavyweight Tuber",
      archetype: "Brawler",
      accentColor: 15087942,
      accentHex: "#e63946",
      maxHp: 115,
      walkSpeed: 280,
      jumpVelocity: -640,
      punchDamage: 9,
      kickDamage: 13,
      punchRange: 105,
      kickRange: 122,
      targetHeightPx: 196,
      baseBodyHeightPx: 251,
      colliderW: 92,
      colliderH: 175,
      finisherDishFrame: 2,
      finisherTitle: "Waffle-Baked Wallop",
      finisherBanner: "BAKED TO PERFECTION!",
      finisherFlavor: "Split open with butter, cheddar & chives!",
      moveAnimKey: "russet_bruiser_move",
      attackAnimKey: "russet_bruiser_atk",
      specials: [
        {
          id: "tater_haymaker",
          name: "Tater Haymaker",
          cost: 25,
          damage: 18,
          knockbackX: 340,
          knockbackY: -180,
          kind: "lunge_strike",
          color: 15087942,
          description: "Armored lunging heavy right hook"
        },
        {
          id: "earthquake_mash",
          name: "Earthquake Mash",
          cost: 40,
          damage: 22,
          knockbackX: 280,
          knockbackY: -360,
          kind: "ground_wave",
          color: 16032353,
          description: "Ground pound launching a pot-floor shockwave"
        },
        {
          id: "russet_rampage",
          name: "Russet Rampage",
          cost: 65,
          damage: 32,
          knockbackX: 420,
          knockbackY: -240,
          kind: "rapid_flurry",
          color: 16760331,
          description: "Unstoppable 4-hit championship combo"
        }
      ]
    },
    {
      id: "sweet_spud",
      name: "Sweet Spud",
      title: "Caramel Striker",
      archetype: "Rushdown",
      accentColor: 16743168,
      accentHex: "#ff7b00",
      maxHp: 95,
      walkSpeed: 375,
      jumpVelocity: -700,
      punchDamage: 7,
      kickDamage: 11,
      punchRange: 98,
      kickRange: 120,
      targetHeightPx: 192,
      baseBodyHeightPx: 260,
      colliderW: 84,
      colliderH: 172,
      finisherDishFrame: 2,
      finisherTitle: "Candied Torch",
      finisherBanner: "CARAMELIZED!",
      finisherFlavor: "Glazed and baked with sizzling sweet heat!",
      moveAnimKey: "sweet_spud_move",
      attackAnimKey: "sweet_spud_atk",
      specials: [
        {
          id: "caramel_dash",
          name: "Caramelized Dash",
          cost: 25,
          damage: 16,
          knockbackX: 290,
          knockbackY: -160,
          kind: "dash_slash",
          color: 16743168,
          description: "Blazing high-speed elbow streak"
        },
        {
          id: "sweet_uppercut",
          name: "Sweet-Spot Upper",
          cost: 40,
          damage: 23,
          knockbackX: 220,
          knockbackY: -440,
          kind: "rising_uppercut",
          color: 16760331,
          description: "Soaring fiery anti-air uppercut"
        },
        {
          id: "yam_cyclone",
          name: "Yam Cyclone",
          cost: 65,
          damage: 30,
          knockbackX: 380,
          knockbackY: -280,
          kind: "spin_cyclone",
          color: 16733184,
          description: "Whirling spinning-kick sugar tempest"
        }
      ]
    },
    {
      id: "yukon_knight",
      name: "Yukon Knight",
      title: "Golden Paladin",
      archetype: "Vanguard",
      accentColor: 16041008,
      accentHex: "#f4c430",
      maxHp: 118,
      walkSpeed: 265,
      jumpVelocity: -620,
      punchDamage: 9,
      kickDamage: 12,
      punchRange: 112,
      kickRange: 126,
      targetHeightPx: 202,
      baseBodyHeightPx: 314,
      colliderW: 96,
      colliderH: 180,
      finisherDishFrame: 0,
      finisherTitle: "Royal Fry Slicer",
      finisherBanner: "FRIED IN GOLD!",
      finisherFlavor: "Diced by the golden cleaver into crisp fries!",
      moveAnimKey: "yukon_knight_move",
      attackAnimKey: "yukon_knight_atk",
      specials: [
        {
          id: "butter_bash",
          name: "Butter-Shield Bash",
          cost: 25,
          damage: 17,
          knockbackX: 360,
          knockbackY: -150,
          kind: "shield_bash",
          color: 16770669,
          description: "Armored butter-shield charge forward"
        },
        {
          id: "golden_cleave",
          name: "Golden Cleave",
          cost: 40,
          damage: 24,
          knockbackX: 300,
          knockbackY: -250,
          kind: "overhead_cleave",
          color: 16041008,
          description: "Wide overhead golden spatula arc"
        },
        {
          id: "sovereign_melt",
          name: "Sovereign Melt",
          cost: 65,
          damage: 31,
          knockbackX: 400,
          knockbackY: -340,
          kind: "ground_wave",
          color: 16765286,
          description: "Seismic melted-butter shockwave slam"
        }
      ]
    },
    {
      id: "purple_majesty",
      name: "Purple Majesty",
      title: "Sovereign Spud",
      archetype: "Regal Zoner",
      accentColor: 10309341,
      accentHex: "#9d4edd",
      maxHp: 102,
      walkSpeed: 310,
      jumpVelocity: -660,
      punchDamage: 8,
      kickDamage: 11,
      punchRange: 102,
      kickRange: 118,
      targetHeightPx: 192,
      baseBodyHeightPx: 209,
      colliderW: 88,
      colliderH: 172,
      finisherDishFrame: 3,
      finisherTitle: "Royal Kettle Slice",
      finisherBanner: "CHIPS & CROWNED!",
      finisherFlavor: "Mandoline-sliced into royal purple kettle chips!",
      moveAnimKey: "purple_majesty_move",
      attackAnimKey: "purple_majesty_atk",
      specials: [
        {
          id: "starch_wave",
          name: "Starch Wave",
          cost: 25,
          damage: 15,
          knockbackX: 260,
          knockbackY: -140,
          kind: "projectile_wave",
          color: 13073919,
          description: "Launches a glowing violet starch projectile"
        },
        {
          id: "regal_slam",
          name: "Regal Slam",
          cost: 40,
          damage: 22,
          knockbackX: 250,
          knockbackY: -380,
          kind: "telekinetic_slam",
          color: 10309341,
          description: "Imperial leap and downward shock slam"
        },
        {
          id: "royal_decree",
          name: "Royal Decree",
          cost: 65,
          damage: 30,
          knockbackX: 350,
          knockbackY: -320,
          kind: "triple_pillars",
          color: 14723839,
          description: "Summons 3 cascading royal starch pillars"
        }
      ]
    },
    {
      id: "fingerling_ninja",
      name: "Fingerling Ninja",
      title: "Skewer Shinobi",
      archetype: "Speedster",
      accentColor: 3835647,
      accentHex: "#3a86ff",
      maxHp: 90,
      walkSpeed: 400,
      jumpVelocity: -720,
      punchDamage: 7,
      kickDamage: 10,
      punchRange: 104,
      kickRange: 122,
      targetHeightPx: 184,
      baseBodyHeightPx: 185,
      colliderW: 80,
      colliderH: 162,
      finisherDishFrame: 0,
      finisherTitle: "Julienne Blitz",
      finisherBanner: "JULIENNED!",
      finisherFlavor: "Hyper-sliced into crisp shoestring fries!",
      moveAnimKey: "fingerling_ninja_move",
      attackAnimKey: "fingerling_ninja_atk",
      specials: [
        {
          id: "rapid_multi_kick",
          name: "Rapid Multi-Kick",
          cost: 25,
          damage: 18,
          knockbackX: 280,
          knockbackY: -180,
          kind: "rapid_flurry",
          color: 3835647,
          description: "Lightning-fast 4-strike shinobi combo"
        },
        {
          id: "smoke_vanish",
          name: "Smoke-Steam Vanish",
          cost: 40,
          damage: 21,
          knockbackX: 310,
          knockbackY: -220,
          kind: "smoke_ambush",
          color: 9358054,
          description: "Teleports behind foe in a puff of steam"
        },
        {
          id: "skewer_barrage",
          name: "Skewer Barrage",
          cost: 65,
          damage: 28,
          knockbackX: 340,
          knockbackY: -200,
          kind: "multi_projectiles",
          color: 16711790,
          description: "Hurls 3 razor-sharp bamboo skewers"
        }
      ]
    },
    {
      id: "crispy_curly",
      name: "Crispy Curly",
      title: "Spiral Sizzler",
      archetype: "Trickster",
      accentColor: 16752412,
      accentHex: "#ff9f1c",
      maxHp: 96,
      walkSpeed: 345,
      jumpVelocity: -680,
      punchDamage: 8,
      kickDamage: 11,
      punchRange: 100,
      kickRange: 118,
      targetHeightPx: 194,
      baseBodyHeightPx: 260,
      colliderW: 86,
      colliderH: 172,
      finisherDishFrame: 0,
      finisherTitle: "Deep-Fryer Dunk",
      finisherBanner: "EXTRA CRISPY!",
      finisherFlavor: "Sizzled golden-brown in the fryer basket!",
      moveAnimKey: "crispy_curly_move",
      attackAnimKey: "crispy_curly_atk",
      specials: [
        {
          id: "spiral_boomerang",
          name: "Spiral Boomerang",
          cost: 25,
          damage: 16,
          knockbackX: 220,
          knockbackY: -140,
          kind: "boomerang",
          color: 16760681,
          description: "Throws a returning crispy spiral fry"
        },
        {
          id: "sizzle_spin",
          name: "Sizzle Spin",
          cost: 40,
          damage: 22,
          knockbackX: 320,
          knockbackY: -240,
          kind: "spin_cyclone",
          color: 16752412,
          description: "Advancing scorching curly-fry tornado"
        },
        {
          id: "fryer_barrage",
          name: "Fryer Barrage",
          cost: 65,
          damage: 29,
          knockbackX: 360,
          knockbackY: -250,
          kind: "multi_projectiles",
          color: 16733184,
          description: "Sprays a triple volley of sizzling spirals"
        }
      ]
    },
    {
      id: "boiled_sage",
      name: "Boiled Sage",
      title: "Broth Mystic",
      archetype: "Controller",
      accentColor: 3065014,
      accentHex: "#2ec4b6",
      maxHp: 104,
      walkSpeed: 295,
      jumpVelocity: -650,
      punchDamage: 8,
      kickDamage: 11,
      punchRange: 114,
      kickRange: 128,
      targetHeightPx: 196,
      baseBodyHeightPx: 307,
      colliderW: 90,
      colliderH: 176,
      finisherDishFrame: 1,
      finisherTitle: "Pressure Cooker",
      finisherBanner: "STEAMED & MASHED!",
      finisherFlavor: "Steamed fluffy with melting butter & gravy!",
      moveAnimKey: "boiled_sage_move",
      attackAnimKey: "boiled_sage_atk",
      specials: [
        {
          id: "steam_burst",
          name: "Steam Burst",
          cost: 25,
          damage: 17,
          knockbackX: 360,
          knockbackY: -240,
          kind: "steam_burst",
          color: 13366256,
          description: "360\xB0 scalding steam shockwave ring"
        },
        {
          id: "hot_water_geyser",
          name: "Hot-Water Geyser",
          cost: 40,
          damage: 23,
          knockbackX: 180,
          knockbackY: -450,
          kind: "geyser_trap",
          color: 3065014,
          description: "Erupts a boiling broth geyser under foe"
        },
        {
          id: "rolling_boil",
          name: "Rolling Boil",
          cost: 65,
          damage: 30,
          knockbackX: 340,
          knockbackY: -310,
          kind: "triple_pillars",
          color: 62932,
          description: "Cascading triple pillars of boiling broth"
        }
      ]
    },
    {
      id: "mashed_behemoth",
      name: "Mashed Behemoth",
      title: "Gravy Titan",
      archetype: "Grappler",
      accentColor: 11887901,
      accentHex: "#d4843e",
      maxHp: 128,
      walkSpeed: 235,
      jumpVelocity: -590,
      punchDamage: 11,
      kickDamage: 15,
      punchRange: 118,
      kickRange: 132,
      targetHeightPx: 214,
      baseBodyHeightPx: 244,
      colliderW: 108,
      colliderH: 192,
      finisherDishFrame: 1,
      finisherTitle: "Colossal Mash",
      finisherBanner: "MASHED!",
      finisherFlavor: "Pounded into creamy mashed potatoes & rich gravy!",
      moveAnimKey: "mashed_behemoth_move",
      attackAnimKey: "mashed_behemoth_atk",
      specials: [
        {
          id: "gravy_slam",
          name: "Gravy Slam",
          cost: 25,
          damage: 20,
          knockbackX: 320,
          knockbackY: -220,
          kind: "overhead_cleave",
          color: 11887901,
          description: "Crushing masher-club smash & splash"
        },
        {
          id: "tuber_toss",
          name: "Tuber Toss",
          cost: 40,
          damage: 26,
          knockbackX: 460,
          knockbackY: -360,
          kind: "grab_toss",
          color: 14711391,
          description: "Charges in to grab and hurl opponent across the pot"
        },
        {
          id: "colossal_mash",
          name: "Colossal Mash",
          cost: 65,
          damage: 35,
          knockbackX: 440,
          knockbackY: -320,
          kind: "lunge_strike",
          color: 16752412,
          description: "Unstoppable armored shoulder & club wrecking ball"
        }
      ]
    }
  ];
  function getFighterDef(id) {
    return FIGHTERS.find((f) => f.id === id) ?? FIGHTERS[0];
  }

  // src/animLoader.ts
  var FIGHTER_ANIMS = {
    russet_bruiser: {
      moveFile: "russet_bruiser_move_8x4.png",
      moveFrames: 28,
      atkFile: "russet_bruiser_atk_8x4.png",
      atkFrames: 27
    },
    sweet_spud: {
      moveFile: "sweet_spud_move_8x4.png",
      moveFrames: 29,
      atkFile: "sweet_spud_atk_8x4.png",
      atkFrames: 26
    },
    yukon_knight: {
      moveFile: "yukon_knight_move_8x4.png",
      moveFrames: 25,
      atkFile: "yukon_knight_atk_2x2.png",
      atkFrames: 4
    },
    purple_majesty: {
      moveFile: "purple_majesty_move_8x4.png",
      moveFrames: 28,
      atkFile: "purple_majesty_atk_2x2.png",
      atkFrames: 4
    },
    fingerling_ninja: {
      moveFile: "fingerling_ninja_move_8x4.png",
      moveFrames: 27,
      atkFile: "fingerling_ninja_atk_2x2.png",
      atkFrames: 4
    },
    crispy_curly: {
      moveFile: "crispy_curly_move_8x4.png",
      moveFrames: 29,
      atkFile: "crispy_curly_atk_2x2.png",
      atkFrames: 4
    },
    boiled_sage: {
      moveFile: "boiled_sage_move_8x4.png",
      moveFrames: 26,
      atkFile: "boiled_sage_atk_8x4.png",
      atkFrames: 26
    },
    mashed_behemoth: {
      moveFile: "mashed_behemoth_move_8x4.png",
      moveFrames: 27,
      atkFile: "mashed_behemoth_atk_8x4.png",
      atkFrames: 24
    }
  };
  function queueFighterAnimTextures(scene, id) {
    const f = getFighterDef(id);
    const meta = FIGHTER_ANIMS[id];
    if (!scene.textures.exists(f.moveAnimKey)) {
      scene.load.spritesheet(f.moveAnimKey, `assets/sprites/fighters/${meta.moveFile}`, {
        frameWidth: 512,
        frameHeight: 512,
        endFrame: meta.moveFrames - 1
      });
    }
    if (!scene.textures.exists(f.attackAnimKey)) {
      scene.load.spritesheet(f.attackAnimKey, `assets/sprites/fighters/${meta.atkFile}`, {
        frameWidth: 512,
        frameHeight: 512,
        endFrame: meta.atkFrames - 1
      });
    }
  }
  function ensureFighterAnimations(scene, id) {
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
        repeat: -1
      });
    }
    if (!scene.anims.exists(walkKey) && scene.textures.exists(f.moveAnimKey)) {
      const walkStart = Math.min(8, meta.moveFrames - 1);
      const walkEnd = Math.min(23, meta.moveFrames - 1);
      scene.anims.create({
        key: walkKey,
        frames: scene.anims.generateFrameNumbers(f.moveAnimKey, {
          start: walkStart,
          end: Math.max(walkStart, walkEnd)
        }),
        frameRate: 13,
        repeat: -1
      });
    }
    if (!scene.anims.exists(punchKey) && scene.textures.exists(f.attackAnimKey)) {
      if (meta.atkFrames <= 4) {
        scene.anims.create({
          key: punchKey,
          frames: scene.anims.generateFrameNumbers(f.attackAnimKey, { frames: [0, 1, 0] }),
          frameRate: 10,
          repeat: 0
        });
      } else {
        const mid = Math.max(4, Math.floor(meta.atkFrames * 0.45));
        const frames = [];
        for (let i = 0; i <= mid; i += 2) frames.push(i);
        scene.anims.create({
          key: punchKey,
          frames: scene.anims.generateFrameNumbers(f.attackAnimKey, { frames }),
          frameRate: 16,
          repeat: 0
        });
      }
    }
    if (!scene.anims.exists(kickKey) && scene.textures.exists(f.attackAnimKey)) {
      if (meta.atkFrames <= 4) {
        scene.anims.create({
          key: kickKey,
          frames: scene.anims.generateFrameNumbers(f.attackAnimKey, { frames: [2, 3, 2] }),
          frameRate: 10,
          repeat: 0
        });
      } else {
        const start = Math.floor(meta.atkFrames * 0.42);
        const end = meta.atkFrames - 1;
        const frames = [];
        for (let i = start; i <= end; i += 2) frames.push(i);
        scene.anims.create({
          key: kickKey,
          frames: scene.anims.generateFrameNumbers(f.attackAnimKey, { frames }),
          frameRate: 15,
          repeat: 0
        });
      }
    }
  }

  // src/platform.ts
  var memoryStore = /* @__PURE__ */ new Map();
  var DEFAULT_RECORDS = {
    wins: 0,
    matchesPlayed: 0,
    finishersLanded: 0,
    bestCombo: 0
  };
  async function loadRecords() {
    const storage = window.pillowfort?.storage;
    try {
      if (storage) {
        const raw = await Promise.race([
          storage.get("tuber_records"),
          new Promise((resolve) => setTimeout(() => resolve(null), 400))
        ]);
        if (raw && typeof raw === "object") {
          return {
            wins: Number.isFinite(raw.wins) ? Number(raw.wins) : 0,
            matchesPlayed: Number.isFinite(raw.matchesPlayed) ? Number(raw.matchesPlayed) : 0,
            finishersLanded: Number.isFinite(raw.finishersLanded) ? Number(raw.finishersLanded) : 0,
            bestCombo: Number.isFinite(raw.bestCombo) ? Number(raw.bestCombo) : 0
          };
        }
        return { ...DEFAULT_RECORDS };
      }
    } catch {
    }
    try {
      const rawStr = window.localStorage.getItem("tuber_records");
      if (rawStr) {
        const parsed = JSON.parse(rawStr);
        return {
          wins: Number.isFinite(parsed.wins) ? Number(parsed.wins) : 0,
          matchesPlayed: Number.isFinite(parsed.matchesPlayed) ? Number(parsed.matchesPlayed) : 0,
          finishersLanded: Number.isFinite(parsed.finishersLanded) ? Number(parsed.finishersLanded) : 0,
          bestCombo: Number.isFinite(parsed.bestCombo) ? Number(parsed.bestCombo) : 0
        };
      }
    } catch {
      const mem = memoryStore.get("tuber_records");
      if (mem) return { ...mem };
    }
    return { ...DEFAULT_RECORDS };
  }
  async function saveRecords(records) {
    memoryStore.set("tuber_records", { ...records });
    const storage = window.pillowfort?.storage;
    try {
      if (storage) {
        await storage.set("tuber_records", records);
        return;
      }
    } catch {
    }
    try {
      window.localStorage.setItem("tuber_records", JSON.stringify(records));
    } catch {
    }
  }
  function setTouchGamepad(controls) {
    try {
      window.pillowfort?.gamepad?.setControls(controls);
    } catch {
    }
  }

  // src/scenes/BootScene.ts
  var BootScene = class extends import_phaser.default.Scene {
    constructor() {
      super({ key: "BootScene" });
    }
    init() {
      setTouchGamepad(null);
    }
    preload() {
      const { width, height } = this.scale;
      const cx = width * 0.5;
      const cy = height * 0.5;
      this.add.rectangle(cx, cy, width, height, 1707784);
      const title = this.add.text(cx, cy - 48, "TUBER TOURNAMENT", {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: "48px",
        color: "#ffbe0b",
        stroke: "#2b1205",
        strokeThickness: 8
      }).setOrigin(0.5);
      this.add.rectangle(cx, cy + 16, 420, 24, 3874832).setStrokeStyle(3, 16032353);
      const barFill = this.add.rectangle(cx - 204, cy + 16, 4, 16, 16743168).setOrigin(0, 0.5);
      const statusText = this.add.text(cx, cy + 56, "HEATING THE BROTH...", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "18px",
        color: "#ffe8c2"
      }).setOrigin(0.5);
      this.load.on("progress", (val) => {
        barFill.width = Math.max(8, 408 * val);
        title.setScale(1 + Math.sin(val * Math.PI) * 0.03);
      });
      this.load.on("complete", () => {
        statusText.setText("READY TO BOIL!");
      });
      this.load.image("kitchen_pot_arena", "assets/backgrounds/kitchen_pot_arena.png");
      this.load.spritesheet("finished_dishes", "assets/sprites/props/finished_dishes_4x1.png", {
        frameWidth: 512,
        frameHeight: 512,
        endFrame: 3
      });
      for (const f of FIGHTERS) {
        this.load.image(f.id, `assets/sprites/fighters/${f.id}.png`);
      }
      queueFighterAnimTextures(this, "russet_bruiser");
      queueFighterAnimTextures(this, "sweet_spud");
      this.load.audio("bgm_arena", "assets/audio/bgm_arena.mp3");
      const audioKeys = [
        "sfx_punch.wav",
        "sfx_kick.wav",
        "sfx_heavy.wav",
        "sfx_block.wav",
        "sfx_special.wav",
        "sfx_ko.wav",
        "sfx_finisher.wav",
        "sfx_round_start.wav",
        "sfx_ui_hover.wav",
        "sfx_ui_select.wav",
        "sfx_jump.wav",
        "sfx_dash.wav",
        "vo_round1.mp3",
        "vo_round2.mp3",
        "vo_final.mp3",
        "vo_finish.mp3",
        "vo_mashed.mp3",
        "vo_ko.mp3"
      ];
      for (const file of audioKeys) {
        const key = file.replace(/\.(wav|mp3)$/, "");
        this.load.audio(key, `assets/audio/${file}`);
      }
    }
    create() {
      if (!this.textures.exists("spark_dot")) {
        const g = this.make.graphics({ x: 0, y: 0 }, false);
        g.fillStyle(16777215, 1);
        g.fillCircle(12, 12, 10);
        g.generateTexture("spark_dot", 24, 24);
        g.destroy();
      }
      if (!this.textures.exists("steam_puff")) {
        const g = this.make.graphics({ x: 0, y: 0 }, false);
        g.fillStyle(16777215, 0.45);
        g.fillCircle(24, 24, 22);
        g.fillStyle(16777215, 0.25);
        g.fillCircle(24, 24, 14);
        g.generateTexture("steam_puff", 48, 48);
        g.destroy();
      }
      if (!this.textures.exists("grease_drop")) {
        const g = this.make.graphics({ x: 0, y: 0 }, false);
        g.fillStyle(16760331, 1);
        g.fillCircle(10, 10, 8);
        g.lineStyle(2, 8138002, 1);
        g.strokeCircle(10, 10, 8);
        g.generateTexture("grease_drop", 20, 20);
        g.destroy();
      }
      ensureFighterAnimations(this, "russet_bruiser");
      ensureFighterAnimations(this, "sweet_spud");
      if (document.fonts && document.fonts.ready) {
        Promise.race([
          document.fonts.ready,
          new Promise((resolve) => setTimeout(resolve, 180))
        ]).then(() => {
          this.scene.start("TitleScene");
        });
      } else {
        this.scene.start("TitleScene");
      }
    }
  };

  // src/scenes/TitleScene.ts
  var import_phaser3 = __toESM(require_phaser_global_shim());

  // src/audio.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());
  var SoundController = class {
    bgm = null;
    muted = false;
    unlocked = false;
    unlockAndStartMusic(scene) {
      if (this.muted) return;
      this.unlocked = true;
      try {
        if (scene.sound instanceof import_phaser2.default.Sound.WebAudioSoundManager) {
          const ctx = scene.sound.context;
          if (ctx && ctx.state === "suspended") {
            void ctx.resume();
          }
        }
        if (!this.bgm && scene.cache.audio.exists("bgm_arena")) {
          this.bgm = scene.sound.add("bgm_arena", {
            loop: true,
            volume: 0.28
          });
          this.bgm.play();
        } else if (this.bgm && !this.bgm.isPlaying) {
          this.bgm.play();
        }
      } catch {
      }
    }
    play(scene, key, volume = 0.65, rate = 1) {
      if (this.muted || !this.unlocked) return;
      try {
        if (scene.cache.audio.exists(key)) {
          scene.sound.play(key, { volume, rate });
        }
      } catch {
      }
    }
    setMuted(muted, scene) {
      this.muted = muted;
      try {
        scene.sound.mute = muted;
      } catch {
      }
    }
    isMuted() {
      return this.muted;
    }
    toggleMute(scene) {
      this.setMuted(!this.muted, scene);
      return this.muted;
    }
  };
  var AudioCtrl = new SoundController();

  // src/scenes/TitleScene.ts
  var TitleScene = class extends import_phaser3.default.Scene {
    _starting = false;
    controlsModal = null;
    records = {
      wins: 0,
      matchesPlayed: 0,
      finishersLanded: 0,
      bestCombo: 0
    };
    recordsText = null;
    muteBtnText = null;
    constructor() {
      super({ key: "TitleScene" });
    }
    init() {
      this._starting = false;
      this.controlsModal = null;
      setTouchGamepad(null);
    }
    create() {
      const { width, height } = this.scale;
      const cx = width * 0.5;
      const cy = height * 0.5;
      const bg = this.add.image(cx, cy, "kitchen_pot_arena");
      const bgScale = Math.max(width / bg.width, height / bg.height);
      bg.setScale(bgScale);
      this.add.rectangle(cx, cy, width, height, 1706242, 0.32);
      this.add.particles(0, 0, "steam_puff", {
        x: { min: 100, max: width - 100 },
        y: height * 0.72,
        speedY: { min: -70, max: -30 },
        speedX: { min: -18, max: 18 },
        scale: { start: 0.4, end: 1.5 },
        alpha: { start: 0.35, end: 0 },
        lifespan: 3400,
        frequency: 220
      });
      this.add.particles(0, 0, "grease_drop", {
        x: { min: 140, max: width - 140 },
        y: height * 0.78,
        speedY: { min: -90, max: -40 },
        scale: { start: 0.35, end: 0.1 },
        alpha: { start: 0.85, end: 0 },
        lifespan: 1300,
        frequency: 360
      });
      const floorY = height * 0.85;
      const leftChamp = this.add.sprite(width * 0.22, floorY, FIGHTERS[0].moveAnimKey, 0).setOrigin(0.5, 1).setScale(0.48);
      leftChamp.play(`${FIGHTERS[0].id}_idle`);
      const rightChamp = this.add.sprite(width * 0.78, floorY, FIGHTERS[1].moveAnimKey, 0).setOrigin(0.5, 1).setScale(0.48).setFlipX(true);
      rightChamp.play(`${FIGHTERS[1].id}_idle`);
      const badge = this.add.text(cx, Math.max(42, height * 0.11), "8 CHAMPIONS  \u2022  SIGNATURE SPECIALS  \u2022  CULINARY FINISHERS", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "15px",
        color: "#ffe599",
        backgroundColor: "#3a1608",
        padding: { x: 16, y: 6 }
      }).setOrigin(0.5);
      badge.setDepth(5);
      const titleShadow = this.add.text(cx + 5, height * 0.24 + 5, "TUBER TOURNAMENT", {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: `${Math.round(Math.min(88, width * 0.082))}px`,
        color: "#2b0900"
      }).setOrigin(0.5).setDepth(5);
      const titleText = this.add.text(cx, height * 0.24, "TUBER TOURNAMENT", {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: `${Math.round(Math.min(88, width * 0.082))}px`,
        color: "#ffbe0b",
        stroke: "#5a1807",
        strokeThickness: 12
      }).setOrigin(0.5).setDepth(6);
      this.tweens.add({
        targets: [titleText, titleShadow],
        scaleX: 1.03,
        scaleY: 1.03,
        duration: 1300,
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut"
      });
      this.add.text(cx, height * 0.345, "BRAWL IN THE BUBBLING POT FOR CULINARY SUPREMACY!", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "20px",
        color: "#fff3d1",
        stroke: "#2b1205",
        strokeThickness: 5
      }).setOrigin(0.5).setDepth(6);
      const btnY1 = height * 0.49;
      const btnY2 = height * 0.6;
      const btnY3 = height * 0.7;
      this.createMenuButton(cx, btnY1, 310, 62, "1P VS CPU", 16743168, 16760331, () => {
        this.startSelect("1p_ai");
      });
      this.createMenuButton(cx, btnY2, 310, 56, "2P LOCAL VERSUS", 3065014, 10221311, () => {
        this.startSelect("2p_local");
      });
      this.createMenuButton(cx, btnY3, 220, 44, "CONTROLS", 6041624, 16032353, () => {
        AudioCtrl.unlockAndStartMusic(this);
        AudioCtrl.play(this, "sfx_ui_select", 0.6);
        this.toggleControlsModal();
      });
      this.recordsText = this.add.text(cx, height - 34, "WINS: 0   \u2022   FINISHERS: 0   \u2022   BEST COMBO: 0", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "15px",
        color: "#ffd166",
        backgroundColor: "#261107",
        padding: { x: 18, y: 7 }
      }).setOrigin(0.5).setDepth(8);
      this.muteBtnText = this.add.text(width - 24, 22, AudioCtrl.isMuted() ? "SOUND: OFF" : "SOUND: ON", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "14px",
        color: "#ffe8c2",
        backgroundColor: "#3a1a0a",
        padding: { x: 12, y: 7 }
      }).setOrigin(1, 0).setDepth(10).setInteractive({ useHandCursor: true });
      this.muteBtnText.on("pointerdown", () => {
        AudioCtrl.unlockAndStartMusic(this);
        const muted = AudioCtrl.toggleMute(this);
        this.muteBtnText?.setText(muted ? "SOUND: OFF" : "SOUND: ON");
      });
      this.input.keyboard?.on("keydown-ENTER", () => this.startSelect("1p_ai"));
      this.input.keyboard?.on("keydown-SPACE", () => this.startSelect("1p_ai"));
      loadRecords().then((rec) => {
        if (!this.scene.isActive("TitleScene")) return;
        this.records = rec;
        this.recordsText?.setText(
          `WINS: ${rec.wins}   \u2022   FINISHERS: ${rec.finishersLanded}   \u2022   BEST COMBO: ${rec.bestCombo}`
        );
      });
      this.syncDebugHandle();
    }
    createMenuButton(x, y, w, h, label, fillColor, borderColor, onClick) {
      const container = this.add.container(x, y).setDepth(7);
      const bg = this.add.rectangle(0, 0, w, h, fillColor, 0.96).setStrokeStyle(4, borderColor);
      const inner = this.add.rectangle(0, -h * 0.25, w - 12, h * 0.35, 16777215, 0.14);
      const text = this.add.text(0, 2, label, {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: `${Math.round(h * 0.56)}px`,
        color: "#fff8e7",
        stroke: "#2b0d00",
        strokeThickness: 6,
        letterSpacing: 1
      }).setOrigin(0.5);
      container.add([bg, inner, text]);
      bg.setInteractive({ useHandCursor: true });
      bg.on("pointerover", () => {
        AudioCtrl.play(this, "sfx_ui_hover", 0.4);
        this.tweens.add({ targets: container, scaleX: 1.05, scaleY: 1.05, duration: 90 });
      });
      bg.on("pointerout", () => {
        this.tweens.add({ targets: container, scaleX: 1, scaleY: 1, duration: 90 });
      });
      bg.on("pointerdown", () => {
        onClick();
      });
      return container;
    }
    toggleControlsModal() {
      if (this.controlsModal) {
        this.controlsModal.destroy();
        this.controlsModal = null;
        return;
      }
      const { width, height } = this.scale;
      const cx = width * 0.5;
      const cy = height * 0.5;
      const modal = this.add.container(cx, cy).setDepth(30);
      const blocker = this.add.rectangle(0, 0, width, height, 0, 0.65).setInteractive();
      const panel = this.add.rectangle(0, 0, Math.min(720, width - 48), 400, 2494984, 0.98).setStrokeStyle(4, 16760331);
      const heading = this.add.text(0, -155, "TOURNAMENT CONTROLS", {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: "40px",
        color: "#ffbe0b",
        stroke: "#1a0902",
        strokeThickness: 6
      }).setOrigin(0.5);
      const p1Text = this.add.text(
        -165,
        -105,
        "PLAYER 1 (KEYBOARD)\n\nMove:  A / D\nJump:  W\nCrouch:  S\nPunch:  J\nKick:  K\nBlock:  L (or hold Back)\nSpecial 1 / 2 / 3:  U / I / O",
        {
          fontFamily: "VarelaRound, sans-serif",
          fontSize: "16px",
          color: "#ffe8c2",
          lineSpacing: 6,
          align: "center"
        }
      ).setOrigin(0.5, 0);
      const p2Text = this.add.text(
        165,
        -105,
        "PLAYER 2 (LOCAL VS)\n\nMove:  Left / Right\nJump:  Up\nCrouch:  Down\nPunch:  M (or Numpad 1)\nKick:  , (or Numpad 2)\nBlock:  . (or Numpad 3)\nSpecials:  N / / / Enter",
        {
          fontFamily: "VarelaRound, sans-serif",
          fontSize: "16px",
          color: "#bde0fe",
          lineSpacing: 6,
          align: "center"
        }
      ).setOrigin(0.5, 0);
      const tip = this.add.text(
        0,
        122,
        'COMBO TIP: Chain Punch -> Kick -> Special to rack up huge Starch Combos!\nOn the final round KO, hit any Special when "FINISH THE DISH!" appears!',
        {
          fontFamily: "VarelaRound, sans-serif",
          fontSize: "14px",
          color: "#ffd166",
          align: "center"
        }
      ).setOrigin(0.5);
      const closeBtn = this.add.text(0, 168, "CLOSE", {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: "26px",
        color: "#fff8e7",
        backgroundColor: "#e63946",
        padding: { x: 24, y: 6 }
      }).setOrigin(0.5).setInteractive({ useHandCursor: true });
      closeBtn.on("pointerdown", () => this.toggleControlsModal());
      blocker.on("pointerdown", () => this.toggleControlsModal());
      modal.add([blocker, panel, heading, p1Text, p2Text, tip, closeBtn]);
      this.controlsModal = modal;
    }
    startSelect(mode) {
      if (this._starting) return;
      this._starting = true;
      AudioCtrl.unlockAndStartMusic(this);
      AudioCtrl.play(this, "sfx_ui_select", 0.7);
      this.scene.start("SelectScene", { mode });
    }
    syncDebugHandle() {
      window.game = {
        state: {
          screen: "title",
          mode: "1p_ai",
          round: 0,
          timer: 99,
          phase: "title",
          score: this.records.wins,
          lives: 2,
          finisherWindow: false,
          winner: null,
          player: null,
          opponent: null
        },
        sim: (seconds) => {
          const steps = Math.max(1, Math.round(seconds / 0.016));
          for (let i = 0; i < steps; i++) {
            this.game.loop.tick();
          }
        },
        pause: () => this.scene.pause(),
        resume: () => this.scene.resume()
      };
    }
  };

  // src/scenes/SelectScene.ts
  var import_phaser4 = __toESM(require_phaser_global_shim());
  var SelectScene = class extends import_phaser4.default.Scene {
    mode = "1p_ai";
    p1Idx = 0;
    p2Idx = 1;
    pickingSlot = "p1";
    _starting = false;
    p1PreviewSprite;
    p2PreviewSprite;
    p1NameText;
    p2NameText;
    p1DetailsText;
    p2DetailsText;
    slotHintText;
    cardBorders = [];
    cardBadges = [];
    constructor() {
      super({ key: "SelectScene" });
    }
    init(data) {
      this.mode = data?.mode ?? "1p_ai";
      this.p1Idx = 0;
      this.p2Idx = 1;
      this.pickingSlot = "p1";
      this._starting = false;
      this.cardBorders = [];
      this.cardBadges = [];
      setTouchGamepad(null);
    }
    create() {
      const { width, height } = this.scale;
      const cx = width * 0.5;
      const cy = height * 0.5;
      const bg = this.add.image(cx, cy, "kitchen_pot_arena");
      bg.setScale(Math.max(width / bg.width, height / bg.height));
      this.add.rectangle(cx, cy, width, height, 1444356, 0.72);
      this.add.text(cx, 32, "SELECT YOUR CHAMPION", {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: "46px",
        color: "#ffbe0b",
        stroke: "#2b0d00",
        strokeThickness: 8
      }).setOrigin(0.5);
      const modeBadge = this.mode === "1p_ai" ? "MODE: 1P VS CPU" : "MODE: 2P LOCAL VERSUS";
      this.add.text(width - 22, 22, modeBadge, {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "14px",
        color: "#ffe8c2",
        backgroundColor: "#3a1a0a",
        padding: { x: 12, y: 6 }
      }).setOrigin(1, 0);
      const backBtn = this.add.text(22, 22, "< BACK", {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: "24px",
        color: "#ffe8c2",
        backgroundColor: "#5c260e",
        padding: { x: 14, y: 6 }
      }).setInteractive({ useHandCursor: true });
      backBtn.on("pointerdown", () => {
        AudioCtrl.play(this, "sfx_ui_select", 0.5);
        this.scene.start("TitleScene");
      });
      this.slotHintText = this.add.text(cx, 74, "", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "16px",
        color: "#ffd166",
        backgroundColor: "#3a1608",
        padding: { x: 16, y: 5 }
      }).setOrigin(0.5).setInteractive({ useHandCursor: true });
      this.slotHintText.on("pointerdown", () => {
        this.pickingSlot = this.pickingSlot === "p1" ? "p2" : "p1";
        AudioCtrl.play(this, "sfx_ui_hover", 0.5);
        this.refreshSelectionUI();
      });
      const panelW = Math.min(275, Math.floor(width * 0.22));
      const panelH = Math.min(430, height - 180);
      const panelY = height * 0.49;
      const p1PanelX = Math.max(panelW * 0.5 + 18, width * 0.135);
      const p2PanelX = Math.min(width - panelW * 0.5 - 18, width * 0.865);
      this.add.rectangle(p1PanelX, panelY, panelW, panelH, 2494984, 0.92).setStrokeStyle(3, 16743168);
      this.add.rectangle(p2PanelX, panelY, panelW, panelH, 2494984, 0.92).setStrokeStyle(3, 3835647);
      this.add.text(p1PanelX, panelY - panelH * 0.5 + 16, "PLAYER 1", {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: "22px",
        color: "#ff9f1c"
      }).setOrigin(0.5, 0).setInteractive({ useHandCursor: true }).on("pointerdown", () => {
        this.pickingSlot = "p1";
        this.refreshSelectionUI();
      });
      this.add.text(p2PanelX, panelY - panelH * 0.5 + 16, this.mode === "1p_ai" ? "CPU CHALLENGER" : "PLAYER 2", {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: "22px",
        color: "#4ea8de"
      }).setOrigin(0.5, 0).setInteractive({ useHandCursor: true }).on("pointerdown", () => {
        this.pickingSlot = "p2";
        this.refreshSelectionUI();
      });
      this.p1PreviewSprite = this.add.sprite(p1PanelX, panelY - 20, FIGHTERS[0].id).setScale(0.36);
      this.p2PreviewSprite = this.add.sprite(p2PanelX, panelY - 20, FIGHTERS[1].id).setScale(0.36).setFlipX(true);
      this.tweens.add({
        targets: [this.p1PreviewSprite, this.p2PreviewSprite],
        y: panelY - 26,
        duration: 650,
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut"
      });
      this.p1NameText = this.add.text(p1PanelX, panelY + 58, "", {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: "28px",
        color: "#fff8e7",
        stroke: "#1a0902",
        strokeThickness: 5
      }).setOrigin(0.5);
      this.p2NameText = this.add.text(p2PanelX, panelY + 58, "", {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: "28px",
        color: "#fff8e7",
        stroke: "#1a0902",
        strokeThickness: 5
      }).setOrigin(0.5);
      this.p1DetailsText = this.add.text(p1PanelX, panelY + 84, "", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "12px",
        color: "#ffe8c2",
        align: "center",
        wordWrap: { width: panelW - 22 },
        lineSpacing: 4
      }).setOrigin(0.5, 0);
      this.p2DetailsText = this.add.text(p2PanelX, panelY + 84, "", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "12px",
        color: "#bde0fe",
        align: "center",
        wordWrap: { width: panelW - 22 },
        lineSpacing: 4
      }).setOrigin(0.5, 0);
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
        const cardBg = this.add.rectangle(x, y, cardW, cardH, 3283211, 0.95).setStrokeStyle(3, 9063204);
        const portrait = this.add.image(x, y - 16, f.id);
        const maxDim = Math.min(cardW - 18, cardH - 54);
        portrait.setScale(Math.min(maxDim / portrait.width, maxDim / portrait.height));
        const namePlate = this.add.rectangle(x, y + cardH * 0.5 - 20, cardW - 6, 36, 1706756, 0.88);
        const nameLbl = this.add.text(x, y + cardH * 0.5 - 20, f.name.toUpperCase(), {
          fontFamily: "Bangers, Impact, sans-serif",
          fontSize: cardW < 115 ? "13px" : "16px",
          color: "#fff8e7",
          align: "center",
          wordWrap: { width: cardW - 10 }
        }).setOrigin(0.5);
        const badge = this.add.text(x - cardW * 0.5 + 6, y - cardH * 0.5 + 4, "", {
          fontFamily: "Bangers, Impact, sans-serif",
          fontSize: "15px",
          color: "#ffffff",
          backgroundColor: "#ff7b00",
          padding: { x: 6, y: 2 }
        }).setVisible(false);
        this.cardBorders.push(cardBg);
        this.cardBadges.push(badge);
        cardBg.setInteractive({ useHandCursor: true });
        cardBg.on("pointerover", () => {
          AudioCtrl.play(this, "sfx_ui_hover", 0.35);
        });
        cardBg.on("pointerdown", () => {
          AudioCtrl.unlockAndStartMusic(this);
          AudioCtrl.play(this, "sfx_ui_select", 0.65);
          if (this.pickingSlot === "p1") {
            this.p1Idx = idx;
            if (this.mode === "1p_ai") {
              this.pickingSlot = "p2";
            } else {
              this.pickingSlot = "p2";
            }
          } else {
            this.p2Idx = idx;
          }
          this.refreshSelectionUI();
        });
        void namePlate;
        void nameLbl;
      });
      const btnY = height - 48;
      const randBtn = this.add.rectangle(cx - 170, btnY, 200, 48, 6041624, 0.96).setStrokeStyle(3, 16032353).setInteractive({ useHandCursor: true });
      this.add.text(cx - 170, btnY, "RANDOM MATCHUP", {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: "22px",
        color: "#ffe8c2"
      }).setOrigin(0.5);
      randBtn.on("pointerdown", () => {
        AudioCtrl.play(this, "sfx_ui_select", 0.6);
        this.p1Idx = import_phaser4.default.Math.Between(0, FIGHTERS.length - 1);
        this.p2Idx = (this.p1Idx + import_phaser4.default.Math.Between(1, FIGHTERS.length - 1)) % FIGHTERS.length;
        this.refreshSelectionUI();
      });
      const fightBtn = this.add.rectangle(cx + 115, btnY, 260, 56, 15087942, 0.98).setStrokeStyle(4, 16760331).setInteractive({ useHandCursor: true });
      this.add.text(cx + 115, btnY + 1, "BOIL & FIGHT!", {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: "32px",
        color: "#fff8e7",
        stroke: "#2b0d00",
        strokeThickness: 6
      }).setOrigin(0.5);
      fightBtn.on("pointerover", () => fightBtn.setScale(1.04));
      fightBtn.on("pointerout", () => fightBtn.setScale(1));
      fightBtn.on("pointerdown", () => this.launchMatch());
      this.input.keyboard?.on("keydown-ENTER", () => this.launchMatch());
      this.input.keyboard?.on("keydown-SPACE", () => this.launchMatch());
      this.refreshSelectionUI();
      this.syncDebugHandle();
    }
    formatFighterDetails(f) {
      const spdStars = f.walkSpeed >= 360 ? "\u2605\u2605\u2605\u2605\u2605" : f.walkSpeed >= 300 ? "\u2605\u2605\u2605\u2605" : "\u2605\u2605\u2605";
      const pwrStars = f.punchDamage >= 10 ? "\u2605\u2605\u2605\u2605\u2605" : f.punchDamage >= 8 ? "\u2605\u2605\u2605\u2605" : "\u2605\u2605\u2605";
      return [
        `${f.archetype}  |  HP: ${f.maxHp}`,
        `SPD: ${spdStars}  PWR: ${pwrStars}`,
        `SPECIALS:`,
        `\u2022 ${f.specials[0].name} (${f.specials[0].cost})`,
        `\u2022 ${f.specials[1].name} (${f.specials[1].cost})`,
        `\u2022 ${f.specials[2].name} (${f.specials[2].cost})`
      ].join("\n");
    }
    refreshSelectionUI() {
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
      const slotLabel = this.pickingSlot === "p1" ? "PICKING: PLAYER 1  (Click a card or tap here to switch to P2/CPU)" : `PICKING: ${this.mode === "1p_ai" ? "CPU CHALLENGER" : "PLAYER 2"}  (Click a card or tap here to switch to P1)`;
      this.slotHintText.setText(slotLabel);
      this.cardBorders.forEach((border, idx) => {
        const badge = this.cardBadges[idx];
        if (idx === this.p1Idx && idx === this.p2Idx) {
          border.setStrokeStyle(4, 16760331);
          badge.setText("P1 & P2").setBackgroundColor("#9d4edd").setVisible(true);
        } else if (idx === this.p1Idx) {
          border.setStrokeStyle(4, 16743168);
          badge.setText("P1").setBackgroundColor("#ff7b00").setVisible(true);
        } else if (idx === this.p2Idx) {
          border.setStrokeStyle(4, 3835647);
          badge.setText(this.mode === "1p_ai" ? "CPU" : "P2").setBackgroundColor("#3a86ff").setVisible(true);
        } else {
          border.setStrokeStyle(3, 9063204);
          badge.setVisible(false);
        }
      });
    }
    launchMatch() {
      if (this._starting) return;
      this._starting = true;
      AudioCtrl.unlockAndStartMusic(this);
      AudioCtrl.play(this, "sfx_round_start", 0.75);
      this.scene.start("BattleScene", {
        mode: this.mode,
        p1Id: FIGHTERS[this.p1Idx].id,
        p2Id: FIGHTERS[this.p2Idx].id
      });
    }
    syncDebugHandle() {
      window.game = {
        state: {
          screen: "select",
          mode: this.mode,
          round: 0,
          timer: 99,
          phase: "select",
          score: 0,
          lives: 2,
          finisherWindow: false,
          winner: null,
          player: null,
          opponent: null
        },
        sim: (seconds) => {
          const steps = Math.max(1, Math.round(seconds / 0.016));
          for (let i = 0; i < steps; i++) {
            this.game.loop.tick();
          }
        },
        pause: () => this.scene.pause(),
        resume: () => this.scene.resume()
      };
    }
  };

  // src/scenes/BattleScene.ts
  var import_phaser6 = __toESM(require_phaser_global_shim());

  // src/fighter.ts
  var import_phaser5 = __toESM(require_phaser_global_shim());
  var WORLD_W = 1280;
  var WORLD_H = 720;
  var FLOOR_Y = 618;
  var ARENA_LEFT = 95;
  var ARENA_RIGHT = 1185;
  var GRAVITY = 1650;
  var MOVE_CELL_H = 300;
  var Fighter = class {
    slot;
    def;
    sprite;
    shadow;
    x;
    y;
    vx = 0;
    vy = 0;
    facing;
    hp;
    maxHp;
    meter = 30;
    roundsWon = 0;
    state = "idle";
    stateTimer = 0;
    stunTimer = 0;
    comboCount = 0;
    comboResetTimer = 0;
    blocking = false;
    grounded = true;
    currentSpecial = null;
    attackHasHit = false;
    attackCanCancel = false;
    queuedFollowup = null;
    multiHitStage = 0;
    armored = false;
    baseScale;
    yVisualOffset = 0;
    flashTimer = 0;
    blockHeld = false;
    constructor(scene, parentContainer, slot, def, startX) {
      this.slot = slot;
      this.def = def;
      this.x = startX;
      this.y = FLOOR_Y;
      this.facing = slot === "p1" ? 1 : -1;
      this.hp = def.maxHp;
      this.maxHp = def.maxHp;
      this.baseScale = def.targetHeightPx / MOVE_CELL_H;
      if (def.id === "purple_majesty") {
        this.yVisualOffset = 82;
      }
      this.shadow = scene.add.ellipse(this.x, FLOOR_Y + 4, def.colliderW * 1.15, 22, 590592, 0.45);
      this.sprite = scene.add.sprite(this.x, this.y + this.yVisualOffset, def.moveAnimKey, 0).setOrigin(0.5, 1).setScale(this.baseScale).setFlipX(this.facing === -1);
      parentContainer.add([this.shadow, this.sprite]);
      this.sprite.play(`${def.id}_idle`);
    }
    resetForRound(startX) {
      this.x = startX;
      this.y = FLOOR_Y;
      this.vx = 0;
      this.vy = 0;
      this.facing = this.slot === "p1" ? 1 : -1;
      this.hp = this.maxHp;
      this.meter = Math.max(this.meter, 30);
      this.state = "idle";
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
      this.sprite.clearTint().setTintMode(import_phaser5.default.TintModes.MULTIPLY);
      this.sprite.setScale(this.baseScale);
      this.sprite.setAngle(0);
      this.sprite.setAlpha(1);
      this.sprite.play(`${this.def.id}_idle`, true);
      this.syncVisuals();
    }
    isBusy() {
      return this.state === "punch" || this.state === "kick" || this.state === "special" || this.state === "hitstun" || this.state === "knockdown" || this.state === "dizzy" || this.state === "finished" || this.state === "victory";
    }
    update(dt, input, opponent, canAct, onAttackActive, onSpecialExecute, onJumpSfx) {
      if (canAct && this.state !== "knockdown" && this.state !== "dizzy" && this.state !== "finished") {
        this.meter = Math.min(100, this.meter + dt * 2.4);
      }
      if (this.comboResetTimer > 0) {
        this.comboResetTimer -= dt;
        if (this.comboResetTimer <= 0 && this.state !== "hitstun") {
          this.comboCount = 0;
        }
      }
      if (this.flashTimer > 0) {
        this.flashTimer -= dt;
        if (this.flashTimer <= 0) {
          this.sprite.clearTint().setTintMode(import_phaser5.default.TintModes.MULTIPLY);
        }
      }
      if (this.grounded && (this.state === "idle" || this.state === "walk" || this.state === "crouch" || this.state === "block")) {
        if (Math.abs(opponent.x - this.x) > 8) {
          this.facing = opponent.x >= this.x ? 1 : -1;
        }
      }
      if (this.state === "hitstun") {
        this.stunTimer -= dt;
        this.vx *= Math.pow(0.08, dt);
        if (this.stunTimer <= 0 && this.grounded) {
          this.state = "idle";
          this.comboCount = 0;
          this.sprite.play(`${this.def.id}_idle`, true);
        }
      } else if (this.state === "knockdown") {
        this.vx *= Math.pow(0.15, dt);
      } else if (this.state === "dizzy") {
        this.vx = 0;
        this.sprite.setAngle(Math.sin(performance.now() * 0.012) * 7);
      } else if (this.state === "finished" || this.state === "victory") {
        this.vx = 0;
      } else if (this.state === "punch" || this.state === "kick") {
        this.stateTimer += dt;
        this.vx *= Math.pow(0.05, dt);
        const isPunch = this.state === "punch";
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
            label: isPunch ? "JAB!" : "KICK!"
          });
        }
        if (this.stateTimer >= cancelTime) {
          this.attackCanCancel = true;
        }
        if (canAct) {
          if (isPunch && input.kickJustPressed) {
            this.queuedFollowup = "kick";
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
          if (next === "kick") {
            this.startKick();
            return;
          } else {
            this.startSpecial(next, onSpecialExecute);
            return;
          }
        }
        if (this.stateTimer >= totalTime) {
          this.state = this.grounded ? "idle" : "jump";
          this.sprite.play(`${this.def.id}_idle`, true);
        }
      } else if (this.state === "special" && this.currentSpecial) {
        this.stateTimer += dt;
        this.updateSpecialMotion(dt, opponent, onAttackActive);
      } else if (canAct) {
        const holdingBack = this.facing === 1 && input.left || this.facing === -1 && input.right;
        const opponentAttacking = opponent.state === "punch" || opponent.state === "kick" || opponent.state === "special";
        this.blockHeld = this.grounded && (input.block || holdingBack && opponentAttacking);
        this.blocking = this.blockHeld;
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
          this.state = "block";
          this.vx = 0;
          this.sprite.play(`${this.def.id}_idle`, true);
        } else if (this.grounded && input.down) {
          this.state = "crouch";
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
            this.state = "jump";
            onJumpSfx();
            this.sprite.play(`${this.def.id}_idle`, true);
          } else if (this.grounded) {
            if (moveDir !== 0) {
              this.state = "walk";
              if (this.sprite.anims.currentAnim?.key !== `${this.def.id}_walk`) {
                this.sprite.play(`${this.def.id}_walk`, true);
              }
            } else {
              this.state = "idle";
              if (this.sprite.anims.currentAnim?.key !== `${this.def.id}_idle`) {
                this.sprite.play(`${this.def.id}_idle`, true);
              }
            }
          } else {
            this.state = "jump";
          }
        }
      } else {
        this.vx = 0;
        this.blocking = false;
      }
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
          if (this.state === "jump") {
            this.state = "idle";
            this.sprite.play(`${this.def.id}_idle`, true);
          }
        }
      }
      this.x = import_phaser5.default.Math.Clamp(this.x, ARENA_LEFT, ARENA_RIGHT);
      this.syncVisuals();
    }
    startPunch() {
      this.blocking = false;
      this.state = "punch";
      this.stateTimer = 0;
      this.attackHasHit = false;
      this.attackCanCancel = false;
      this.queuedFollowup = null;
      this.vx = this.facing * 95;
      this.sprite.play(`${this.def.id}_punch`, true);
    }
    startKick() {
      this.blocking = false;
      this.state = "kick";
      this.stateTimer = 0;
      this.attackHasHit = false;
      this.attackCanCancel = false;
      this.queuedFollowup = null;
      this.vx = this.facing * 135;
      this.sprite.play(`${this.def.id}_kick`, true);
    }
    startSpecial(index, onSpecialExecute) {
      const spec = this.def.specials[index];
      if (this.meter < spec.cost) return;
      this.meter -= spec.cost;
      this.blocking = false;
      this.state = "special";
      this.currentSpecial = spec;
      this.stateTimer = 0;
      this.attackHasHit = false;
      this.attackCanCancel = false;
      this.queuedFollowup = null;
      this.multiHitStage = 0;
      this.armored = spec.kind === "shield_bash" || spec.kind === "lunge_strike";
      if (spec.kind === "rising_uppercut" || spec.kind === "telekinetic_slam") {
        this.vy = -520;
        this.grounded = false;
        this.vx = this.facing * 240;
      } else if (spec.kind === "lunge_strike" || spec.kind === "dash_slash" || spec.kind === "shield_bash") {
        this.vx = this.facing * 560;
      } else if (spec.kind === "spin_cyclone" || spec.kind === "rapid_flurry") {
        this.vx = this.facing * 320;
      } else if (spec.kind === "grab_toss") {
        this.vx = this.facing * 490;
      } else {
        this.vx = 0;
      }
      this.sprite.play(spec.kind === "rising_uppercut" || spec.kind === "spin_cyclone" ? `${this.def.id}_kick` : `${this.def.id}_punch`, true);
      onSpecialExecute(spec);
    }
    updateSpecialMotion(dt, opponent, onAttackActive) {
      const spec = this.currentSpecial;
      const kind = spec.kind;
      if (kind === "rapid_flurry" || kind === "spin_cyclone") {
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
            label: finalHit ? spec.name.toUpperCase() + "!" : "HIT!"
          });
        }
        if (this.stateTimer >= 0.48) {
          this.finishSpecial();
        }
      } else if (kind === "lunge_strike" || kind === "dash_slash" || kind === "shield_bash" || kind === "overhead_cleave" || kind === "rising_uppercut" || kind === "telekinetic_slam" || kind === "grab_toss") {
        if (kind === "overhead_cleave" || kind === "telekinetic_slam") {
          this.vx *= Math.pow(0.2, dt);
        }
        const activeAt = kind === "overhead_cleave" ? 0.16 : 0.1;
        if (!this.attackHasHit && this.stateTimer >= activeAt) {
          this.attackHasHit = true;
          const rangeBoost = kind === "overhead_cleave" || kind === "grab_toss" ? 50 : 42;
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
            label: spec.name.toUpperCase() + "!"
          });
        }
        if (kind === "telekinetic_slam" && !this.grounded && this.stateTimer > 0.2) {
          this.vy += 1200 * dt;
        }
        if (this.stateTimer >= 0.45 && (this.grounded || this.stateTimer >= 0.72)) {
          this.finishSpecial();
        }
      } else {
        this.vx *= Math.pow(0.08, dt);
        if (kind === "steam_burst" && !this.attackHasHit && this.stateTimer >= 0.09) {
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
            label: "STEAM BURST!"
          });
        }
        if (this.stateTimer >= 0.36) {
          this.finishSpecial();
        }
      }
      void opponent;
    }
    finishSpecial() {
      this.armored = false;
      this.currentSpecial = null;
      this.state = this.grounded ? "idle" : "jump";
      this.sprite.play(`${this.def.id}_idle`, true);
    }
    receiveHit(damage, knockbackX, knockbackY, hitstunMs, attackerDir) {
      if (this.state === "finished" || this.state === "knockdown") {
        return { blocked: false, actualDamage: 0 };
      }
      if (this.blocking) {
        const chip = Math.max(1, Math.round(damage * 0.2));
        this.hp = Math.max(0, this.hp - chip);
        this.meter = Math.min(100, this.meter + 5);
        this.vx = attackerDir * (knockbackX * 0.35);
        this.flashTimer = 0.08;
        this.sprite.setTint(10221311).setTintMode(import_phaser5.default.TintModes.FILL);
        return { blocked: true, actualDamage: chip };
      }
      this.hp = Math.max(0, this.hp - damage);
      this.meter = Math.min(100, this.meter + 6);
      this.comboCount += 1;
      this.comboResetTimer = 1.25;
      if (!this.armored) {
        this.state = "hitstun";
        this.stunTimer = hitstunMs / 1e3;
        this.currentSpecial = null;
        this.vx = attackerDir * knockbackX;
        if (knockbackY < 0) {
          this.vy = knockbackY;
          this.grounded = false;
        }
      } else {
        this.vx = attackerDir * (knockbackX * 0.25);
      }
      this.flashTimer = 0.11;
      this.sprite.setTint(16777215).setTintMode(import_phaser5.default.TintModes.FILL);
      return { blocked: false, actualDamage: damage };
    }
    enterDizzy() {
      this.state = "dizzy";
      this.vx = 0;
      this.vy = 0;
      this.y = FLOOR_Y;
      this.grounded = true;
      this.blocking = false;
      this.currentSpecial = null;
      this.sprite.play(`${this.def.id}_idle`, true);
    }
    enterKnockdown() {
      this.state = "knockdown";
      this.blocking = false;
      this.currentSpecial = null;
      this.sprite.setAngle(this.facing === 1 ? -78 : 78);
    }
    enterVictory() {
      this.state = "victory";
      this.vx = 0;
      this.blocking = false;
      this.sprite.setAngle(0);
      this.sprite.play(`${this.def.id}_idle`, true);
    }
    syncVisuals() {
      const crouchScaleY = this.state === "crouch" ? 0.74 : 1;
      const crouchScaleX = this.state === "crouch" ? 1.12 : 1;
      const blockTint = this.state === "block" && this.flashTimer <= 0;
      if (blockTint) {
        this.sprite.setTint(9494767);
      } else if (this.flashTimer <= 0) {
        this.sprite.clearTint().setTintMode(import_phaser5.default.TintModes.MULTIPLY);
      }
      this.sprite.setPosition(this.x, this.y + this.yVisualOffset);
      this.sprite.setScale(this.baseScale * crouchScaleX, this.baseScale * crouchScaleY);
      this.sprite.setFlipX(this.facing === -1);
      const airFactor = import_phaser5.default.Math.Clamp(1 - (FLOOR_Y - this.y) / 360, 0.45, 1);
      this.shadow.setPosition(this.x, FLOOR_Y + 4);
      this.shadow.setScale(airFactor);
    }
    toDebugState() {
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
        roundsWon: this.roundsWon
      };
    }
  };

  // src/scenes/BattleScene.ts
  var BattleScene = class extends import_phaser6.default.Scene {
    mode = "1p_ai";
    p1Id = "russet_bruiser";
    p2Id = "sweet_spud";
    worldLayer;
    hudLayer;
    hudCam;
    p1;
    p2;
    projectiles = [];
    round = 1;
    roundTimer = 99;
    phase = "intro";
    phaseTimer = 0;
    hitstopTimer = 0;
    isPaused = false;
    score = 0;
    finisherCount = 0;
    bestCombo = 0;
    winnerSlot = null;
    // Input keys
    keys;
    p1Prev = { punch: false, kick: false, s1: false, s2: false, s3: false };
    p2Prev = { punch: false, kick: false, s1: false, s2: false, s3: false };
    aiThinkTimer = 0;
    aiPlan = "approach";
    // HUD elements (screen-space)
    p1HpFill;
    p2HpFill;
    p1HpLag;
    p2HpLag;
    p1LagRatio = 1;
    p2LagRatio = 1;
    p1MeterFill;
    p2MeterFill;
    p1RoundDots = [];
    p2RoundDots = [];
    timerText;
    roundBanner;
    subBanner;
    p1ComboText;
    p2ComboText;
    p1SpecialBtns = [];
    finisherPromptContainer;
    postMatchContainer = null;
    controlsHelpOverlay = null;
    finisherSpotlight = null;
    finisherDishSprite = null;
    resizeHandler;
    // Layout metrics
    hpBarW = 360;
    meterBarW = 280;
    constructor() {
      super({ key: "BattleScene" });
    }
    init(data) {
      this.mode = data?.mode ?? "1p_ai";
      this.p1Id = data?.p1Id ?? "russet_bruiser";
      this.p2Id = data?.p2Id ?? "sweet_spud";
      this.round = 1;
      this.roundTimer = 99;
      this.phase = "intro";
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
    preload() {
      queueFighterAnimTextures(this, this.p1Id);
      queueFighterAnimTextures(this, this.p2Id);
    }
    create() {
      ensureFighterAnimations(this, this.p1Id);
      ensureFighterAnimations(this, this.p2Id);
      this.worldLayer = this.add.container(0, 0);
      this.hudLayer = this.add.container(0, 0).setDepth(50);
      const bg = this.add.image(WORLD_W * 0.5, WORLD_H * 0.5, "kitchen_pot_arena");
      const bgScale = Math.max(WORLD_W / bg.width, WORLD_H / bg.height) * 1.15;
      bg.setScale(bgScale);
      this.worldLayer.add(bg);
      const floorBand = this.add.rectangle(WORLD_W * 0.5, FLOOR_Y + 60, WORLD_W * 1.4, 140, 1969670, 0.25);
      this.worldLayer.add(floorBand);
      const steam = this.add.particles(0, 0, "steam_puff", {
        x: { min: 130, max: WORLD_W - 130 },
        y: FLOOR_Y - 110,
        speedY: { min: -55, max: -22 },
        speedX: { min: -14, max: 14 },
        scale: { start: 0.35, end: 1.25 },
        alpha: { start: 0.22, end: 0 },
        lifespan: 3200,
        frequency: 260
      });
      const bubbles = this.add.particles(0, 0, "grease_drop", {
        x: { min: 160, max: WORLD_W - 160 },
        y: FLOOR_Y - 65,
        speedY: { min: -85, max: -35 },
        scale: { start: 0.3, end: 0.08 },
        alpha: { start: 0.75, end: 0 },
        lifespan: 1200,
        frequency: 380
      });
      this.worldLayer.add([steam, bubbles]);
      this.p1 = new Fighter(this, this.worldLayer, "p1", getFighterDef(this.p1Id), 380);
      this.p2 = new Fighter(this, this.worldLayer, "p2", getFighterDef(this.p2Id), 900);
      this.hudCam = this.cameras.add(0, 0, this.scale.width, this.scale.height);
      this.hudCam.ignore(this.worldLayer);
      this.cameras.main.ignore(this.hudLayer);
      this.buildHUD();
      const kb = this.input.keyboard;
      this.keys = {
        A: kb.addKey(import_phaser6.default.Input.Keyboard.KeyCodes.A),
        D: kb.addKey(import_phaser6.default.Input.Keyboard.KeyCodes.D),
        W: kb.addKey(import_phaser6.default.Input.Keyboard.KeyCodes.W),
        S: kb.addKey(import_phaser6.default.Input.Keyboard.KeyCodes.S),
        J: kb.addKey(import_phaser6.default.Input.Keyboard.KeyCodes.J),
        K: kb.addKey(import_phaser6.default.Input.Keyboard.KeyCodes.K),
        L: kb.addKey(import_phaser6.default.Input.Keyboard.KeyCodes.L),
        U: kb.addKey(import_phaser6.default.Input.Keyboard.KeyCodes.U),
        I: kb.addKey(import_phaser6.default.Input.Keyboard.KeyCodes.I),
        O: kb.addKey(import_phaser6.default.Input.Keyboard.KeyCodes.O),
        SPACE: kb.addKey(import_phaser6.default.Input.Keyboard.KeyCodes.SPACE),
        LEFT: kb.addKey(import_phaser6.default.Input.Keyboard.KeyCodes.LEFT),
        RIGHT: kb.addKey(import_phaser6.default.Input.Keyboard.KeyCodes.RIGHT),
        UP: kb.addKey(import_phaser6.default.Input.Keyboard.KeyCodes.UP),
        DOWN: kb.addKey(import_phaser6.default.Input.Keyboard.KeyCodes.DOWN),
        M: kb.addKey(import_phaser6.default.Input.Keyboard.KeyCodes.M),
        COMMA: kb.addKey(import_phaser6.default.Input.Keyboard.KeyCodes.COMMA),
        PERIOD: kb.addKey(import_phaser6.default.Input.Keyboard.KeyCodes.PERIOD),
        N: kb.addKey(import_phaser6.default.Input.Keyboard.KeyCodes.N),
        SLASH: kb.addKey(import_phaser6.default.Input.Keyboard.KeyCodes.FORWARD_SLASH),
        ENTER: kb.addKey(import_phaser6.default.Input.Keyboard.KeyCodes.ENTER)
      };
      setTouchGamepad({
        dpad: "wasd",
        a: { label: "Punch", key: "J" },
        b: { label: "Kick", key: "K" },
        x: { label: "Block", key: "L" },
        y: { label: "Spec", key: "U" }
      });
      loadRecords().then((rec) => {
        this.finisherCount = rec.finishersLanded;
        this.bestCombo = rec.bestCombo;
      });
      this.applyLayout();
      this.resizeHandler = () => this.applyLayout();
      this.scale.on("resize", this.resizeHandler);
      this.events.once("shutdown", () => {
        if (this.resizeHandler) {
          this.scale.off("resize", this.resizeHandler);
        }
        setTouchGamepad(null);
      });
      this.startRoundIntro();
      this.syncDebugHandle();
    }
    buildHUD() {
      const w = this.scale.width;
      const margin = Math.max(14, Math.round(w * 0.018));
      this.hpBarW = Math.max(150, Math.min(400, Math.floor((w - margin * 2 - 86 - 36) * 0.5)));
      this.meterBarW = Math.max(130, Math.min(290, Math.floor(w * 0.25)));
      const p1Def = this.p1.def;
      const p2Def = this.p2.def;
      const plateBg1 = this.add.rectangle(0, 0, this.hpBarW + 12, 34, 1706242, 0.9).setStrokeStyle(3, 16032353).setOrigin(0, 0);
      const plateBg2 = this.add.rectangle(0, 0, this.hpBarW + 12, 34, 1706242, 0.9).setStrokeStyle(3, 16032353).setOrigin(0, 0);
      this.p1HpLag = this.add.rectangle(0, 0, this.hpBarW, 22, 16777215, 0.85).setOrigin(1, 0);
      this.p1HpFill = this.add.rectangle(0, 0, this.hpBarW, 22, 16760331).setOrigin(1, 0);
      this.p2HpLag = this.add.rectangle(0, 0, this.hpBarW, 22, 16777215, 0.85).setOrigin(0, 0);
      this.p2HpFill = this.add.rectangle(0, 0, this.hpBarW, 22, 16760331).setOrigin(0, 0);
      const p1Name = this.add.text(0, 0, p1Def.name.toUpperCase(), {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: "24px",
        color: "#fff8e7",
        stroke: "#1a0902",
        strokeThickness: 5
      });
      const p2Name = this.add.text(0, 0, `${p2Def.name.toUpperCase()}${this.mode === "1p_ai" ? " (CPU)" : ""}`, {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: "24px",
        color: "#fff8e7",
        stroke: "#1a0902",
        strokeThickness: 5
      }).setOrigin(1, 0);
      for (let i = 0; i < 2; i++) {
        this.p1RoundDots.push(this.add.circle(0, 0, 9, 3874832).setStrokeStyle(2, 16760331));
        this.p2RoundDots.push(this.add.circle(0, 0, 9, 3874832).setStrokeStyle(2, 16760331));
      }
      const timerBox = this.add.rectangle(0, 0, 82, 62, 2494727, 0.95).setStrokeStyle(3, 16760331);
      this.timerText = this.add.text(0, 0, "99", {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: "42px",
        color: "#ffbe0b",
        stroke: "#1a0902",
        strokeThickness: 5
      }).setOrigin(0.5);
      const meterBg1 = this.add.rectangle(0, 0, this.meterBarW + 8, 20, 1706242, 0.88).setStrokeStyle(2, 10221311).setOrigin(0, 0.5);
      this.p1MeterFill = this.add.rectangle(0, 0, this.meterBarW, 12, 48121).setOrigin(0, 0.5);
      const meterBg2 = this.add.rectangle(0, 0, this.meterBarW + 8, 20, 1706242, 0.88).setStrokeStyle(2, 10221311).setOrigin(0, 0.5);
      this.p2MeterFill = this.add.rectangle(0, 0, this.meterBarW, 12, 48121).setOrigin(1, 0.5);
      const keys = ["U", "I", "O"];
      for (let i = 0; i < 3; i++) {
        const spec = p1Def.specials[i];
        const chip = this.add.text(0, 0, `[${keys[i]}] ${spec.name} (${spec.cost})`, {
          fontFamily: "VarelaRound, sans-serif",
          fontSize: "12px",
          color: "#ffe8c2",
          backgroundColor: "#2c1408",
          padding: { x: 8, y: 4 }
        }).setInteractive({ useHandCursor: true });
        chip.on("pointerdown", () => {
          if (this.phase === "fight" && !this.isPaused) {
            this.triggerSpecialFromUi(i);
          } else if (this.phase === "finisher_window" && this.winnerSlot === "p1") {
            this.triggerFinisher();
          }
        });
        this.p1SpecialBtns.push(chip);
      }
      const controlsBtn = this.add.text(0, 0, "CONTROLS", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "13px",
        color: "#ffe8c2",
        backgroundColor: "#3a1a0a",
        padding: { x: 10, y: 5 }
      }).setOrigin(0.5, 0).setInteractive({ useHandCursor: true });
      controlsBtn.on("pointerdown", () => this.toggleControlsOverlay());
      const menuBtn = this.add.text(0, 0, "MENU", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "13px",
        color: "#ffe8c2",
        backgroundColor: "#5c260e",
        padding: { x: 10, y: 5 }
      }).setOrigin(0.5, 0).setInteractive({ useHandCursor: true });
      menuBtn.on("pointerdown", () => {
        AudioCtrl.play(this, "sfx_ui_select", 0.5);
        this.scene.start("TitleScene");
      });
      this.p1ComboText = this.add.text(0, 0, "", {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: "36px",
        color: "#ffbe0b",
        stroke: "#2b0900",
        strokeThickness: 7
      }).setVisible(false);
      this.p2ComboText = this.add.text(0, 0, "", {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: "36px",
        color: "#4ea8de",
        stroke: "#001833",
        strokeThickness: 7
      }).setOrigin(1, 0).setVisible(false);
      this.roundBanner = this.add.text(0, 0, "", {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: "76px",
        color: "#ffbe0b",
        stroke: "#2b0900",
        strokeThickness: 12,
        align: "center"
      }).setOrigin(0.5).setVisible(false);
      this.subBanner = this.add.text(0, 0, "", {
        fontFamily: "VarelaRound, sans-serif",
        fontSize: "20px",
        color: "#fff8e7",
        backgroundColor: "#2b1205",
        padding: { x: 16, y: 6 }
      }).setOrigin(0.5).setVisible(false);
      this.finisherPromptContainer = this.add.container(0, 0).setVisible(false);
      const finBtnBg = this.add.rectangle(0, 0, 390, 68, 15087942, 0.96).setStrokeStyle(4, 16760331).setInteractive({ useHandCursor: true });
      const finBtnTxt = this.add.text(0, 0, "FINISH THE DISH! (PRESS SPECIAL / CLICK)", {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: "24px",
        color: "#fff8e7",
        stroke: "#2b0900",
        strokeThickness: 5
      }).setOrigin(0.5);
      finBtnBg.on("pointerdown", () => {
        if (this.phase === "finisher_window") {
          this.triggerFinisher();
        }
      });
      this.finisherPromptContainer.add([finBtnBg, finBtnTxt]);
      plateBg1.setName("plateBg1");
      plateBg2.setName("plateBg2");
      p1Name.setName("p1Name");
      p2Name.setName("p2Name");
      timerBox.setName("timerBox");
      meterBg1.setName("meterBg1");
      meterBg2.setName("meterBg2");
      controlsBtn.setName("controlsBtn");
      menuBtn.setName("menuBtn");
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
        this.finisherPromptContainer
      ]);
    }
    applyLayout() {
      const w = this.scale.width;
      const h = this.scale.height;
      if (this.cameras.main) {
        this.cameras.main.setSize(w, h);
        const zoom = Math.min(w / WORLD_W, h / WORLD_H);
        const fitZoom = Math.max(zoom, Math.min(w / WORLD_W, h / WORLD_H * 1.15));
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
      const plateBg1 = this.hudLayer.getByName("plateBg1");
      const plateBg2 = this.hudLayer.getByName("plateBg2");
      const p1Name = this.hudLayer.getByName("p1Name");
      const p2Name = this.hudLayer.getByName("p2Name");
      const timerBox = this.hudLayer.getByName("timerBox");
      const meterBg1 = this.hudLayer.getByName("meterBg1");
      const meterBg2 = this.hudLayer.getByName("meterBg2");
      const controlsBtn = this.hudLayer.getByName("controlsBtn");
      const menuBtn = this.hudLayer.getByName("menuBtn");
      plateBg1.setPosition(margin, topY);
      plateBg2.setPosition(w - margin - (this.hpBarW + 12), topY);
      const p1RightEdge = margin + 6 + this.hpBarW;
      this.p1HpLag.setPosition(p1RightEdge, barY);
      this.p1HpFill.setPosition(p1RightEdge, barY);
      const p2LeftEdge = w - margin - 6 - this.hpBarW;
      this.p2HpLag.setPosition(p2LeftEdge, barY);
      this.p2HpFill.setPosition(p2LeftEdge, barY);
      p1Name.setPosition(margin + 2, topY + 38);
      p2Name.setPosition(w - margin - 2, topY + 38);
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
    startRoundIntro() {
      this.phase = "intro";
      this.phaseTimer = 1.65;
      this.roundTimer = 99;
      this.projectiles.forEach((p) => p.sprite.destroy());
      this.projectiles = [];
      this.p1.resetForRound(380);
      this.p2.resetForRound(900);
      this.p1LagRatio = 1;
      this.p2LagRatio = 1;
      const roundTitle = this.round === 1 ? "ROUND 1" : this.round === 2 ? "ROUND 2" : "FINAL ROUND!";
      this.roundBanner.setText(roundTitle).setVisible(true).setScale(0.6);
      this.subBanner.setText("GET READY TO BOIL!").setVisible(true);
      this.tweens.add({
        targets: this.roundBanner,
        scaleX: 1,
        scaleY: 1,
        duration: 260,
        ease: "Back.easeOut"
      });
      AudioCtrl.play(this, "sfx_round_start", 0.65);
      const voKey = this.round === 1 ? "vo_round1" : this.round === 2 ? "vo_round2" : "vo_final";
      AudioCtrl.play(this, voKey, 0.85);
    }
    update(_time, deltaMs) {
      const dt = Math.min(deltaMs / 1e3, 0.05);
      if (!this.isPaused) {
        this.stepSimulation(dt);
      }
      this.updateHUD();
      this.syncDebugHandle();
    }
    stepSimulation(dt) {
      if (this.hitstopTimer > 0) {
        this.hitstopTimer -= dt;
        return;
      }
      this.updateProjectiles(dt);
      if (this.phase === "intro") {
        this.phaseTimer -= dt;
        if (this.phaseTimer <= 0.45 && this.roundBanner.text !== "BOIL!") {
          this.roundBanner.setText("BOIL!").setScale(1.25);
          this.subBanner.setVisible(false);
        }
        if (this.phaseTimer <= 0) {
          this.phase = "fight";
          this.roundBanner.setVisible(false);
          this.subBanner.setVisible(false);
        }
        this.p1.update(dt, this.emptyInput(), this.p2, false, () => {
        }, () => {
        }, () => {
        });
        this.p2.update(dt, this.emptyInput(), this.p1, false, () => {
        }, () => {
        }, () => {
        });
        return;
      }
      if (this.phase === "fight") {
        this.roundTimer = Math.max(0, this.roundTimer - dt);
        const p1Input = this.readP1Input();
        const p2Input = this.mode === "2p_local" ? this.readP2Input() : this.computeAiInput(dt);
        this.p1.update(
          dt,
          p1Input,
          this.p2,
          true,
          (ev) => this.resolveHitbox(ev),
          (spec) => this.executeSpecialVfx(this.p1, this.p2, spec),
          () => AudioCtrl.play(this, "sfx_jump", 0.45)
        );
        this.p2.update(
          dt,
          p2Input,
          this.p1,
          true,
          (ev) => this.resolveHitbox(ev),
          (spec) => this.executeSpecialVfx(this.p2, this.p1, spec),
          () => AudioCtrl.play(this, "sfx_jump", 0.45)
        );
        this.resolveBodyPush();
        if (this.p1.hp <= 0 || this.p2.hp <= 0 || this.roundTimer <= 0) {
          this.handleRoundFinish();
        }
        return;
      }
      if (this.phase === "finisher_window") {
        this.phaseTimer -= dt;
        this.p1.update(dt, this.emptyInput(), this.p2, false, () => {
        }, () => {
        }, () => {
        });
        this.p2.update(dt, this.emptyInput(), this.p1, false, () => {
        }, () => {
        }, () => {
        });
        const winner = this.winnerSlot === "p1" ? this.p1 : this.p2;
        if (this.winnerSlot === "p1") {
          const inp = this.readP1Input();
          if (inp.special1JustPressed || inp.special2JustPressed || inp.special3JustPressed || import_phaser6.default.Input.Keyboard.JustDown(this.keys.SPACE)) {
            this.triggerFinisher();
            return;
          }
        } else if (this.mode === "2p_local") {
          const inp = this.readP2Input();
          if (inp.special1JustPressed || inp.special2JustPressed || inp.special3JustPressed) {
            this.triggerFinisher();
            return;
          }
        } else if (this.phaseTimer < 3.1) {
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
          AudioCtrl.play(this, "sfx_ko", 0.75);
          AudioCtrl.play(this, "vo_ko", 0.85);
          this.roundBanner.setText("COOKED!").setVisible(true);
          this.phase = "round_end";
          this.phaseTimer = 2;
        }
        return;
      }
      if (this.phase === "finisher_anim") {
        this.phaseTimer -= dt;
        if (this.phaseTimer <= 0) {
          this.showMatchOverPanel(true);
        }
        return;
      }
      if (this.phase === "round_end") {
        this.phaseTimer -= dt;
        this.p1.update(dt, this.emptyInput(), this.p2, false, () => {
        }, () => {
        }, () => {
        });
        this.p2.update(dt, this.emptyInput(), this.p1, false, () => {
        }, () => {
        }, () => {
        });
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
    resolveBodyPush() {
      const minSep = (this.p1.def.colliderW + this.p2.def.colliderW) * 0.42;
      const dx = this.p2.x - this.p1.x;
      const dy = Math.abs(this.p2.y - this.p1.y);
      if (dy < 110 && Math.abs(dx) < minSep) {
        const push = (minSep - Math.abs(dx)) * 0.5;
        const sign = dx >= 0 ? 1 : -1;
        this.p1.x = import_phaser6.default.Math.Clamp(this.p1.x - sign * push, ARENA_LEFT, ARENA_RIGHT);
        this.p2.x = import_phaser6.default.Math.Clamp(this.p2.x + sign * push, ARENA_LEFT, ARENA_RIGHT);
      }
    }
    resolveHitbox(ev) {
      const attacker = ev.attackerSlot === "p1" ? this.p1 : this.p2;
      const defender = ev.attackerSlot === "p1" ? this.p2 : this.p1;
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
        attacker.facing
      );
      if (res.blocked) {
        AudioCtrl.play(this, "sfx_block", 0.65);
        this.spawnSparks((attacker.x + defender.x) * 0.5, defender.y - 95, 10221311, 10);
        this.spawnFloatingLabel(defender.x, defender.y - 165, "BLOCKED!", "#9bf6ff");
        this.hitstopTimer = 0.03;
      } else {
        attacker.meter = Math.min(100, attacker.meter + (ev.isHeavy ? 11 : 8));
        if (attacker === this.p1) {
          this.score += res.actualDamage * 15 * Math.max(1, defender.comboCount);
        }
        if (defender.comboCount > this.bestCombo) {
          this.bestCombo = defender.comboCount;
        }
        AudioCtrl.play(this, ev.isSpecial ? "sfx_heavy" : ev.isHeavy ? "sfx_kick" : "sfx_punch", 0.72);
        this.spawnSparks((attacker.x + defender.x) * 0.5, defender.y - 95, ev.color, ev.isHeavy ? 18 : 11);
        this.spawnGreaseSplash(defender.x, defender.y - 90, ev.isHeavy ? 10 : 5);
        this.spawnFloatingLabel(
          defender.x,
          defender.y - 175,
          `${ev.label} -${res.actualDamage}`,
          ev.isSpecial ? "#ffbe0b" : "#ffffff"
        );
        this.cameras.main.shake(ev.isHeavy ? 140 : 75, ev.isHeavy ? 9e-3 : 4e-3);
        this.hitstopTimer = ev.isSpecial ? 0.085 : ev.isHeavy ? 0.055 : 0.035;
      }
    }
    executeSpecialVfx(attacker, defender, spec) {
      AudioCtrl.play(this, "sfx_special", 0.72);
      this.spawnFloatingLabel(attacker.x, attacker.y - 205, spec.name.toUpperCase() + "!", attacker.def.accentHex);
      if (spec.kind === "smoke_ambush") {
        this.spawnSteamBurst(attacker.x, attacker.y - 80, 14);
        const behindX = import_phaser6.default.Math.Clamp(defender.x + (defender.facing === 1 ? -95 : 95), ARENA_LEFT, ARENA_RIGHT);
        attacker.x = behindX;
        attacker.facing = defender.x >= attacker.x ? 1 : -1;
        this.spawnSteamBurst(attacker.x, attacker.y - 80, 14);
      } else if (spec.kind === "projectile_wave" || spec.kind === "boomerang") {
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
          spec.kind === "boomerang"
        );
      } else if (spec.kind === "multi_projectiles") {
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
            false
          );
        }
      } else if (spec.kind === "ground_wave" || spec.kind === "triple_pillars" || spec.kind === "geyser_trap") {
        const targets = spec.kind === "geyser_trap" ? [defender.x] : spec.kind === "triple_pillars" ? [attacker.x + attacker.facing * 150, attacker.x + attacker.facing * 290, attacker.x + attacker.facing * 430] : [attacker.x + attacker.facing * 170, attacker.x + attacker.facing * 320];
        targets.forEach((px, idx) => {
          const clampedX = import_phaser6.default.Math.Clamp(px, ARENA_LEFT, ARENA_RIGHT);
          this.time.delayedCall(idx * 120, () => {
            if (this.phase !== "fight") return;
            const pillar = this.add.rectangle(clampedX, FLOOR_Y, 74, 210, spec.color, 0.78).setOrigin(0.5, 1).setStrokeStyle(3, 16777215);
            this.worldLayer.add(pillar);
            this.spawnGreaseSplash(clampedX, FLOOR_Y - 40, 10);
            this.tweens.add({
              targets: pillar,
              scaleY: 1.15,
              alpha: 0,
              duration: 360,
              onComplete: () => pillar.destroy()
            });
            if (Math.abs(defender.x - clampedX) < 66 && Math.abs(defender.y - FLOOR_Y) < 170) {
              const res = defender.receiveHit(
                Math.round(spec.damage / targets.length) + 4,
                spec.knockbackX * 0.7,
                spec.knockbackY,
                360,
                attacker.facing
              );
              AudioCtrl.play(this, res.blocked ? "sfx_block" : "sfx_heavy", 0.65);
              this.cameras.main.shake(120, 8e-3);
            }
          });
        });
      } else if (spec.kind === "steam_burst") {
        this.spawnSteamBurst(attacker.x, attacker.y - 80, 22);
        const ring = this.add.circle(attacker.x, attacker.y - 80, 30, spec.color, 0.45).setStrokeStyle(5, 16777215);
        this.worldLayer.add(ring);
        this.tweens.add({
          targets: ring,
          scale: 4.5,
          alpha: 0,
          duration: 340,
          onComplete: () => ring.destroy()
        });
      }
    }
    spawnProjectile(owner, x, y, vx, vy, damage, knockbackX, knockbackY, color, boomerang) {
      const container = this.add.container(x, y);
      const outer = this.add.circle(0, 0, 22, color, 0.92).setStrokeStyle(4, 16775399);
      const core = this.add.star(0, 0, 5, 8, 18, 16760331, 1);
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
        hitIds: /* @__PURE__ */ new Set()
      });
    }
    updateProjectiles(dt) {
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
        const target = p.owner === "p1" ? this.p2 : this.p1;
        if (!p.hitIds.has(target.slot) && Math.abs(target.x - p.x) < target.def.colliderW * 0.55 && Math.abs(target.y - 85 - p.y) < 88) {
          p.hitIds.add(target.slot);
          const dir = p.vx >= 0 ? 1 : -1;
          const res = target.receiveHit(p.damage, p.knockbackX, p.knockbackY, 280, dir);
          AudioCtrl.play(this, res.blocked ? "sfx_block" : "sfx_punch", 0.65);
          this.spawnSparks(p.x, p.y, p.color, 12);
          this.spawnFloatingLabel(target.x, target.y - 165, res.blocked ? "BLOCKED!" : `-${res.actualDamage}`, "#ffbe0b");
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
    handleRoundFinish() {
      let roundWinner;
      if (this.p1.hp === this.p2.hp) {
        roundWinner = this.p1;
      } else {
        roundWinner = this.p1.hp > this.p2.hp ? this.p1 : this.p2;
      }
      const loser = roundWinner === this.p1 ? this.p2 : this.p1;
      roundWinner.roundsWon += 1;
      this.winnerSlot = roundWinner.slot;
      if (roundWinner.roundsWon >= 2 && loser.hp <= 0) {
        this.phase = "finisher_window";
        this.phaseTimer = 4.2;
        loser.enterDizzy();
        roundWinner.enterVictory();
        this.finisherSpotlight = this.add.rectangle(WORLD_W * 0.5, WORLD_H * 0.5, WORLD_W * 1.4, WORLD_H * 1.4, 721664, 0.55);
        this.worldLayer.add(this.finisherSpotlight);
        this.worldLayer.bringToTop(roundWinner.sprite);
        this.worldLayer.bringToTop(loser.sprite);
        this.roundBanner.setText("FINISH THE DISH!").setVisible(true);
        this.finisherPromptContainer.setVisible(true);
        AudioCtrl.play(this, "vo_finish", 0.9);
        return;
      }
      loser.enterKnockdown();
      roundWinner.enterVictory();
      this.roundBanner.setText(this.roundTimer <= 0 ? "TIME UP!" : "COOKED!").setVisible(true);
      this.subBanner.setText(`${roundWinner.def.name.toUpperCase()} TAKES THE ROUND!`).setVisible(true);
      AudioCtrl.play(this, "sfx_ko", 0.75);
      AudioCtrl.play(this, "vo_ko", 0.85);
      this.phase = "round_end";
      this.phaseTimer = 2.2;
    }
    triggerFinisher() {
      if (this.phase !== "finisher_window") return;
      this.phase = "finisher_anim";
      this.phaseTimer = 2.6;
      this.finisherPromptContainer.setVisible(false);
      const winner = this.winnerSlot === "p1" ? this.p1 : this.p2;
      const loser = winner === this.p1 ? this.p2 : this.p1;
      if (winner === this.p1) {
        this.score += 1500;
        this.finisherCount += 1;
      }
      this.cameras.main.shake(320, 0.018);
      this.cameras.main.flash(220, 255, 220, 120);
      AudioCtrl.play(this, "sfx_finisher", 0.85);
      AudioCtrl.play(this, "vo_mashed", 0.9);
      this.spawnGreaseSplash(loser.x, loser.y - 60, 28);
      this.spawnSteamBurst(loser.x, loser.y - 70, 24);
      this.spawnSparks(loser.x, loser.y - 80, 16760331, 30);
      loser.state = "finished";
      loser.sprite.setVisible(false);
      this.finisherDishSprite = this.add.sprite(loser.x, FLOOR_Y, "finished_dishes", winner.def.finisherDishFrame).setOrigin(0.5, 1).setScale(0.05);
      this.worldLayer.add(this.finisherDishSprite);
      this.tweens.add({
        targets: this.finisherDishSprite,
        scaleX: 0.44,
        scaleY: 0.44,
        duration: 380,
        ease: "Back.easeOut"
      });
      this.roundBanner.setText(winner.def.finisherBanner).setVisible(true);
      this.subBanner.setText(`${winner.def.finisherTitle.toUpperCase()}: ${winner.def.finisherFlavor}`).setVisible(true);
    }
    showMatchOverPanel(wasFinisher) {
      this.phase = "match_over";
      this.roundBanner.setVisible(false);
      this.subBanner.setVisible(false);
      const winner = this.winnerSlot === "p1" ? this.p1 : this.p2;
      const p1Won = winner === this.p1;
      loadRecords().then((rec) => {
        const updated = {
          wins: rec.wins + (p1Won ? 1 : 0),
          matchesPlayed: rec.matchesPlayed + 1,
          finishersLanded: Math.max(rec.finishersLanded, this.finisherCount),
          bestCombo: Math.max(rec.bestCombo, this.bestCombo)
        };
        saveRecords(updated);
      });
      const w = this.scale.width;
      const h = this.scale.height;
      const cx = w * 0.5;
      const cy = h * 0.5;
      const modal = this.add.container(cx, cy).setDepth(70);
      const panel = this.add.rectangle(0, 0, Math.min(540, w - 40), 330, 2363399, 0.96).setStrokeStyle(4, 16760331);
      const title = this.add.text(0, -120, `${winner.def.name.toUpperCase()} WINS!`, {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: "48px",
        color: "#ffbe0b",
        stroke: "#1a0902",
        strokeThickness: 8
      }).setOrigin(0.5);
      const subtitle = this.add.text(
        0,
        -56,
        wasFinisher ? `CULINARY FINISHER: ${winner.def.finisherTitle.toUpperCase()}!
SCORE: ${this.score}   \u2022   BEST COMBO: ${this.bestCombo} HITS` : `TOURNAMENT VICTORY! (${this.p1.roundsWon} - ${this.p2.roundsWon})
SCORE: ${this.score}   \u2022   BEST COMBO: ${this.bestCombo} HITS`,
        {
          fontFamily: "VarelaRound, sans-serif",
          fontSize: "17px",
          color: "#ffe8c2",
          align: "center",
          lineSpacing: 6
        }
      ).setOrigin(0.5);
      const makeBtn = (bx, by, bw, text, color, cb) => {
        const bg = this.add.rectangle(bx, by, bw, 50, color, 0.98).setStrokeStyle(3, 16760331).setInteractive({ useHandCursor: true });
        const lbl = this.add.text(bx, by, text, {
          fontFamily: "Bangers, Impact, sans-serif",
          fontSize: "25px",
          color: "#fff8e7",
          stroke: "#1a0902",
          strokeThickness: 5
        }).setOrigin(0.5);
        bg.on("pointerdown", cb);
        return [bg, lbl];
      };
      const buttons = [
        ...makeBtn(-130, 48, 220, "REMATCH", 15087942, () => {
          AudioCtrl.play(this, "sfx_ui_select", 0.6);
          this.scene.restart({ mode: this.mode, p1Id: this.p1Id, p2Id: this.p2Id });
        }),
        ...makeBtn(130, 48, 220, "FIGHTER SELECT", 16743168, () => {
          AudioCtrl.play(this, "sfx_ui_select", 0.6);
          this.scene.start("SelectScene", { mode: this.mode });
        }),
        ...makeBtn(0, 114, 220, "MAIN MENU", 6041624, () => {
          AudioCtrl.play(this, "sfx_ui_select", 0.6);
          this.scene.start("TitleScene");
        })
      ];
      modal.add([panel, title, subtitle, ...buttons]);
      this.hudLayer.add(modal);
      this.postMatchContainer = modal;
      setTouchGamepad(null);
    }
    toggleControlsOverlay() {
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
      const dim = this.add.rectangle(0, 0, w, h, 0, 0.65).setInteractive();
      const box = this.add.rectangle(0, 0, Math.min(620, w - 40), 340, 2494984, 0.98).setStrokeStyle(4, 16760331);
      const title = this.add.text(0, -135, "CONTROLS & SPECIALS", {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: "36px",
        color: "#ffbe0b"
      }).setOrigin(0.5);
      const body = this.add.text(
        0,
        -10,
        `P1: A/D Move \u2022 W Jump \u2022 S Crouch \u2022 J Punch \u2022 K Kick \u2022 L Block \u2022 U/I/O Specials
P2: Arrows Move/Jump/Crouch \u2022 M Punch \u2022 , Kick \u2022 . Block \u2022 N / / / Enter Specials

COMBO: Chain Punch (J) -> Kick (K) -> Special (U/I/O)!
FINISHER: On the final round KO, press any Special when "FINISH THE DISH!" appears!`,
        {
          fontFamily: "VarelaRound, sans-serif",
          fontSize: "15px",
          color: "#ffe8c2",
          align: "center",
          wordWrap: { width: 560 },
          lineSpacing: 8
        }
      ).setOrigin(0.5);
      const closeBtn = this.add.text(0, 122, "RESUME BRAWL", {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: "26px",
        color: "#fff8e7",
        backgroundColor: "#e63946",
        padding: { x: 24, y: 8 }
      }).setOrigin(0.5).setInteractive({ useHandCursor: true });
      closeBtn.on("pointerdown", () => this.toggleControlsOverlay());
      dim.on("pointerdown", () => this.toggleControlsOverlay());
      modal.add([dim, box, title, body, closeBtn]);
      this.hudLayer.add(modal);
      this.controlsHelpOverlay = modal;
    }
    triggerSpecialFromUi(idx) {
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
        () => AudioCtrl.play(this, "sfx_jump", 0.45)
      );
    }
    updateHUD() {
      const p1Ratio = import_phaser6.default.Math.Clamp(this.p1.hp / this.p1.maxHp, 0, 1);
      const p2Ratio = import_phaser6.default.Math.Clamp(this.p2.hp / this.p2.maxHp, 0, 1);
      this.p1LagRatio = import_phaser6.default.Math.Linear(this.p1LagRatio, p1Ratio, 0.1);
      this.p2LagRatio = import_phaser6.default.Math.Linear(this.p2LagRatio, p2Ratio, 0.1);
      this.p1HpFill.setScale(p1Ratio, 1);
      this.p2HpFill.setScale(p2Ratio, 1);
      this.p1HpLag.setScale(this.p1LagRatio, 1);
      this.p2HpLag.setScale(this.p2LagRatio, 1);
      this.p1HpFill.fillColor = p1Ratio < 0.28 ? 15087942 : 16760331;
      this.p2HpFill.fillColor = p2Ratio < 0.28 ? 15087942 : 16760331;
      this.p1MeterFill.setScale(import_phaser6.default.Math.Clamp(this.p1.meter / 100, 0.02, 1), 1);
      this.p2MeterFill.setScale(import_phaser6.default.Math.Clamp(this.p2.meter / 100, 0.02, 1), 1);
      for (let i = 0; i < 3; i++) {
        const ready = this.p1.meter >= this.p1.def.specials[i].cost;
        this.p1SpecialBtns[i].setAlpha(ready ? 1 : 0.45);
        this.p1SpecialBtns[i].setBackgroundColor(ready ? "#a4380c" : "#2c1408");
      }
      for (let i = 0; i < 2; i++) {
        this.p1RoundDots[i].fillColor = i < this.p1.roundsWon ? 16760331 : 3874832;
        this.p2RoundDots[i].fillColor = i < this.p2.roundsWon ? 16760331 : 3874832;
      }
      this.timerText.setText(String(Math.ceil(this.roundTimer)).padStart(2, "0"));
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
    readP1Input() {
      const punchDown = this.keys.J.isDown;
      const kickDown = this.keys.K.isDown;
      const s1Down = this.keys.U.isDown;
      const s2Down = this.keys.I.isDown;
      const s3Down = this.keys.O.isDown;
      const pad = navigator.getGamepads?.()?.[0];
      const gpLeft = pad ? pad.axes[0] < -0.35 || pad.buttons[14]?.pressed : false;
      const gpRight = pad ? pad.axes[0] > 0.35 || pad.buttons[15]?.pressed : false;
      const gpUp = pad ? pad.axes[1] < -0.45 || pad.buttons[12]?.pressed : false;
      const gpDown = pad ? pad.axes[1] > 0.45 || pad.buttons[13]?.pressed : false;
      const gpBlock = pad ? Boolean(pad.buttons[4]?.pressed || pad.buttons[5]?.pressed) : false;
      const input = {
        left: this.keys.A.isDown || gpLeft,
        right: this.keys.D.isDown || gpRight,
        up: this.keys.W.isDown || gpUp,
        down: this.keys.S.isDown || gpDown,
        block: this.keys.L.isDown || gpBlock,
        punchJustPressed: punchDown && !this.p1Prev.punch,
        kickJustPressed: kickDown && !this.p1Prev.kick,
        special1JustPressed: s1Down && !this.p1Prev.s1,
        special2JustPressed: s2Down && !this.p1Prev.s2,
        special3JustPressed: s3Down && !this.p1Prev.s3
      };
      this.p1Prev = { punch: punchDown, kick: kickDown, s1: s1Down, s2: s2Down, s3: s3Down };
      return input;
    }
    readP2Input() {
      const punchDown = this.keys.M.isDown;
      const kickDown = this.keys.COMMA.isDown;
      const s1Down = this.keys.N.isDown;
      const s2Down = this.keys.SLASH.isDown;
      const s3Down = this.keys.ENTER.isDown;
      const input = {
        left: this.keys.LEFT.isDown,
        right: this.keys.RIGHT.isDown,
        up: this.keys.UP.isDown,
        down: this.keys.DOWN.isDown,
        block: this.keys.PERIOD.isDown,
        punchJustPressed: punchDown && !this.p2Prev.punch,
        kickJustPressed: kickDown && !this.p2Prev.kick,
        special1JustPressed: s1Down && !this.p2Prev.s1,
        special2JustPressed: s2Down && !this.p2Prev.s2,
        special3JustPressed: s3Down && !this.p2Prev.s3
      };
      this.p2Prev = { punch: punchDown, kick: kickDown, s1: s1Down, s2: s2Down, s3: s3Down };
      return input;
    }
    computeAiInput(dt) {
      const inp = this.emptyInput();
      const dist = Math.abs(this.p2.x - this.p1.x);
      const toPlayer = this.p1.x >= this.p2.x ? 1 : -1;
      this.aiThinkTimer -= dt;
      if (this.aiThinkTimer <= 0) {
        this.aiThinkTimer = import_phaser6.default.Math.FloatBetween(0.18, 0.38);
        const p1Attacking = this.p1.state === "punch" || this.p1.state === "kick" || this.p1.state === "special";
        if (p1Attacking && dist < 170 && Math.random() < 0.45) {
          this.aiPlan = "block";
        } else if (dist > 145) {
          this.aiPlan = Math.random() < 0.14 ? "jump" : "approach";
        } else if (dist < 135) {
          this.aiPlan = Math.random() < 0.2 ? "retreat" : "attack";
        } else {
          this.aiPlan = "approach";
        }
      }
      if (this.aiPlan === "approach") {
        if (toPlayer > 0) inp.right = true;
        else inp.left = true;
        if (dist > 220 && this.p2.meter >= 25 && Math.random() < 0.04) {
          inp.special1JustPressed = true;
        }
      } else if (this.aiPlan === "retreat") {
        if (toPlayer > 0) inp.left = true;
        else inp.right = true;
      } else if (this.aiPlan === "block") {
        inp.block = true;
      } else if (this.aiPlan === "jump") {
        inp.up = true;
        if (toPlayer > 0) inp.right = true;
        else inp.left = true;
      } else if (this.aiPlan === "attack") {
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
    emptyInput() {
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
        special3JustPressed: false
      };
    }
    spawnSparks(x, y, color, count) {
      const emitter = this.add.particles(x, y, "spark_dot", {
        speed: { min: 140, max: 390 },
        scale: { start: 0.55, end: 0 },
        tint: color,
        lifespan: 280,
        blendMode: "ADD",
        emitting: false
      });
      this.worldLayer.add(emitter);
      emitter.explode(count);
      this.time.delayedCall(350, () => emitter.destroy());
    }
    spawnGreaseSplash(x, y, count) {
      const emitter = this.add.particles(x, y, "grease_drop", {
        speed: { min: 110, max: 300 },
        angle: { min: 200, max: 340 },
        gravityY: 650,
        scale: { start: 0.65, end: 0.15 },
        lifespan: 480,
        emitting: false
      });
      this.worldLayer.add(emitter);
      emitter.explode(count);
      this.time.delayedCall(540, () => emitter.destroy());
    }
    spawnSteamBurst(x, y, count) {
      const emitter = this.add.particles(x, y, "steam_puff", {
        speed: { min: 60, max: 200 },
        scale: { start: 0.5, end: 1.6 },
        alpha: { start: 0.65, end: 0 },
        lifespan: 520,
        emitting: false
      });
      this.worldLayer.add(emitter);
      emitter.explode(count);
      this.time.delayedCall(600, () => emitter.destroy());
    }
    spawnFloatingLabel(x, y, text, color) {
      const lbl = this.add.text(x, y, text, {
        fontFamily: "Bangers, Impact, sans-serif",
        fontSize: "26px",
        color,
        stroke: "#1a0902",
        strokeThickness: 6
      }).setOrigin(0.5);
      this.worldLayer.add(lbl);
      this.tweens.add({
        targets: lbl,
        y: y - 48,
        alpha: 0,
        duration: 580,
        ease: "Cubic.easeOut",
        onComplete: () => lbl.destroy()
      });
    }
    syncDebugHandle() {
      const screen = this.phase === "match_over" ? "gameover" : "playing";
      window.game = {
        state: {
          screen,
          mode: this.mode,
          round: this.round,
          timer: Math.ceil(this.roundTimer),
          phase: this.phase,
          score: this.score,
          lives: Math.max(0, 2 - this.p2.roundsWon),
          finisherWindow: this.phase === "finisher_window",
          winner: this.winnerSlot,
          player: this.p1.toDebugState(),
          opponent: this.p2.toDebugState()
        },
        sim: (seconds) => {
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
        setPlayerHp: (who, hp) => {
          const f = who === "p1" ? this.p1 : this.p2;
          f.hp = import_phaser6.default.Math.Clamp(hp, 0, f.maxHp);
        },
        setPlayerMeter: (who, meter) => {
          const f = who === "p1" ? this.p1 : this.p2;
          f.meter = import_phaser6.default.Math.Clamp(meter, 0, 100);
        }
      };
    }
  };

  // src/main.ts
  var config = {
    type: import_phaser7.default.AUTO,
    parent: "game-container",
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: "#1a0f08",
    scale: {
      mode: import_phaser7.default.Scale.RESIZE,
      autoCenter: import_phaser7.default.Scale.CENTER_BOTH
    },
    render: {
      antialias: true,
      mipmapFilter: "LINEAR_MIPMAP_LINEAR"
    },
    scene: [BootScene, TitleScene, SelectScene, BattleScene]
  };
  var game = new import_phaser7.default.Game(config);
  window.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
  });
  var main_default = game;
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLUNMbDhNaS9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uL3NyYy9zY2VuZXMvQm9vdFNjZW5lLnRzIiwgIi4uL3NyYy9yb3N0ZXIudHMiLCAiLi4vc3JjL2FuaW1Mb2FkZXIudHMiLCAiLi4vc3JjL3BsYXRmb3JtLnRzIiwgIi4uL3NyYy9zY2VuZXMvVGl0bGVTY2VuZS50cyIsICIuLi9zcmMvYXVkaW8udHMiLCAiLi4vc3JjL3NjZW5lcy9TZWxlY3RTY2VuZS50cyIsICIuLi9zcmMvc2NlbmVzL0JhdHRsZVNjZW5lLnRzIiwgIi4uL3NyYy9maWdodGVyLnRzIl0sCiAgInNvdXJjZXNDb250ZW50IjogWyJtb2R1bGUuZXhwb3J0cyA9IGdsb2JhbFRoaXMuUGhhc2VyO1xuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IEJvb3RTY2VuZSB9IGZyb20gJy4vc2NlbmVzL0Jvb3RTY2VuZSc7XG5pbXBvcnQgeyBUaXRsZVNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvVGl0bGVTY2VuZSc7XG5pbXBvcnQgeyBTZWxlY3RTY2VuZSB9IGZyb20gJy4vc2NlbmVzL1NlbGVjdFNjZW5lJztcbmltcG9ydCB7IEJhdHRsZVNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvQmF0dGxlU2NlbmUnO1xuXG5jb25zdCBjb25maWc6IFBoYXNlci5UeXBlcy5Db3JlLkdhbWVDb25maWcgPSB7XG4gIHR5cGU6IFBoYXNlci5BVVRPLFxuICBwYXJlbnQ6ICdnYW1lLWNvbnRhaW5lcicsXG4gIHdpZHRoOiB3aW5kb3cuaW5uZXJXaWR0aCxcbiAgaGVpZ2h0OiB3aW5kb3cuaW5uZXJIZWlnaHQsXG4gIGJhY2tncm91bmRDb2xvcjogJyMxYTBmMDgnLFxuICBzY2FsZToge1xuICAgIG1vZGU6IFBoYXNlci5TY2FsZS5SRVNJWkUsXG4gICAgYXV0b0NlbnRlcjogUGhhc2VyLlNjYWxlLkNFTlRFUl9CT1RILFxuICB9LFxuICByZW5kZXI6IHtcbiAgICBhbnRpYWxpYXM6IHRydWUsXG4gICAgbWlwbWFwRmlsdGVyOiAnTElORUFSX01JUE1BUF9MSU5FQVInLFxuICB9LFxuICBzY2VuZTogW0Jvb3RTY2VuZSwgVGl0bGVTY2VuZSwgU2VsZWN0U2NlbmUsIEJhdHRsZVNjZW5lXSxcbn07XG5cbmNvbnN0IGdhbWUgPSBuZXcgUGhhc2VyLkdhbWUoY29uZmlnKTtcblxud2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ3dlYmdsY29udGV4dGxvc3QnLCAoZSkgPT4ge1xuICBlLnByZXZlbnREZWZhdWx0KCk7XG59KTtcblxuZXhwb3J0IGRlZmF1bHQgZ2FtZTtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBlbnN1cmVGaWdodGVyQW5pbWF0aW9ucywgcXVldWVGaWdodGVyQW5pbVRleHR1cmVzIH0gZnJvbSAnLi4vYW5pbUxvYWRlcic7XG5pbXBvcnQgeyBzZXRUb3VjaEdhbWVwYWQgfSBmcm9tICcuLi9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBGSUdIVEVSUyB9IGZyb20gJy4uL3Jvc3Rlcic7XG5cbmV4cG9ydCBjbGFzcyBCb290U2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ0Jvb3RTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgaW5pdCgpOiB2b2lkIHtcbiAgICBzZXRUb3VjaEdhbWVwYWQobnVsbCk7XG4gIH1cblxuICBwdWJsaWMgcHJlbG9hZCgpOiB2b2lkIHtcbiAgICBjb25zdCB7IHdpZHRoLCBoZWlnaHQgfSA9IHRoaXMuc2NhbGU7XG4gICAgY29uc3QgY3ggPSB3aWR0aCAqIDAuNTtcbiAgICBjb25zdCBjeSA9IGhlaWdodCAqIDAuNTtcblxuICAgIHRoaXMuYWRkLnJlY3RhbmdsZShjeCwgY3ksIHdpZHRoLCBoZWlnaHQsIDB4MWEwZjA4KTtcbiAgICBjb25zdCB0aXRsZSA9IHRoaXMuYWRkXG4gICAgICAudGV4dChjeCwgY3kgLSA0OCwgJ1RVQkVSIFRPVVJOQU1FTlQnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdCYW5nZXJzLCBJbXBhY3QsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzQ4cHgnLFxuICAgICAgICBjb2xvcjogJyNmZmJlMGInLFxuICAgICAgICBzdHJva2U6ICcjMmIxMjA1JyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA4LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIHRoaXMuYWRkLnJlY3RhbmdsZShjeCwgY3kgKyAxNiwgNDIwLCAyNCwgMHgzYjIwMTApLnNldFN0cm9rZVN0eWxlKDMsIDB4ZjRhMjYxKTtcbiAgICBjb25zdCBiYXJGaWxsID0gdGhpcy5hZGQucmVjdGFuZ2xlKGN4IC0gMjA0LCBjeSArIDE2LCA0LCAxNiwgMHhmZjdiMDApLnNldE9yaWdpbigwLCAwLjUpO1xuICAgIGNvbnN0IHN0YXR1c1RleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoY3gsIGN5ICsgNTYsICdIRUFUSU5HIFRIRSBCUk9USC4uLicsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxOHB4JyxcbiAgICAgICAgY29sb3I6ICcjZmZlOGMyJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICB0aGlzLmxvYWQub24oJ3Byb2dyZXNzJywgKHZhbDogbnVtYmVyKSA9PiB7XG4gICAgICBiYXJGaWxsLndpZHRoID0gTWF0aC5tYXgoOCwgNDA4ICogdmFsKTtcbiAgICAgIHRpdGxlLnNldFNjYWxlKDEgKyBNYXRoLnNpbih2YWwgKiBNYXRoLlBJKSAqIDAuMDMpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5sb2FkLm9uKCdjb21wbGV0ZScsICgpID0+IHtcbiAgICAgIHN0YXR1c1RleHQuc2V0VGV4dCgnUkVBRFkgVE8gQk9JTCEnKTtcbiAgICB9KTtcblxuICAgIC8vIENvcmUgYXJlbmEsIGRpc2ggcHJvcHMsIGFuZCBhbGwgOCBsaWdodHdlaWdodCBiYXNlIHBvcnRyYWl0c1xuICAgIHRoaXMubG9hZC5pbWFnZSgna2l0Y2hlbl9wb3RfYXJlbmEnLCAnYXNzZXRzL2JhY2tncm91bmRzL2tpdGNoZW5fcG90X2FyZW5hLnBuZycpO1xuICAgIHRoaXMubG9hZC5zcHJpdGVzaGVldCgnZmluaXNoZWRfZGlzaGVzJywgJ2Fzc2V0cy9zcHJpdGVzL3Byb3BzL2ZpbmlzaGVkX2Rpc2hlc180eDEucG5nJywge1xuICAgICAgZnJhbWVXaWR0aDogNTEyLFxuICAgICAgZnJhbWVIZWlnaHQ6IDUxMixcbiAgICAgIGVuZEZyYW1lOiAzLFxuICAgIH0pO1xuXG4gICAgZm9yIChjb25zdCBmIG9mIEZJR0hURVJTKSB7XG4gICAgICB0aGlzLmxvYWQuaW1hZ2UoZi5pZCwgYGFzc2V0cy9zcHJpdGVzL2ZpZ2h0ZXJzLyR7Zi5pZH0ucG5nYCk7XG4gICAgfVxuXG4gICAgLy8gUHJlbG9hZCB0aXRsZSBzaG93Y2FzZSBwYWlyIGFuaW1hdGlvbnMgc28gVGl0bGVTY3JlZW4gYm9vdHMgZmFzdCAmIGFuaW1hdGVkXG4gICAgcXVldWVGaWdodGVyQW5pbVRleHR1cmVzKHRoaXMsICdydXNzZXRfYnJ1aXNlcicpO1xuICAgIHF1ZXVlRmlnaHRlckFuaW1UZXh0dXJlcyh0aGlzLCAnc3dlZXRfc3B1ZCcpO1xuXG4gICAgLy8gQXVkaW9cbiAgICB0aGlzLmxvYWQuYXVkaW8oJ2JnbV9hcmVuYScsICdhc3NldHMvYXVkaW8vYmdtX2FyZW5hLm1wMycpO1xuICAgIGNvbnN0IGF1ZGlvS2V5cyA9IFtcbiAgICAgICdzZnhfcHVuY2gud2F2JyxcbiAgICAgICdzZnhfa2ljay53YXYnLFxuICAgICAgJ3NmeF9oZWF2eS53YXYnLFxuICAgICAgJ3NmeF9ibG9jay53YXYnLFxuICAgICAgJ3NmeF9zcGVjaWFsLndhdicsXG4gICAgICAnc2Z4X2tvLndhdicsXG4gICAgICAnc2Z4X2ZpbmlzaGVyLndhdicsXG4gICAgICAnc2Z4X3JvdW5kX3N0YXJ0LndhdicsXG4gICAgICAnc2Z4X3VpX2hvdmVyLndhdicsXG4gICAgICAnc2Z4X3VpX3NlbGVjdC53YXYnLFxuICAgICAgJ3NmeF9qdW1wLndhdicsXG4gICAgICAnc2Z4X2Rhc2gud2F2JyxcbiAgICAgICd2b19yb3VuZDEubXAzJyxcbiAgICAgICd2b19yb3VuZDIubXAzJyxcbiAgICAgICd2b19maW5hbC5tcDMnLFxuICAgICAgJ3ZvX2ZpbmlzaC5tcDMnLFxuICAgICAgJ3ZvX21hc2hlZC5tcDMnLFxuICAgICAgJ3ZvX2tvLm1wMycsXG4gICAgXTtcbiAgICBmb3IgKGNvbnN0IGZpbGUgb2YgYXVkaW9LZXlzKSB7XG4gICAgICBjb25zdCBrZXkgPSBmaWxlLnJlcGxhY2UoL1xcLih3YXZ8bXAzKSQvLCAnJyk7XG4gICAgICB0aGlzLmxvYWQuYXVkaW8oa2V5LCBgYXNzZXRzL2F1ZGlvLyR7ZmlsZX1gKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgY3JlYXRlKCk6IHZvaWQge1xuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ3NwYXJrX2RvdCcpKSB7XG4gICAgICBjb25zdCBnID0gdGhpcy5tYWtlLmdyYXBoaWNzKHsgeDogMCwgeTogMCB9LCBmYWxzZSk7XG4gICAgICBnLmZpbGxTdHlsZSgweGZmZmZmZiwgMSk7XG4gICAgICBnLmZpbGxDaXJjbGUoMTIsIDEyLCAxMCk7XG4gICAgICBnLmdlbmVyYXRlVGV4dHVyZSgnc3BhcmtfZG90JywgMjQsIDI0KTtcbiAgICAgIGcuZGVzdHJveSgpO1xuICAgIH1cbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdzdGVhbV9wdWZmJykpIHtcbiAgICAgIGNvbnN0IGcgPSB0aGlzLm1ha2UuZ3JhcGhpY3MoeyB4OiAwLCB5OiAwIH0sIGZhbHNlKTtcbiAgICAgIGcuZmlsbFN0eWxlKDB4ZmZmZmZmLCAwLjQ1KTtcbiAgICAgIGcuZmlsbENpcmNsZSgyNCwgMjQsIDIyKTtcbiAgICAgIGcuZmlsbFN0eWxlKDB4ZmZmZmZmLCAwLjI1KTtcbiAgICAgIGcuZmlsbENpcmNsZSgyNCwgMjQsIDE0KTtcbiAgICAgIGcuZ2VuZXJhdGVUZXh0dXJlKCdzdGVhbV9wdWZmJywgNDgsIDQ4KTtcbiAgICAgIGcuZGVzdHJveSgpO1xuICAgIH1cbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdncmVhc2VfZHJvcCcpKSB7XG4gICAgICBjb25zdCBnID0gdGhpcy5tYWtlLmdyYXBoaWNzKHsgeDogMCwgeTogMCB9LCBmYWxzZSk7XG4gICAgICBnLmZpbGxTdHlsZSgweGZmYmUwYiwgMSk7XG4gICAgICBnLmZpbGxDaXJjbGUoMTAsIDEwLCA4KTtcbiAgICAgIGcubGluZVN0eWxlKDIsIDB4N2MyZDEyLCAxKTtcbiAgICAgIGcuc3Ryb2tlQ2lyY2xlKDEwLCAxMCwgOCk7XG4gICAgICBnLmdlbmVyYXRlVGV4dHVyZSgnZ3JlYXNlX2Ryb3AnLCAyMCwgMjApO1xuICAgICAgZy5kZXN0cm95KCk7XG4gICAgfVxuXG4gICAgZW5zdXJlRmlnaHRlckFuaW1hdGlvbnModGhpcywgJ3J1c3NldF9icnVpc2VyJyk7XG4gICAgZW5zdXJlRmlnaHRlckFuaW1hdGlvbnModGhpcywgJ3N3ZWV0X3NwdWQnKTtcblxuICAgIC8vIEF3YWl0IGZvbnRzIGJyaWVmbHkgd2l0aG91dCBibG9ja2luZyBzdGFydHVwXG4gICAgaWYgKGRvY3VtZW50LmZvbnRzICYmIGRvY3VtZW50LmZvbnRzLnJlYWR5KSB7XG4gICAgICBQcm9taXNlLnJhY2UoW1xuICAgICAgICBkb2N1bWVudC5mb250cy5yZWFkeSxcbiAgICAgICAgbmV3IFByb21pc2U8dm9pZD4oKHJlc29sdmUpID0+IHNldFRpbWVvdXQocmVzb2x2ZSwgMTgwKSksXG4gICAgICBdKS50aGVuKCgpID0+IHtcbiAgICAgICAgdGhpcy5zY2VuZS5zdGFydCgnVGl0bGVTY2VuZScpO1xuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuc2NlbmUuc3RhcnQoJ1RpdGxlU2NlbmUnKTtcbiAgICB9XG4gIH1cbn1cbiIsICJpbXBvcnQgdHlwZSB7IEZpZ2h0ZXJEZWYgfSBmcm9tICcuL3R5cGVzJztcblxuZXhwb3J0IGNvbnN0IEZJR0hURVJTOiBGaWdodGVyRGVmW10gPSBbXG4gIHtcbiAgICBpZDogJ3J1c3NldF9icnVpc2VyJyxcbiAgICBuYW1lOiAnUnVzc2V0IEJydWlzZXInLFxuICAgIHRpdGxlOiAnSGVhdnl3ZWlnaHQgVHViZXInLFxuICAgIGFyY2hldHlwZTogJ0JyYXdsZXInLFxuICAgIGFjY2VudENvbG9yOiAweGU2Mzk0NixcbiAgICBhY2NlbnRIZXg6ICcjZTYzOTQ2JyxcbiAgICBtYXhIcDogMTE1LFxuICAgIHdhbGtTcGVlZDogMjgwLFxuICAgIGp1bXBWZWxvY2l0eTogLTY0MCxcbiAgICBwdW5jaERhbWFnZTogOSxcbiAgICBraWNrRGFtYWdlOiAxMyxcbiAgICBwdW5jaFJhbmdlOiAxMDUsXG4gICAga2lja1JhbmdlOiAxMjIsXG4gICAgdGFyZ2V0SGVpZ2h0UHg6IDE5NixcbiAgICBiYXNlQm9keUhlaWdodFB4OiAyNTEsXG4gICAgY29sbGlkZXJXOiA5MixcbiAgICBjb2xsaWRlckg6IDE3NSxcbiAgICBmaW5pc2hlckRpc2hGcmFtZTogMixcbiAgICBmaW5pc2hlclRpdGxlOiAnV2FmZmxlLUJha2VkIFdhbGxvcCcsXG4gICAgZmluaXNoZXJCYW5uZXI6ICdCQUtFRCBUTyBQRVJGRUNUSU9OIScsXG4gICAgZmluaXNoZXJGbGF2b3I6ICdTcGxpdCBvcGVuIHdpdGggYnV0dGVyLCBjaGVkZGFyICYgY2hpdmVzIScsXG4gICAgbW92ZUFuaW1LZXk6ICdydXNzZXRfYnJ1aXNlcl9tb3ZlJyxcbiAgICBhdHRhY2tBbmltS2V5OiAncnVzc2V0X2JydWlzZXJfYXRrJyxcbiAgICBzcGVjaWFsczogW1xuICAgICAge1xuICAgICAgICBpZDogJ3RhdGVyX2hheW1ha2VyJyxcbiAgICAgICAgbmFtZTogJ1RhdGVyIEhheW1ha2VyJyxcbiAgICAgICAgY29zdDogMjUsXG4gICAgICAgIGRhbWFnZTogMTgsXG4gICAgICAgIGtub2NrYmFja1g6IDM0MCxcbiAgICAgICAga25vY2tiYWNrWTogLTE4MCxcbiAgICAgICAga2luZDogJ2x1bmdlX3N0cmlrZScsXG4gICAgICAgIGNvbG9yOiAweGU2Mzk0NixcbiAgICAgICAgZGVzY3JpcHRpb246ICdBcm1vcmVkIGx1bmdpbmcgaGVhdnkgcmlnaHQgaG9vaycsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2VhcnRocXVha2VfbWFzaCcsXG4gICAgICAgIG5hbWU6ICdFYXJ0aHF1YWtlIE1hc2gnLFxuICAgICAgICBjb3N0OiA0MCxcbiAgICAgICAgZGFtYWdlOiAyMixcbiAgICAgICAga25vY2tiYWNrWDogMjgwLFxuICAgICAgICBrbm9ja2JhY2tZOiAtMzYwLFxuICAgICAgICBraW5kOiAnZ3JvdW5kX3dhdmUnLFxuICAgICAgICBjb2xvcjogMHhmNGEyNjEsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnR3JvdW5kIHBvdW5kIGxhdW5jaGluZyBhIHBvdC1mbG9vciBzaG9ja3dhdmUnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdydXNzZXRfcmFtcGFnZScsXG4gICAgICAgIG5hbWU6ICdSdXNzZXQgUmFtcGFnZScsXG4gICAgICAgIGNvc3Q6IDY1LFxuICAgICAgICBkYW1hZ2U6IDMyLFxuICAgICAgICBrbm9ja2JhY2tYOiA0MjAsXG4gICAgICAgIGtub2NrYmFja1k6IC0yNDAsXG4gICAgICAgIGtpbmQ6ICdyYXBpZF9mbHVycnknLFxuICAgICAgICBjb2xvcjogMHhmZmJlMGIsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnVW5zdG9wcGFibGUgNC1oaXQgY2hhbXBpb25zaGlwIGNvbWJvJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnc3dlZXRfc3B1ZCcsXG4gICAgbmFtZTogJ1N3ZWV0IFNwdWQnLFxuICAgIHRpdGxlOiAnQ2FyYW1lbCBTdHJpa2VyJyxcbiAgICBhcmNoZXR5cGU6ICdSdXNoZG93bicsXG4gICAgYWNjZW50Q29sb3I6IDB4ZmY3YjAwLFxuICAgIGFjY2VudEhleDogJyNmZjdiMDAnLFxuICAgIG1heEhwOiA5NSxcbiAgICB3YWxrU3BlZWQ6IDM3NSxcbiAgICBqdW1wVmVsb2NpdHk6IC03MDAsXG4gICAgcHVuY2hEYW1hZ2U6IDcsXG4gICAga2lja0RhbWFnZTogMTEsXG4gICAgcHVuY2hSYW5nZTogOTgsXG4gICAga2lja1JhbmdlOiAxMjAsXG4gICAgdGFyZ2V0SGVpZ2h0UHg6IDE5MixcbiAgICBiYXNlQm9keUhlaWdodFB4OiAyNjAsXG4gICAgY29sbGlkZXJXOiA4NCxcbiAgICBjb2xsaWRlckg6IDE3MixcbiAgICBmaW5pc2hlckRpc2hGcmFtZTogMixcbiAgICBmaW5pc2hlclRpdGxlOiAnQ2FuZGllZCBUb3JjaCcsXG4gICAgZmluaXNoZXJCYW5uZXI6ICdDQVJBTUVMSVpFRCEnLFxuICAgIGZpbmlzaGVyRmxhdm9yOiAnR2xhemVkIGFuZCBiYWtlZCB3aXRoIHNpenpsaW5nIHN3ZWV0IGhlYXQhJyxcbiAgICBtb3ZlQW5pbUtleTogJ3N3ZWV0X3NwdWRfbW92ZScsXG4gICAgYXR0YWNrQW5pbUtleTogJ3N3ZWV0X3NwdWRfYXRrJyxcbiAgICBzcGVjaWFsczogW1xuICAgICAge1xuICAgICAgICBpZDogJ2NhcmFtZWxfZGFzaCcsXG4gICAgICAgIG5hbWU6ICdDYXJhbWVsaXplZCBEYXNoJyxcbiAgICAgICAgY29zdDogMjUsXG4gICAgICAgIGRhbWFnZTogMTYsXG4gICAgICAgIGtub2NrYmFja1g6IDI5MCxcbiAgICAgICAga25vY2tiYWNrWTogLTE2MCxcbiAgICAgICAga2luZDogJ2Rhc2hfc2xhc2gnLFxuICAgICAgICBjb2xvcjogMHhmZjdiMDAsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnQmxhemluZyBoaWdoLXNwZWVkIGVsYm93IHN0cmVhaycsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3N3ZWV0X3VwcGVyY3V0JyxcbiAgICAgICAgbmFtZTogJ1N3ZWV0LVNwb3QgVXBwZXInLFxuICAgICAgICBjb3N0OiA0MCxcbiAgICAgICAgZGFtYWdlOiAyMyxcbiAgICAgICAga25vY2tiYWNrWDogMjIwLFxuICAgICAgICBrbm9ja2JhY2tZOiAtNDQwLFxuICAgICAgICBraW5kOiAncmlzaW5nX3VwcGVyY3V0JyxcbiAgICAgICAgY29sb3I6IDB4ZmZiZTBiLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ1NvYXJpbmcgZmllcnkgYW50aS1haXIgdXBwZXJjdXQnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd5YW1fY3ljbG9uZScsXG4gICAgICAgIG5hbWU6ICdZYW0gQ3ljbG9uZScsXG4gICAgICAgIGNvc3Q6IDY1LFxuICAgICAgICBkYW1hZ2U6IDMwLFxuICAgICAgICBrbm9ja2JhY2tYOiAzODAsXG4gICAgICAgIGtub2NrYmFja1k6IC0yODAsXG4gICAgICAgIGtpbmQ6ICdzcGluX2N5Y2xvbmUnLFxuICAgICAgICBjb2xvcjogMHhmZjU0MDAsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnV2hpcmxpbmcgc3Bpbm5pbmcta2ljayBzdWdhciB0ZW1wZXN0JyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAneXVrb25fa25pZ2h0JyxcbiAgICBuYW1lOiAnWXVrb24gS25pZ2h0JyxcbiAgICB0aXRsZTogJ0dvbGRlbiBQYWxhZGluJyxcbiAgICBhcmNoZXR5cGU6ICdWYW5ndWFyZCcsXG4gICAgYWNjZW50Q29sb3I6IDB4ZjRjNDMwLFxuICAgIGFjY2VudEhleDogJyNmNGM0MzAnLFxuICAgIG1heEhwOiAxMTgsXG4gICAgd2Fsa1NwZWVkOiAyNjUsXG4gICAganVtcFZlbG9jaXR5OiAtNjIwLFxuICAgIHB1bmNoRGFtYWdlOiA5LFxuICAgIGtpY2tEYW1hZ2U6IDEyLFxuICAgIHB1bmNoUmFuZ2U6IDExMixcbiAgICBraWNrUmFuZ2U6IDEyNixcbiAgICB0YXJnZXRIZWlnaHRQeDogMjAyLFxuICAgIGJhc2VCb2R5SGVpZ2h0UHg6IDMxNCxcbiAgICBjb2xsaWRlclc6IDk2LFxuICAgIGNvbGxpZGVySDogMTgwLFxuICAgIGZpbmlzaGVyRGlzaEZyYW1lOiAwLFxuICAgIGZpbmlzaGVyVGl0bGU6ICdSb3lhbCBGcnkgU2xpY2VyJyxcbiAgICBmaW5pc2hlckJhbm5lcjogJ0ZSSUVEIElOIEdPTEQhJyxcbiAgICBmaW5pc2hlckZsYXZvcjogJ0RpY2VkIGJ5IHRoZSBnb2xkZW4gY2xlYXZlciBpbnRvIGNyaXNwIGZyaWVzIScsXG4gICAgbW92ZUFuaW1LZXk6ICd5dWtvbl9rbmlnaHRfbW92ZScsXG4gICAgYXR0YWNrQW5pbUtleTogJ3l1a29uX2tuaWdodF9hdGsnLFxuICAgIHNwZWNpYWxzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnYnV0dGVyX2Jhc2gnLFxuICAgICAgICBuYW1lOiAnQnV0dGVyLVNoaWVsZCBCYXNoJyxcbiAgICAgICAgY29zdDogMjUsXG4gICAgICAgIGRhbWFnZTogMTcsXG4gICAgICAgIGtub2NrYmFja1g6IDM2MCxcbiAgICAgICAga25vY2tiYWNrWTogLTE1MCxcbiAgICAgICAga2luZDogJ3NoaWVsZF9iYXNoJyxcbiAgICAgICAgY29sb3I6IDB4ZmZlNjZkLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0FybW9yZWQgYnV0dGVyLXNoaWVsZCBjaGFyZ2UgZm9yd2FyZCcsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2dvbGRlbl9jbGVhdmUnLFxuICAgICAgICBuYW1lOiAnR29sZGVuIENsZWF2ZScsXG4gICAgICAgIGNvc3Q6IDQwLFxuICAgICAgICBkYW1hZ2U6IDI0LFxuICAgICAgICBrbm9ja2JhY2tYOiAzMDAsXG4gICAgICAgIGtub2NrYmFja1k6IC0yNTAsXG4gICAgICAgIGtpbmQ6ICdvdmVyaGVhZF9jbGVhdmUnLFxuICAgICAgICBjb2xvcjogMHhmNGM0MzAsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnV2lkZSBvdmVyaGVhZCBnb2xkZW4gc3BhdHVsYSBhcmMnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzb3ZlcmVpZ25fbWVsdCcsXG4gICAgICAgIG5hbWU6ICdTb3ZlcmVpZ24gTWVsdCcsXG4gICAgICAgIGNvc3Q6IDY1LFxuICAgICAgICBkYW1hZ2U6IDMxLFxuICAgICAgICBrbm9ja2JhY2tYOiA0MDAsXG4gICAgICAgIGtub2NrYmFja1k6IC0zNDAsXG4gICAgICAgIGtpbmQ6ICdncm91bmRfd2F2ZScsXG4gICAgICAgIGNvbG9yOiAweGZmZDE2NixcbiAgICAgICAgZGVzY3JpcHRpb246ICdTZWlzbWljIG1lbHRlZC1idXR0ZXIgc2hvY2t3YXZlIHNsYW0nLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdwdXJwbGVfbWFqZXN0eScsXG4gICAgbmFtZTogJ1B1cnBsZSBNYWplc3R5JyxcbiAgICB0aXRsZTogJ1NvdmVyZWlnbiBTcHVkJyxcbiAgICBhcmNoZXR5cGU6ICdSZWdhbCBab25lcicsXG4gICAgYWNjZW50Q29sb3I6IDB4OWQ0ZWRkLFxuICAgIGFjY2VudEhleDogJyM5ZDRlZGQnLFxuICAgIG1heEhwOiAxMDIsXG4gICAgd2Fsa1NwZWVkOiAzMTAsXG4gICAganVtcFZlbG9jaXR5OiAtNjYwLFxuICAgIHB1bmNoRGFtYWdlOiA4LFxuICAgIGtpY2tEYW1hZ2U6IDExLFxuICAgIHB1bmNoUmFuZ2U6IDEwMixcbiAgICBraWNrUmFuZ2U6IDExOCxcbiAgICB0YXJnZXRIZWlnaHRQeDogMTkyLFxuICAgIGJhc2VCb2R5SGVpZ2h0UHg6IDIwOSxcbiAgICBjb2xsaWRlclc6IDg4LFxuICAgIGNvbGxpZGVySDogMTcyLFxuICAgIGZpbmlzaGVyRGlzaEZyYW1lOiAzLFxuICAgIGZpbmlzaGVyVGl0bGU6ICdSb3lhbCBLZXR0bGUgU2xpY2UnLFxuICAgIGZpbmlzaGVyQmFubmVyOiAnQ0hJUFMgJiBDUk9XTkVEIScsXG4gICAgZmluaXNoZXJGbGF2b3I6ICdNYW5kb2xpbmUtc2xpY2VkIGludG8gcm95YWwgcHVycGxlIGtldHRsZSBjaGlwcyEnLFxuICAgIG1vdmVBbmltS2V5OiAncHVycGxlX21hamVzdHlfbW92ZScsXG4gICAgYXR0YWNrQW5pbUtleTogJ3B1cnBsZV9tYWplc3R5X2F0aycsXG4gICAgc3BlY2lhbHM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzdGFyY2hfd2F2ZScsXG4gICAgICAgIG5hbWU6ICdTdGFyY2ggV2F2ZScsXG4gICAgICAgIGNvc3Q6IDI1LFxuICAgICAgICBkYW1hZ2U6IDE1LFxuICAgICAgICBrbm9ja2JhY2tYOiAyNjAsXG4gICAgICAgIGtub2NrYmFja1k6IC0xNDAsXG4gICAgICAgIGtpbmQ6ICdwcm9qZWN0aWxlX3dhdmUnLFxuICAgICAgICBjb2xvcjogMHhjNzdkZmYsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnTGF1bmNoZXMgYSBnbG93aW5nIHZpb2xldCBzdGFyY2ggcHJvamVjdGlsZScsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3JlZ2FsX3NsYW0nLFxuICAgICAgICBuYW1lOiAnUmVnYWwgU2xhbScsXG4gICAgICAgIGNvc3Q6IDQwLFxuICAgICAgICBkYW1hZ2U6IDIyLFxuICAgICAgICBrbm9ja2JhY2tYOiAyNTAsXG4gICAgICAgIGtub2NrYmFja1k6IC0zODAsXG4gICAgICAgIGtpbmQ6ICd0ZWxla2luZXRpY19zbGFtJyxcbiAgICAgICAgY29sb3I6IDB4OWQ0ZWRkLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0ltcGVyaWFsIGxlYXAgYW5kIGRvd253YXJkIHNob2NrIHNsYW0nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyb3lhbF9kZWNyZWUnLFxuICAgICAgICBuYW1lOiAnUm95YWwgRGVjcmVlJyxcbiAgICAgICAgY29zdDogNjUsXG4gICAgICAgIGRhbWFnZTogMzAsXG4gICAgICAgIGtub2NrYmFja1g6IDM1MCxcbiAgICAgICAga25vY2tiYWNrWTogLTMyMCxcbiAgICAgICAga2luZDogJ3RyaXBsZV9waWxsYXJzJyxcbiAgICAgICAgY29sb3I6IDB4ZTBhYWZmLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ1N1bW1vbnMgMyBjYXNjYWRpbmcgcm95YWwgc3RhcmNoIHBpbGxhcnMnLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdmaW5nZXJsaW5nX25pbmphJyxcbiAgICBuYW1lOiAnRmluZ2VybGluZyBOaW5qYScsXG4gICAgdGl0bGU6ICdTa2V3ZXIgU2hpbm9iaScsXG4gICAgYXJjaGV0eXBlOiAnU3BlZWRzdGVyJyxcbiAgICBhY2NlbnRDb2xvcjogMHgzYTg2ZmYsXG4gICAgYWNjZW50SGV4OiAnIzNhODZmZicsXG4gICAgbWF4SHA6IDkwLFxuICAgIHdhbGtTcGVlZDogNDAwLFxuICAgIGp1bXBWZWxvY2l0eTogLTcyMCxcbiAgICBwdW5jaERhbWFnZTogNyxcbiAgICBraWNrRGFtYWdlOiAxMCxcbiAgICBwdW5jaFJhbmdlOiAxMDQsXG4gICAga2lja1JhbmdlOiAxMjIsXG4gICAgdGFyZ2V0SGVpZ2h0UHg6IDE4NCxcbiAgICBiYXNlQm9keUhlaWdodFB4OiAxODUsXG4gICAgY29sbGlkZXJXOiA4MCxcbiAgICBjb2xsaWRlckg6IDE2MixcbiAgICBmaW5pc2hlckRpc2hGcmFtZTogMCxcbiAgICBmaW5pc2hlclRpdGxlOiAnSnVsaWVubmUgQmxpdHonLFxuICAgIGZpbmlzaGVyQmFubmVyOiAnSlVMSUVOTkVEIScsXG4gICAgZmluaXNoZXJGbGF2b3I6ICdIeXBlci1zbGljZWQgaW50byBjcmlzcCBzaG9lc3RyaW5nIGZyaWVzIScsXG4gICAgbW92ZUFuaW1LZXk6ICdmaW5nZXJsaW5nX25pbmphX21vdmUnLFxuICAgIGF0dGFja0FuaW1LZXk6ICdmaW5nZXJsaW5nX25pbmphX2F0aycsXG4gICAgc3BlY2lhbHM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyYXBpZF9tdWx0aV9raWNrJyxcbiAgICAgICAgbmFtZTogJ1JhcGlkIE11bHRpLUtpY2snLFxuICAgICAgICBjb3N0OiAyNSxcbiAgICAgICAgZGFtYWdlOiAxOCxcbiAgICAgICAga25vY2tiYWNrWDogMjgwLFxuICAgICAgICBrbm9ja2JhY2tZOiAtMTgwLFxuICAgICAgICBraW5kOiAncmFwaWRfZmx1cnJ5JyxcbiAgICAgICAgY29sb3I6IDB4M2E4NmZmLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0xpZ2h0bmluZy1mYXN0IDQtc3RyaWtlIHNoaW5vYmkgY29tYm8nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzbW9rZV92YW5pc2gnLFxuICAgICAgICBuYW1lOiAnU21va2UtU3RlYW0gVmFuaXNoJyxcbiAgICAgICAgY29zdDogNDAsXG4gICAgICAgIGRhbWFnZTogMjEsXG4gICAgICAgIGtub2NrYmFja1g6IDMxMCxcbiAgICAgICAga25vY2tiYWNrWTogLTIyMCxcbiAgICAgICAga2luZDogJ3Ntb2tlX2FtYnVzaCcsXG4gICAgICAgIGNvbG9yOiAweDhlY2FlNixcbiAgICAgICAgZGVzY3JpcHRpb246ICdUZWxlcG9ydHMgYmVoaW5kIGZvZSBpbiBhIHB1ZmYgb2Ygc3RlYW0nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdza2V3ZXJfYmFycmFnZScsXG4gICAgICAgIG5hbWU6ICdTa2V3ZXIgQmFycmFnZScsXG4gICAgICAgIGNvc3Q6IDY1LFxuICAgICAgICBkYW1hZ2U6IDI4LFxuICAgICAgICBrbm9ja2JhY2tYOiAzNDAsXG4gICAgICAgIGtub2NrYmFja1k6IC0yMDAsXG4gICAgICAgIGtpbmQ6ICdtdWx0aV9wcm9qZWN0aWxlcycsXG4gICAgICAgIGNvbG9yOiAweGZmMDA2ZSxcbiAgICAgICAgZGVzY3JpcHRpb246ICdIdXJscyAzIHJhem9yLXNoYXJwIGJhbWJvbyBza2V3ZXJzJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnY3Jpc3B5X2N1cmx5JyxcbiAgICBuYW1lOiAnQ3Jpc3B5IEN1cmx5JyxcbiAgICB0aXRsZTogJ1NwaXJhbCBTaXp6bGVyJyxcbiAgICBhcmNoZXR5cGU6ICdUcmlja3N0ZXInLFxuICAgIGFjY2VudENvbG9yOiAweGZmOWYxYyxcbiAgICBhY2NlbnRIZXg6ICcjZmY5ZjFjJyxcbiAgICBtYXhIcDogOTYsXG4gICAgd2Fsa1NwZWVkOiAzNDUsXG4gICAganVtcFZlbG9jaXR5OiAtNjgwLFxuICAgIHB1bmNoRGFtYWdlOiA4LFxuICAgIGtpY2tEYW1hZ2U6IDExLFxuICAgIHB1bmNoUmFuZ2U6IDEwMCxcbiAgICBraWNrUmFuZ2U6IDExOCxcbiAgICB0YXJnZXRIZWlnaHRQeDogMTk0LFxuICAgIGJhc2VCb2R5SGVpZ2h0UHg6IDI2MCxcbiAgICBjb2xsaWRlclc6IDg2LFxuICAgIGNvbGxpZGVySDogMTcyLFxuICAgIGZpbmlzaGVyRGlzaEZyYW1lOiAwLFxuICAgIGZpbmlzaGVyVGl0bGU6ICdEZWVwLUZyeWVyIER1bmsnLFxuICAgIGZpbmlzaGVyQmFubmVyOiAnRVhUUkEgQ1JJU1BZIScsXG4gICAgZmluaXNoZXJGbGF2b3I6ICdTaXp6bGVkIGdvbGRlbi1icm93biBpbiB0aGUgZnJ5ZXIgYmFza2V0IScsXG4gICAgbW92ZUFuaW1LZXk6ICdjcmlzcHlfY3VybHlfbW92ZScsXG4gICAgYXR0YWNrQW5pbUtleTogJ2NyaXNweV9jdXJseV9hdGsnLFxuICAgIHNwZWNpYWxzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAnc3BpcmFsX2Jvb21lcmFuZycsXG4gICAgICAgIG5hbWU6ICdTcGlyYWwgQm9vbWVyYW5nJyxcbiAgICAgICAgY29zdDogMjUsXG4gICAgICAgIGRhbWFnZTogMTYsXG4gICAgICAgIGtub2NrYmFja1g6IDIyMCxcbiAgICAgICAga25vY2tiYWNrWTogLTE0MCxcbiAgICAgICAga2luZDogJ2Jvb21lcmFuZycsXG4gICAgICAgIGNvbG9yOiAweGZmYmY2OSxcbiAgICAgICAgZGVzY3JpcHRpb246ICdUaHJvd3MgYSByZXR1cm5pbmcgY3Jpc3B5IHNwaXJhbCBmcnknLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdzaXp6bGVfc3BpbicsXG4gICAgICAgIG5hbWU6ICdTaXp6bGUgU3BpbicsXG4gICAgICAgIGNvc3Q6IDQwLFxuICAgICAgICBkYW1hZ2U6IDIyLFxuICAgICAgICBrbm9ja2JhY2tYOiAzMjAsXG4gICAgICAgIGtub2NrYmFja1k6IC0yNDAsXG4gICAgICAgIGtpbmQ6ICdzcGluX2N5Y2xvbmUnLFxuICAgICAgICBjb2xvcjogMHhmZjlmMWMsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnQWR2YW5jaW5nIHNjb3JjaGluZyBjdXJseS1mcnkgdG9ybmFkbycsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2ZyeWVyX2JhcnJhZ2UnLFxuICAgICAgICBuYW1lOiAnRnJ5ZXIgQmFycmFnZScsXG4gICAgICAgIGNvc3Q6IDY1LFxuICAgICAgICBkYW1hZ2U6IDI5LFxuICAgICAgICBrbm9ja2JhY2tYOiAzNjAsXG4gICAgICAgIGtub2NrYmFja1k6IC0yNTAsXG4gICAgICAgIGtpbmQ6ICdtdWx0aV9wcm9qZWN0aWxlcycsXG4gICAgICAgIGNvbG9yOiAweGZmNTQwMCxcbiAgICAgICAgZGVzY3JpcHRpb246ICdTcHJheXMgYSB0cmlwbGUgdm9sbGV5IG9mIHNpenpsaW5nIHNwaXJhbHMnLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuICB7XG4gICAgaWQ6ICdib2lsZWRfc2FnZScsXG4gICAgbmFtZTogJ0JvaWxlZCBTYWdlJyxcbiAgICB0aXRsZTogJ0Jyb3RoIE15c3RpYycsXG4gICAgYXJjaGV0eXBlOiAnQ29udHJvbGxlcicsXG4gICAgYWNjZW50Q29sb3I6IDB4MmVjNGI2LFxuICAgIGFjY2VudEhleDogJyMyZWM0YjYnLFxuICAgIG1heEhwOiAxMDQsXG4gICAgd2Fsa1NwZWVkOiAyOTUsXG4gICAganVtcFZlbG9jaXR5OiAtNjUwLFxuICAgIHB1bmNoRGFtYWdlOiA4LFxuICAgIGtpY2tEYW1hZ2U6IDExLFxuICAgIHB1bmNoUmFuZ2U6IDExNCxcbiAgICBraWNrUmFuZ2U6IDEyOCxcbiAgICB0YXJnZXRIZWlnaHRQeDogMTk2LFxuICAgIGJhc2VCb2R5SGVpZ2h0UHg6IDMwNyxcbiAgICBjb2xsaWRlclc6IDkwLFxuICAgIGNvbGxpZGVySDogMTc2LFxuICAgIGZpbmlzaGVyRGlzaEZyYW1lOiAxLFxuICAgIGZpbmlzaGVyVGl0bGU6ICdQcmVzc3VyZSBDb29rZXInLFxuICAgIGZpbmlzaGVyQmFubmVyOiAnU1RFQU1FRCAmIE1BU0hFRCEnLFxuICAgIGZpbmlzaGVyRmxhdm9yOiAnU3RlYW1lZCBmbHVmZnkgd2l0aCBtZWx0aW5nIGJ1dHRlciAmIGdyYXZ5IScsXG4gICAgbW92ZUFuaW1LZXk6ICdib2lsZWRfc2FnZV9tb3ZlJyxcbiAgICBhdHRhY2tBbmltS2V5OiAnYm9pbGVkX3NhZ2VfYXRrJyxcbiAgICBzcGVjaWFsczogW1xuICAgICAge1xuICAgICAgICBpZDogJ3N0ZWFtX2J1cnN0JyxcbiAgICAgICAgbmFtZTogJ1N0ZWFtIEJ1cnN0JyxcbiAgICAgICAgY29zdDogMjUsXG4gICAgICAgIGRhbWFnZTogMTcsXG4gICAgICAgIGtub2NrYmFja1g6IDM2MCxcbiAgICAgICAga25vY2tiYWNrWTogLTI0MCxcbiAgICAgICAga2luZDogJ3N0ZWFtX2J1cnN0JyxcbiAgICAgICAgY29sb3I6IDB4Y2JmM2YwLFxuICAgICAgICBkZXNjcmlwdGlvbjogJzM2MFx1MDBCMCBzY2FsZGluZyBzdGVhbSBzaG9ja3dhdmUgcmluZycsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ2hvdF93YXRlcl9nZXlzZXInLFxuICAgICAgICBuYW1lOiAnSG90LVdhdGVyIEdleXNlcicsXG4gICAgICAgIGNvc3Q6IDQwLFxuICAgICAgICBkYW1hZ2U6IDIzLFxuICAgICAgICBrbm9ja2JhY2tYOiAxODAsXG4gICAgICAgIGtub2NrYmFja1k6IC00NTAsXG4gICAgICAgIGtpbmQ6ICdnZXlzZXJfdHJhcCcsXG4gICAgICAgIGNvbG9yOiAweDJlYzRiNixcbiAgICAgICAgZGVzY3JpcHRpb246ICdFcnVwdHMgYSBib2lsaW5nIGJyb3RoIGdleXNlciB1bmRlciBmb2UnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdyb2xsaW5nX2JvaWwnLFxuICAgICAgICBuYW1lOiAnUm9sbGluZyBCb2lsJyxcbiAgICAgICAgY29zdDogNjUsXG4gICAgICAgIGRhbWFnZTogMzAsXG4gICAgICAgIGtub2NrYmFja1g6IDM0MCxcbiAgICAgICAga25vY2tiYWNrWTogLTMxMCxcbiAgICAgICAga2luZDogJ3RyaXBsZV9waWxsYXJzJyxcbiAgICAgICAgY29sb3I6IDB4MDBmNWQ0LFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0Nhc2NhZGluZyB0cmlwbGUgcGlsbGFycyBvZiBib2lsaW5nIGJyb3RoJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcbiAge1xuICAgIGlkOiAnbWFzaGVkX2JlaGVtb3RoJyxcbiAgICBuYW1lOiAnTWFzaGVkIEJlaGVtb3RoJyxcbiAgICB0aXRsZTogJ0dyYXZ5IFRpdGFuJyxcbiAgICBhcmNoZXR5cGU6ICdHcmFwcGxlcicsXG4gICAgYWNjZW50Q29sb3I6IDB4YjU2NTFkLFxuICAgIGFjY2VudEhleDogJyNkNDg0M2UnLFxuICAgIG1heEhwOiAxMjgsXG4gICAgd2Fsa1NwZWVkOiAyMzUsXG4gICAganVtcFZlbG9jaXR5OiAtNTkwLFxuICAgIHB1bmNoRGFtYWdlOiAxMSxcbiAgICBraWNrRGFtYWdlOiAxNSxcbiAgICBwdW5jaFJhbmdlOiAxMTgsXG4gICAga2lja1JhbmdlOiAxMzIsXG4gICAgdGFyZ2V0SGVpZ2h0UHg6IDIxNCxcbiAgICBiYXNlQm9keUhlaWdodFB4OiAyNDQsXG4gICAgY29sbGlkZXJXOiAxMDgsXG4gICAgY29sbGlkZXJIOiAxOTIsXG4gICAgZmluaXNoZXJEaXNoRnJhbWU6IDEsXG4gICAgZmluaXNoZXJUaXRsZTogJ0NvbG9zc2FsIE1hc2gnLFxuICAgIGZpbmlzaGVyQmFubmVyOiAnTUFTSEVEIScsXG4gICAgZmluaXNoZXJGbGF2b3I6ICdQb3VuZGVkIGludG8gY3JlYW15IG1hc2hlZCBwb3RhdG9lcyAmIHJpY2ggZ3JhdnkhJyxcbiAgICBtb3ZlQW5pbUtleTogJ21hc2hlZF9iZWhlbW90aF9tb3ZlJyxcbiAgICBhdHRhY2tBbmltS2V5OiAnbWFzaGVkX2JlaGVtb3RoX2F0aycsXG4gICAgc3BlY2lhbHM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdncmF2eV9zbGFtJyxcbiAgICAgICAgbmFtZTogJ0dyYXZ5IFNsYW0nLFxuICAgICAgICBjb3N0OiAyNSxcbiAgICAgICAgZGFtYWdlOiAyMCxcbiAgICAgICAga25vY2tiYWNrWDogMzIwLFxuICAgICAgICBrbm9ja2JhY2tZOiAtMjIwLFxuICAgICAgICBraW5kOiAnb3ZlcmhlYWRfY2xlYXZlJyxcbiAgICAgICAgY29sb3I6IDB4YjU2NTFkLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0NydXNoaW5nIG1hc2hlci1jbHViIHNtYXNoICYgc3BsYXNoJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAndHViZXJfdG9zcycsXG4gICAgICAgIG5hbWU6ICdUdWJlciBUb3NzJyxcbiAgICAgICAgY29zdDogNDAsXG4gICAgICAgIGRhbWFnZTogMjYsXG4gICAgICAgIGtub2NrYmFja1g6IDQ2MCxcbiAgICAgICAga25vY2tiYWNrWTogLTM2MCxcbiAgICAgICAga2luZDogJ2dyYWJfdG9zcycsXG4gICAgICAgIGNvbG9yOiAweGUwN2E1ZixcbiAgICAgICAgZGVzY3JpcHRpb246ICdDaGFyZ2VzIGluIHRvIGdyYWIgYW5kIGh1cmwgb3Bwb25lbnQgYWNyb3NzIHRoZSBwb3QnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICdjb2xvc3NhbF9tYXNoJyxcbiAgICAgICAgbmFtZTogJ0NvbG9zc2FsIE1hc2gnLFxuICAgICAgICBjb3N0OiA2NSxcbiAgICAgICAgZGFtYWdlOiAzNSxcbiAgICAgICAga25vY2tiYWNrWDogNDQwLFxuICAgICAgICBrbm9ja2JhY2tZOiAtMzIwLFxuICAgICAgICBraW5kOiAnbHVuZ2Vfc3RyaWtlJyxcbiAgICAgICAgY29sb3I6IDB4ZmY5ZjFjLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ1Vuc3RvcHBhYmxlIGFybW9yZWQgc2hvdWxkZXIgJiBjbHViIHdyZWNraW5nIGJhbGwnLFxuICAgICAgfSxcbiAgICBdLFxuICB9LFxuXTtcblxuZXhwb3J0IGZ1bmN0aW9uIGdldEZpZ2h0ZXJEZWYoaWQ6IHN0cmluZyk6IEZpZ2h0ZXJEZWYge1xuICByZXR1cm4gRklHSFRFUlMuZmluZCgoZikgPT4gZi5pZCA9PT0gaWQpID8/IEZJR0hURVJTWzBdO1xufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IGdldEZpZ2h0ZXJEZWYgfSBmcm9tICcuL3Jvc3Rlcic7XG5pbXBvcnQgdHlwZSB7IEZpZ2h0ZXJJZCB9IGZyb20gJy4vdHlwZXMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIEFuaW1NZXRhIHtcbiAgbW92ZUZpbGU6IHN0cmluZztcbiAgbW92ZUZyYW1lczogbnVtYmVyO1xuICBhdGtGaWxlOiBzdHJpbmc7XG4gIGF0a0ZyYW1lczogbnVtYmVyO1xufVxuXG5leHBvcnQgY29uc3QgRklHSFRFUl9BTklNUzogUmVjb3JkPEZpZ2h0ZXJJZCwgQW5pbU1ldGE+ID0ge1xuICBydXNzZXRfYnJ1aXNlcjoge1xuICAgIG1vdmVGaWxlOiAncnVzc2V0X2JydWlzZXJfbW92ZV84eDQucG5nJyxcbiAgICBtb3ZlRnJhbWVzOiAyOCxcbiAgICBhdGtGaWxlOiAncnVzc2V0X2JydWlzZXJfYXRrXzh4NC5wbmcnLFxuICAgIGF0a0ZyYW1lczogMjcsXG4gIH0sXG4gIHN3ZWV0X3NwdWQ6IHtcbiAgICBtb3ZlRmlsZTogJ3N3ZWV0X3NwdWRfbW92ZV84eDQucG5nJyxcbiAgICBtb3ZlRnJhbWVzOiAyOSxcbiAgICBhdGtGaWxlOiAnc3dlZXRfc3B1ZF9hdGtfOHg0LnBuZycsXG4gICAgYXRrRnJhbWVzOiAyNixcbiAgfSxcbiAgeXVrb25fa25pZ2h0OiB7XG4gICAgbW92ZUZpbGU6ICd5dWtvbl9rbmlnaHRfbW92ZV84eDQucG5nJyxcbiAgICBtb3ZlRnJhbWVzOiAyNSxcbiAgICBhdGtGaWxlOiAneXVrb25fa25pZ2h0X2F0a18yeDIucG5nJyxcbiAgICBhdGtGcmFtZXM6IDQsXG4gIH0sXG4gIHB1cnBsZV9tYWplc3R5OiB7XG4gICAgbW92ZUZpbGU6ICdwdXJwbGVfbWFqZXN0eV9tb3ZlXzh4NC5wbmcnLFxuICAgIG1vdmVGcmFtZXM6IDI4LFxuICAgIGF0a0ZpbGU6ICdwdXJwbGVfbWFqZXN0eV9hdGtfMngyLnBuZycsXG4gICAgYXRrRnJhbWVzOiA0LFxuICB9LFxuICBmaW5nZXJsaW5nX25pbmphOiB7XG4gICAgbW92ZUZpbGU6ICdmaW5nZXJsaW5nX25pbmphX21vdmVfOHg0LnBuZycsXG4gICAgbW92ZUZyYW1lczogMjcsXG4gICAgYXRrRmlsZTogJ2ZpbmdlcmxpbmdfbmluamFfYXRrXzJ4Mi5wbmcnLFxuICAgIGF0a0ZyYW1lczogNCxcbiAgfSxcbiAgY3Jpc3B5X2N1cmx5OiB7XG4gICAgbW92ZUZpbGU6ICdjcmlzcHlfY3VybHlfbW92ZV84eDQucG5nJyxcbiAgICBtb3ZlRnJhbWVzOiAyOSxcbiAgICBhdGtGaWxlOiAnY3Jpc3B5X2N1cmx5X2F0a18yeDIucG5nJyxcbiAgICBhdGtGcmFtZXM6IDQsXG4gIH0sXG4gIGJvaWxlZF9zYWdlOiB7XG4gICAgbW92ZUZpbGU6ICdib2lsZWRfc2FnZV9tb3ZlXzh4NC5wbmcnLFxuICAgIG1vdmVGcmFtZXM6IDI2LFxuICAgIGF0a0ZpbGU6ICdib2lsZWRfc2FnZV9hdGtfOHg0LnBuZycsXG4gICAgYXRrRnJhbWVzOiAyNixcbiAgfSxcbiAgbWFzaGVkX2JlaGVtb3RoOiB7XG4gICAgbW92ZUZpbGU6ICdtYXNoZWRfYmVoZW1vdGhfbW92ZV84eDQucG5nJyxcbiAgICBtb3ZlRnJhbWVzOiAyNyxcbiAgICBhdGtGaWxlOiAnbWFzaGVkX2JlaGVtb3RoX2F0a184eDQucG5nJyxcbiAgICBhdGtGcmFtZXM6IDI0LFxuICB9LFxufTtcblxuZXhwb3J0IGZ1bmN0aW9uIHF1ZXVlRmlnaHRlckFuaW1UZXh0dXJlcyhzY2VuZTogUGhhc2VyLlNjZW5lLCBpZDogRmlnaHRlcklkKTogdm9pZCB7XG4gIGNvbnN0IGYgPSBnZXRGaWdodGVyRGVmKGlkKTtcbiAgY29uc3QgbWV0YSA9IEZJR0hURVJfQU5JTVNbaWRdO1xuICBpZiAoIXNjZW5lLnRleHR1cmVzLmV4aXN0cyhmLm1vdmVBbmltS2V5KSkge1xuICAgIHNjZW5lLmxvYWQuc3ByaXRlc2hlZXQoZi5tb3ZlQW5pbUtleSwgYGFzc2V0cy9zcHJpdGVzL2ZpZ2h0ZXJzLyR7bWV0YS5tb3ZlRmlsZX1gLCB7XG4gICAgICBmcmFtZVdpZHRoOiA1MTIsXG4gICAgICBmcmFtZUhlaWdodDogNTEyLFxuICAgICAgZW5kRnJhbWU6IG1ldGEubW92ZUZyYW1lcyAtIDEsXG4gICAgfSk7XG4gIH1cbiAgaWYgKCFzY2VuZS50ZXh0dXJlcy5leGlzdHMoZi5hdHRhY2tBbmltS2V5KSkge1xuICAgIHNjZW5lLmxvYWQuc3ByaXRlc2hlZXQoZi5hdHRhY2tBbmltS2V5LCBgYXNzZXRzL3Nwcml0ZXMvZmlnaHRlcnMvJHttZXRhLmF0a0ZpbGV9YCwge1xuICAgICAgZnJhbWVXaWR0aDogNTEyLFxuICAgICAgZnJhbWVIZWlnaHQ6IDUxMixcbiAgICAgIGVuZEZyYW1lOiBtZXRhLmF0a0ZyYW1lcyAtIDEsXG4gICAgfSk7XG4gIH1cbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGVuc3VyZUZpZ2h0ZXJBbmltYXRpb25zKHNjZW5lOiBQaGFzZXIuU2NlbmUsIGlkOiBGaWdodGVySWQpOiB2b2lkIHtcbiAgY29uc3QgZiA9IGdldEZpZ2h0ZXJEZWYoaWQpO1xuICBjb25zdCBtZXRhID0gRklHSFRFUl9BTklNU1tpZF07XG5cbiAgY29uc3QgaWRsZUtleSA9IGAke2YuaWR9X2lkbGVgO1xuICBjb25zdCB3YWxrS2V5ID0gYCR7Zi5pZH1fd2Fsa2A7XG4gIGNvbnN0IHB1bmNoS2V5ID0gYCR7Zi5pZH1fcHVuY2hgO1xuICBjb25zdCBraWNrS2V5ID0gYCR7Zi5pZH1fa2lja2A7XG5cbiAgaWYgKCFzY2VuZS5hbmltcy5leGlzdHMoaWRsZUtleSkgJiYgc2NlbmUudGV4dHVyZXMuZXhpc3RzKGYubW92ZUFuaW1LZXkpKSB7XG4gICAgY29uc3QgaWRsZUVuZCA9IE1hdGgubWluKDExLCBtZXRhLm1vdmVGcmFtZXMgLSAxKTtcbiAgICBzY2VuZS5hbmltcy5jcmVhdGUoe1xuICAgICAga2V5OiBpZGxlS2V5LFxuICAgICAgZnJhbWVzOiBzY2VuZS5hbmltcy5nZW5lcmF0ZUZyYW1lTnVtYmVycyhmLm1vdmVBbmltS2V5LCB7IHN0YXJ0OiAwLCBlbmQ6IGlkbGVFbmQgfSksXG4gICAgICBmcmFtZVJhdGU6IDEwLFxuICAgICAgcmVwZWF0OiAtMSxcbiAgICB9KTtcbiAgfVxuXG4gIGlmICghc2NlbmUuYW5pbXMuZXhpc3RzKHdhbGtLZXkpICYmIHNjZW5lLnRleHR1cmVzLmV4aXN0cyhmLm1vdmVBbmltS2V5KSkge1xuICAgIGNvbnN0IHdhbGtTdGFydCA9IE1hdGgubWluKDgsIG1ldGEubW92ZUZyYW1lcyAtIDEpO1xuICAgIGNvbnN0IHdhbGtFbmQgPSBNYXRoLm1pbigyMywgbWV0YS5tb3ZlRnJhbWVzIC0gMSk7XG4gICAgc2NlbmUuYW5pbXMuY3JlYXRlKHtcbiAgICAgIGtleTogd2Fsa0tleSxcbiAgICAgIGZyYW1lczogc2NlbmUuYW5pbXMuZ2VuZXJhdGVGcmFtZU51bWJlcnMoZi5tb3ZlQW5pbUtleSwge1xuICAgICAgICBzdGFydDogd2Fsa1N0YXJ0LFxuICAgICAgICBlbmQ6IE1hdGgubWF4KHdhbGtTdGFydCwgd2Fsa0VuZCksXG4gICAgICB9KSxcbiAgICAgIGZyYW1lUmF0ZTogMTMsXG4gICAgICByZXBlYXQ6IC0xLFxuICAgIH0pO1xuICB9XG5cbiAgaWYgKCFzY2VuZS5hbmltcy5leGlzdHMocHVuY2hLZXkpICYmIHNjZW5lLnRleHR1cmVzLmV4aXN0cyhmLmF0dGFja0FuaW1LZXkpKSB7XG4gICAgaWYgKG1ldGEuYXRrRnJhbWVzIDw9IDQpIHtcbiAgICAgIHNjZW5lLmFuaW1zLmNyZWF0ZSh7XG4gICAgICAgIGtleTogcHVuY2hLZXksXG4gICAgICAgIGZyYW1lczogc2NlbmUuYW5pbXMuZ2VuZXJhdGVGcmFtZU51bWJlcnMoZi5hdHRhY2tBbmltS2V5LCB7IGZyYW1lczogWzAsIDEsIDBdIH0pLFxuICAgICAgICBmcmFtZVJhdGU6IDEwLFxuICAgICAgICByZXBlYXQ6IDAsXG4gICAgICB9KTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgbWlkID0gTWF0aC5tYXgoNCwgTWF0aC5mbG9vcihtZXRhLmF0a0ZyYW1lcyAqIDAuNDUpKTtcbiAgICAgIGNvbnN0IGZyYW1lczogbnVtYmVyW10gPSBbXTtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDw9IG1pZDsgaSArPSAyKSBmcmFtZXMucHVzaChpKTtcbiAgICAgIHNjZW5lLmFuaW1zLmNyZWF0ZSh7XG4gICAgICAgIGtleTogcHVuY2hLZXksXG4gICAgICAgIGZyYW1lczogc2NlbmUuYW5pbXMuZ2VuZXJhdGVGcmFtZU51bWJlcnMoZi5hdHRhY2tBbmltS2V5LCB7IGZyYW1lcyB9KSxcbiAgICAgICAgZnJhbWVSYXRlOiAxNixcbiAgICAgICAgcmVwZWF0OiAwLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgaWYgKCFzY2VuZS5hbmltcy5leGlzdHMoa2lja0tleSkgJiYgc2NlbmUudGV4dHVyZXMuZXhpc3RzKGYuYXR0YWNrQW5pbUtleSkpIHtcbiAgICBpZiAobWV0YS5hdGtGcmFtZXMgPD0gNCkge1xuICAgICAgc2NlbmUuYW5pbXMuY3JlYXRlKHtcbiAgICAgICAga2V5OiBraWNrS2V5LFxuICAgICAgICBmcmFtZXM6IHNjZW5lLmFuaW1zLmdlbmVyYXRlRnJhbWVOdW1iZXJzKGYuYXR0YWNrQW5pbUtleSwgeyBmcmFtZXM6IFsyLCAzLCAyXSB9KSxcbiAgICAgICAgZnJhbWVSYXRlOiAxMCxcbiAgICAgICAgcmVwZWF0OiAwLFxuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IHN0YXJ0ID0gTWF0aC5mbG9vcihtZXRhLmF0a0ZyYW1lcyAqIDAuNDIpO1xuICAgICAgY29uc3QgZW5kID0gbWV0YS5hdGtGcmFtZXMgLSAxO1xuICAgICAgY29uc3QgZnJhbWVzOiBudW1iZXJbXSA9IFtdO1xuICAgICAgZm9yIChsZXQgaSA9IHN0YXJ0OyBpIDw9IGVuZDsgaSArPSAyKSBmcmFtZXMucHVzaChpKTtcbiAgICAgIHNjZW5lLmFuaW1zLmNyZWF0ZSh7XG4gICAgICAgIGtleToga2lja0tleSxcbiAgICAgICAgZnJhbWVzOiBzY2VuZS5hbmltcy5nZW5lcmF0ZUZyYW1lTnVtYmVycyhmLmF0dGFja0FuaW1LZXksIHsgZnJhbWVzIH0pLFxuICAgICAgICBmcmFtZVJhdGU6IDE1LFxuICAgICAgICByZXBlYXQ6IDAsXG4gICAgICB9KTtcbiAgICB9XG4gIH1cbn1cbiIsICJjb25zdCBtZW1vcnlTdG9yZSA9IG5ldyBNYXA8c3RyaW5nLCB1bmtub3duPigpO1xuXG5leHBvcnQgaW50ZXJmYWNlIFRvdXJuYW1lbnRSZWNvcmRzIHtcbiAgd2luczogbnVtYmVyO1xuICBtYXRjaGVzUGxheWVkOiBudW1iZXI7XG4gIGZpbmlzaGVyc0xhbmRlZDogbnVtYmVyO1xuICBiZXN0Q29tYm86IG51bWJlcjtcbn1cblxuY29uc3QgREVGQVVMVF9SRUNPUkRTOiBUb3VybmFtZW50UmVjb3JkcyA9IHtcbiAgd2luczogMCxcbiAgbWF0Y2hlc1BsYXllZDogMCxcbiAgZmluaXNoZXJzTGFuZGVkOiAwLFxuICBiZXN0Q29tYm86IDAsXG59O1xuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFJlY29yZHMoKTogUHJvbWlzZTxUb3VybmFtZW50UmVjb3Jkcz4ge1xuICBjb25zdCBzdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gIHRyeSB7XG4gICAgaWYgKHN0b3JhZ2UpIHtcbiAgICAgIGNvbnN0IHJhdyA9IGF3YWl0IFByb21pc2UucmFjZShbXG4gICAgICAgIHN0b3JhZ2UuZ2V0PFBhcnRpYWw8VG91cm5hbWVudFJlY29yZHM+PigndHViZXJfcmVjb3JkcycpLFxuICAgICAgICBuZXcgUHJvbWlzZTxudWxsPigocmVzb2x2ZSkgPT4gc2V0VGltZW91dCgoKSA9PiByZXNvbHZlKG51bGwpLCA0MDApKSxcbiAgICAgIF0pO1xuICAgICAgaWYgKHJhdyAmJiB0eXBlb2YgcmF3ID09PSAnb2JqZWN0Jykge1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgIHdpbnM6IE51bWJlci5pc0Zpbml0ZShyYXcud2lucykgPyBOdW1iZXIocmF3LndpbnMpIDogMCxcbiAgICAgICAgICBtYXRjaGVzUGxheWVkOiBOdW1iZXIuaXNGaW5pdGUocmF3Lm1hdGNoZXNQbGF5ZWQpID8gTnVtYmVyKHJhdy5tYXRjaGVzUGxheWVkKSA6IDAsXG4gICAgICAgICAgZmluaXNoZXJzTGFuZGVkOiBOdW1iZXIuaXNGaW5pdGUocmF3LmZpbmlzaGVyc0xhbmRlZCkgPyBOdW1iZXIocmF3LmZpbmlzaGVyc0xhbmRlZCkgOiAwLFxuICAgICAgICAgIGJlc3RDb21ibzogTnVtYmVyLmlzRmluaXRlKHJhdy5iZXN0Q29tYm8pID8gTnVtYmVyKHJhdy5iZXN0Q29tYm8pIDogMCxcbiAgICAgICAgfTtcbiAgICAgIH1cbiAgICAgIHJldHVybiB7IC4uLkRFRkFVTFRfUkVDT1JEUyB9O1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgLy8gRmFsbCBiYWNrIHNhZmVseVxuICB9XG5cbiAgdHJ5IHtcbiAgICBjb25zdCByYXdTdHIgPSB3aW5kb3cubG9jYWxTdG9yYWdlLmdldEl0ZW0oJ3R1YmVyX3JlY29yZHMnKTtcbiAgICBpZiAocmF3U3RyKSB7XG4gICAgICBjb25zdCBwYXJzZWQgPSBKU09OLnBhcnNlKHJhd1N0cikgYXMgUGFydGlhbDxUb3VybmFtZW50UmVjb3Jkcz47XG4gICAgICByZXR1cm4ge1xuICAgICAgICB3aW5zOiBOdW1iZXIuaXNGaW5pdGUocGFyc2VkLndpbnMpID8gTnVtYmVyKHBhcnNlZC53aW5zKSA6IDAsXG4gICAgICAgIG1hdGNoZXNQbGF5ZWQ6IE51bWJlci5pc0Zpbml0ZShwYXJzZWQubWF0Y2hlc1BsYXllZCkgPyBOdW1iZXIocGFyc2VkLm1hdGNoZXNQbGF5ZWQpIDogMCxcbiAgICAgICAgZmluaXNoZXJzTGFuZGVkOiBOdW1iZXIuaXNGaW5pdGUocGFyc2VkLmZpbmlzaGVyc0xhbmRlZCkgPyBOdW1iZXIocGFyc2VkLmZpbmlzaGVyc0xhbmRlZCkgOiAwLFxuICAgICAgICBiZXN0Q29tYm86IE51bWJlci5pc0Zpbml0ZShwYXJzZWQuYmVzdENvbWJvKSA/IE51bWJlcihwYXJzZWQuYmVzdENvbWJvKSA6IDAsXG4gICAgICB9O1xuICAgIH1cbiAgfSBjYXRjaCB7XG4gICAgY29uc3QgbWVtID0gbWVtb3J5U3RvcmUuZ2V0KCd0dWJlcl9yZWNvcmRzJykgYXMgVG91cm5hbWVudFJlY29yZHMgfCB1bmRlZmluZWQ7XG4gICAgaWYgKG1lbSkgcmV0dXJuIHsgLi4ubWVtIH07XG4gIH1cbiAgcmV0dXJuIHsgLi4uREVGQVVMVF9SRUNPUkRTIH07XG59XG5cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBzYXZlUmVjb3JkcyhyZWNvcmRzOiBUb3VybmFtZW50UmVjb3Jkcyk6IFByb21pc2U8dm9pZD4ge1xuICBtZW1vcnlTdG9yZS5zZXQoJ3R1YmVyX3JlY29yZHMnLCB7IC4uLnJlY29yZHMgfSk7XG4gIGNvbnN0IHN0b3JhZ2UgPSB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZTtcbiAgdHJ5IHtcbiAgICBpZiAoc3RvcmFnZSkge1xuICAgICAgYXdhaXQgc3RvcmFnZS5zZXQoJ3R1YmVyX3JlY29yZHMnLCByZWNvcmRzKTtcbiAgICAgIHJldHVybjtcbiAgICB9XG4gIH0gY2F0Y2gge1xuICAgIC8vIElnbm9yZSBzdG9yYWdlIGJyaWRnZSBlcnJvcnNcbiAgfVxuICB0cnkge1xuICAgIHdpbmRvdy5sb2NhbFN0b3JhZ2Uuc2V0SXRlbSgndHViZXJfcmVjb3JkcycsIEpTT04uc3RyaW5naWZ5KHJlY29yZHMpKTtcbiAgfSBjYXRjaCB7XG4gICAgLy8gU2FuZGJveCBpZnJhbWUgbG9jYWxTdG9yYWdlIGJsb2NrZWQ7IGluLW1lbW9yeSBmYWxsYmFjayBhbHJlYWR5IHVwZGF0ZWRcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hHYW1lcGFkKGNvbnRyb2xzOiB1bmtub3duIHwgbnVsbCk6IHZvaWQge1xuICB0cnkge1xuICAgIHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyhjb250cm9scyk7XG4gIH0gY2F0Y2gge1xuICAgIC8vIE5vLW9wIHdoZW4gcnVubmluZyBvdXRzaWRlIHRvdWNoLWdhbWVwYWQgcnVudGltZVxuICB9XG59XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgQXVkaW9DdHJsIH0gZnJvbSAnLi4vYXVkaW8nO1xuaW1wb3J0IHsgbG9hZFJlY29yZHMsIHNldFRvdWNoR2FtZXBhZCwgVG91cm5hbWVudFJlY29yZHMgfSBmcm9tICcuLi9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBGSUdIVEVSUyB9IGZyb20gJy4uL3Jvc3Rlcic7XG5pbXBvcnQgdHlwZSB7IEdhbWVNb2RlIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY2xhc3MgVGl0bGVTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgX3N0YXJ0aW5nID0gZmFsc2U7XG4gIHByaXZhdGUgY29udHJvbHNNb2RhbDogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lciB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHJlY29yZHM6IFRvdXJuYW1lbnRSZWNvcmRzID0ge1xuICAgIHdpbnM6IDAsXG4gICAgbWF0Y2hlc1BsYXllZDogMCxcbiAgICBmaW5pc2hlcnNMYW5kZWQ6IDAsXG4gICAgYmVzdENvbWJvOiAwLFxuICB9O1xuICBwcml2YXRlIHJlY29yZHNUZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIG11dGVCdG5UZXh0OiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dCB8IG51bGwgPSBudWxsO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKHsga2V5OiAnVGl0bGVTY2VuZScgfSk7XG4gIH1cblxuICBwdWJsaWMgaW5pdCgpOiB2b2lkIHtcbiAgICB0aGlzLl9zdGFydGluZyA9IGZhbHNlO1xuICAgIHRoaXMuY29udHJvbHNNb2RhbCA9IG51bGw7XG4gICAgc2V0VG91Y2hHYW1lcGFkKG51bGwpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICBjb25zdCB7IHdpZHRoLCBoZWlnaHQgfSA9IHRoaXMuc2NhbGU7XG4gICAgY29uc3QgY3ggPSB3aWR0aCAqIDAuNTtcbiAgICBjb25zdCBjeSA9IGhlaWdodCAqIDAuNTtcblxuICAgIC8vIExpdmUgYW5pbWF0ZWQgS2l0Y2hlbiBQb3QgQXJlbmEgYmFja2Ryb3BcbiAgICBjb25zdCBiZyA9IHRoaXMuYWRkLmltYWdlKGN4LCBjeSwgJ2tpdGNoZW5fcG90X2FyZW5hJyk7XG4gICAgY29uc3QgYmdTY2FsZSA9IE1hdGgubWF4KHdpZHRoIC8gYmcud2lkdGgsIGhlaWdodCAvIGJnLmhlaWdodCk7XG4gICAgYmcuc2V0U2NhbGUoYmdTY2FsZSk7XG5cbiAgICAvLyBXYXJtIGRhcmsgdmlnbmV0dGUgb3ZlcmxheSBzbyB0aXRsZSAmIHNob3djYXNlIGZpZ2h0ZXJzIHBvcFxuICAgIHRoaXMuYWRkLnJlY3RhbmdsZShjeCwgY3ksIHdpZHRoLCBoZWlnaHQsIDB4MWEwOTAyLCAwLjMyKTtcblxuICAgIC8vIFJpc2luZyBraXRjaGVuIHN0ZWFtICYgYnViYmxpbmcgYnJvdGggcGFydGljbGVzXG4gICAgdGhpcy5hZGQucGFydGljbGVzKDAsIDAsICdzdGVhbV9wdWZmJywge1xuICAgICAgeDogeyBtaW46IDEwMCwgbWF4OiB3aWR0aCAtIDEwMCB9LFxuICAgICAgeTogaGVpZ2h0ICogMC43MixcbiAgICAgIHNwZWVkWTogeyBtaW46IC03MCwgbWF4OiAtMzAgfSxcbiAgICAgIHNwZWVkWDogeyBtaW46IC0xOCwgbWF4OiAxOCB9LFxuICAgICAgc2NhbGU6IHsgc3RhcnQ6IDAuNCwgZW5kOiAxLjUgfSxcbiAgICAgIGFscGhhOiB7IHN0YXJ0OiAwLjM1LCBlbmQ6IDAgfSxcbiAgICAgIGxpZmVzcGFuOiAzNDAwLFxuICAgICAgZnJlcXVlbmN5OiAyMjAsXG4gICAgfSk7XG5cbiAgICB0aGlzLmFkZC5wYXJ0aWNsZXMoMCwgMCwgJ2dyZWFzZV9kcm9wJywge1xuICAgICAgeDogeyBtaW46IDE0MCwgbWF4OiB3aWR0aCAtIDE0MCB9LFxuICAgICAgeTogaGVpZ2h0ICogMC43OCxcbiAgICAgIHNwZWVkWTogeyBtaW46IC05MCwgbWF4OiAtNDAgfSxcbiAgICAgIHNjYWxlOiB7IHN0YXJ0OiAwLjM1LCBlbmQ6IDAuMSB9LFxuICAgICAgYWxwaGE6IHsgc3RhcnQ6IDAuODUsIGVuZDogMCB9LFxuICAgICAgbGlmZXNwYW46IDEzMDAsXG4gICAgICBmcmVxdWVuY3k6IDM2MCxcbiAgICB9KTtcblxuICAgIC8vIFNob3djYXNlIGNoYW1waW9ucyBzcGFycmluZyBpZGxlIG9uIHN0YWdlIGZsb29yXG4gICAgY29uc3QgZmxvb3JZID0gaGVpZ2h0ICogMC44NTtcbiAgICBjb25zdCBsZWZ0Q2hhbXAgPSB0aGlzLmFkZFxuICAgICAgLnNwcml0ZSh3aWR0aCAqIDAuMjIsIGZsb29yWSwgRklHSFRFUlNbMF0ubW92ZUFuaW1LZXksIDApXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMSlcbiAgICAgIC5zZXRTY2FsZSgwLjQ4KTtcbiAgICBsZWZ0Q2hhbXAucGxheShgJHtGSUdIVEVSU1swXS5pZH1faWRsZWApO1xuXG4gICAgY29uc3QgcmlnaHRDaGFtcCA9IHRoaXMuYWRkXG4gICAgICAuc3ByaXRlKHdpZHRoICogMC43OCwgZmxvb3JZLCBGSUdIVEVSU1sxXS5tb3ZlQW5pbUtleSwgMClcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAxKVxuICAgICAgLnNldFNjYWxlKDAuNDgpXG4gICAgICAuc2V0RmxpcFgodHJ1ZSk7XG4gICAgcmlnaHRDaGFtcC5wbGF5KGAke0ZJR0hURVJTWzFdLmlkfV9pZGxlYCk7XG5cbiAgICAvLyBIZWFkZXIgYmFkZ2UgKyBUaXRsZSBMb2dvXG4gICAgY29uc3QgYmFkZ2UgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoY3gsIE1hdGgubWF4KDQyLCBoZWlnaHQgKiAwLjExKSwgJzggQ0hBTVBJT05TICBcdTIwMjIgIFNJR05BVFVSRSBTUEVDSUFMUyAgXHUyMDIyICBDVUxJTkFSWSBGSU5JU0hFUlMnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZTU5OScsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJyMzYTE2MDgnLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDE2LCB5OiA2IH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIGJhZGdlLnNldERlcHRoKDUpO1xuXG4gICAgY29uc3QgdGl0bGVTaGFkb3cgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoY3ggKyA1LCBoZWlnaHQgKiAwLjI0ICsgNSwgJ1RVQkVSIFRPVVJOQU1FTlQnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdCYW5nZXJzLCBJbXBhY3QsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogYCR7TWF0aC5yb3VuZChNYXRoLm1pbig4OCwgd2lkdGggKiAwLjA4MikpfXB4YCxcbiAgICAgICAgY29sb3I6ICcjMmIwOTAwJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCg1KTtcblxuICAgIGNvbnN0IHRpdGxlVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChjeCwgaGVpZ2h0ICogMC4yNCwgJ1RVQkVSIFRPVVJOQU1FTlQnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdCYW5nZXJzLCBJbXBhY3QsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogYCR7TWF0aC5yb3VuZChNYXRoLm1pbig4OCwgd2lkdGggKiAwLjA4MikpfXB4YCxcbiAgICAgICAgY29sb3I6ICcjZmZiZTBiJyxcbiAgICAgICAgc3Ryb2tlOiAnIzVhMTgwNycsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogMTIsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0RGVwdGgoNik7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogW3RpdGxlVGV4dCwgdGl0bGVTaGFkb3ddLFxuICAgICAgc2NhbGVYOiAxLjAzLFxuICAgICAgc2NhbGVZOiAxLjAzLFxuICAgICAgZHVyYXRpb246IDEzMDAsXG4gICAgICB5b3lvOiB0cnVlLFxuICAgICAgcmVwZWF0OiAtMSxcbiAgICAgIGVhc2U6ICdTaW5lLmVhc2VJbk91dCcsXG4gICAgfSk7XG5cbiAgICB0aGlzLmFkZFxuICAgICAgLnRleHQoY3gsIGhlaWdodCAqIDAuMzQ1LCAnQlJBV0wgSU4gVEhFIEJVQkJMSU5HIFBPVCBGT1IgQ1VMSU5BUlkgU1VQUkVNQUNZIScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcyMHB4JyxcbiAgICAgICAgY29sb3I6ICcjZmZmM2QxJyxcbiAgICAgICAgc3Ryb2tlOiAnIzJiMTIwNScsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXREZXB0aCg2KTtcblxuICAgIC8vIFByaW1hcnkgQ1RBIEJ1dHRvbnNcbiAgICBjb25zdCBidG5ZMSA9IGhlaWdodCAqIDAuNDk7XG4gICAgY29uc3QgYnRuWTIgPSBoZWlnaHQgKiAwLjYwO1xuICAgIGNvbnN0IGJ0blkzID0gaGVpZ2h0ICogMC43MDtcblxuICAgIHRoaXMuY3JlYXRlTWVudUJ1dHRvbihjeCwgYnRuWTEsIDMxMCwgNjIsICcxUCBWUyBDUFUnLCAweGZmN2IwMCwgMHhmZmJlMGIsICgpID0+IHtcbiAgICAgIHRoaXMuc3RhcnRTZWxlY3QoJzFwX2FpJyk7XG4gICAgfSk7XG5cbiAgICB0aGlzLmNyZWF0ZU1lbnVCdXR0b24oY3gsIGJ0blkyLCAzMTAsIDU2LCAnMlAgTE9DQUwgVkVSU1VTJywgMHgyZWM0YjYsIDB4OWJmNmZmLCAoKSA9PiB7XG4gICAgICB0aGlzLnN0YXJ0U2VsZWN0KCcycF9sb2NhbCcpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5jcmVhdGVNZW51QnV0dG9uKGN4LCBidG5ZMywgMjIwLCA0NCwgJ0NPTlRST0xTJywgMHg1YzMwMTgsIDB4ZjRhMjYxLCAoKSA9PiB7XG4gICAgICBBdWRpb0N0cmwudW5sb2NrQW5kU3RhcnRNdXNpYyh0aGlzKTtcbiAgICAgIEF1ZGlvQ3RybC5wbGF5KHRoaXMsICdzZnhfdWlfc2VsZWN0JywgMC42KTtcbiAgICAgIHRoaXMudG9nZ2xlQ29udHJvbHNNb2RhbCgpO1xuICAgIH0pO1xuXG4gICAgLy8gVG91cm5hbWVudCByZWNvcmRzIHBsYXRlIGF0IGJvdHRvbSBjZW50ZXJcbiAgICB0aGlzLnJlY29yZHNUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KGN4LCBoZWlnaHQgLSAzNCwgJ1dJTlM6IDAgICBcdTIwMjIgICBGSU5JU0hFUlM6IDAgICBcdTIwMjIgICBCRVNUIENPTUJPOiAwJywge1xuICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICBjb2xvcjogJyNmZmQxNjYnLFxuICAgICAgICBiYWNrZ3JvdW5kQ29sb3I6ICcjMjYxMTA3JyxcbiAgICAgICAgcGFkZGluZzogeyB4OiAxOCwgeTogNyB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDgpO1xuXG4gICAgLy8gTXV0ZSBidXR0b24gdG9wLXJpZ2h0XG4gICAgdGhpcy5tdXRlQnRuVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh3aWR0aCAtIDI0LCAyMiwgQXVkaW9DdHJsLmlzTXV0ZWQoKSA/ICdTT1VORDogT0ZGJyA6ICdTT1VORDogT04nLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTRweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZThjMicsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJyMzYTFhMGEnLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDEyLCB5OiA3IH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigxLCAwKVxuICAgICAgLnNldERlcHRoKDEwKVxuICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgIHRoaXMubXV0ZUJ0blRleHQub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgQXVkaW9DdHJsLnVubG9ja0FuZFN0YXJ0TXVzaWModGhpcyk7XG4gICAgICBjb25zdCBtdXRlZCA9IEF1ZGlvQ3RybC50b2dnbGVNdXRlKHRoaXMpO1xuICAgICAgdGhpcy5tdXRlQnRuVGV4dD8uc2V0VGV4dChtdXRlZCA/ICdTT1VORDogT0ZGJyA6ICdTT1VORDogT04nKTtcbiAgICB9KTtcblxuICAgIC8vIEtleWJvYXJkIHNob3J0Y3V0cyAoRW50ZXIgLyBTcGFjZSBzdGFydHMgMVAgVlMgQ1BVKVxuICAgIHRoaXMuaW5wdXQua2V5Ym9hcmQ/Lm9uKCdrZXlkb3duLUVOVEVSJywgKCkgPT4gdGhpcy5zdGFydFNlbGVjdCgnMXBfYWknKSk7XG4gICAgdGhpcy5pbnB1dC5rZXlib2FyZD8ub24oJ2tleWRvd24tU1BBQ0UnLCAoKSA9PiB0aGlzLnN0YXJ0U2VsZWN0KCcxcF9haScpKTtcblxuICAgIC8vIEh5ZHJhdGUgc2F2ZWQgcmVjb3JkcyBhc3luY2hyb25vdXNseVxuICAgIGxvYWRSZWNvcmRzKCkudGhlbigocmVjKSA9PiB7XG4gICAgICBpZiAoIXRoaXMuc2NlbmUuaXNBY3RpdmUoJ1RpdGxlU2NlbmUnKSkgcmV0dXJuO1xuICAgICAgdGhpcy5yZWNvcmRzID0gcmVjO1xuICAgICAgdGhpcy5yZWNvcmRzVGV4dD8uc2V0VGV4dChcbiAgICAgICAgYFdJTlM6ICR7cmVjLndpbnN9ICAgXHUyMDIyICAgRklOSVNIRVJTOiAke3JlYy5maW5pc2hlcnNMYW5kZWR9ICAgXHUyMDIyICAgQkVTVCBDT01CTzogJHtyZWMuYmVzdENvbWJvfWAsXG4gICAgICApO1xuICAgIH0pO1xuXG4gICAgdGhpcy5zeW5jRGVidWdIYW5kbGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlTWVudUJ1dHRvbihcbiAgICB4OiBudW1iZXIsXG4gICAgeTogbnVtYmVyLFxuICAgIHc6IG51bWJlcixcbiAgICBoOiBudW1iZXIsXG4gICAgbGFiZWw6IHN0cmluZyxcbiAgICBmaWxsQ29sb3I6IG51bWJlcixcbiAgICBib3JkZXJDb2xvcjogbnVtYmVyLFxuICAgIG9uQ2xpY2s6ICgpID0+IHZvaWQsXG4gICk6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXIge1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcih4LCB5KS5zZXREZXB0aCg3KTtcbiAgICBjb25zdCBiZyA9IHRoaXMuYWRkLnJlY3RhbmdsZSgwLCAwLCB3LCBoLCBmaWxsQ29sb3IsIDAuOTYpLnNldFN0cm9rZVN0eWxlKDQsIGJvcmRlckNvbG9yKTtcbiAgICBjb25zdCBpbm5lciA9IHRoaXMuYWRkLnJlY3RhbmdsZSgwLCAtaCAqIDAuMjUsIHcgLSAxMiwgaCAqIDAuMzUsIDB4ZmZmZmZmLCAwLjE0KTtcbiAgICBjb25zdCB0ZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDIsIGxhYmVsLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdCYW5nZXJzLCBJbXBhY3QsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogYCR7TWF0aC5yb3VuZChoICogMC41Nil9cHhgLFxuICAgICAgICBjb2xvcjogJyNmZmY4ZTcnLFxuICAgICAgICBzdHJva2U6ICcjMmIwZDAwJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA2LFxuICAgICAgICBsZXR0ZXJTcGFjaW5nOiAxLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIGNvbnRhaW5lci5hZGQoW2JnLCBpbm5lciwgdGV4dF0pO1xuICAgIGJnLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcblxuICAgIGJnLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IHtcbiAgICAgIEF1ZGlvQ3RybC5wbGF5KHRoaXMsICdzZnhfdWlfaG92ZXInLCAwLjQpO1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHsgdGFyZ2V0czogY29udGFpbmVyLCBzY2FsZVg6IDEuMDUsIHNjYWxlWTogMS4wNSwgZHVyYXRpb246IDkwIH0pO1xuICAgIH0pO1xuICAgIGJnLm9uKCdwb2ludGVyb3V0JywgKCkgPT4ge1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHsgdGFyZ2V0czogY29udGFpbmVyLCBzY2FsZVg6IDEsIHNjYWxlWTogMSwgZHVyYXRpb246IDkwIH0pO1xuICAgIH0pO1xuICAgIGJnLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIG9uQ2xpY2soKTtcbiAgICB9KTtcblxuICAgIHJldHVybiBjb250YWluZXI7XG4gIH1cblxuICBwcml2YXRlIHRvZ2dsZUNvbnRyb2xzTW9kYWwoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuY29udHJvbHNNb2RhbCkge1xuICAgICAgdGhpcy5jb250cm9sc01vZGFsLmRlc3Ryb3koKTtcbiAgICAgIHRoaXMuY29udHJvbHNNb2RhbCA9IG51bGw7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgeyB3aWR0aCwgaGVpZ2h0IH0gPSB0aGlzLnNjYWxlO1xuICAgIGNvbnN0IGN4ID0gd2lkdGggKiAwLjU7XG4gICAgY29uc3QgY3kgPSBoZWlnaHQgKiAwLjU7XG5cbiAgICBjb25zdCBtb2RhbCA9IHRoaXMuYWRkLmNvbnRhaW5lcihjeCwgY3kpLnNldERlcHRoKDMwKTtcbiAgICBjb25zdCBibG9ja2VyID0gdGhpcy5hZGQucmVjdGFuZ2xlKDAsIDAsIHdpZHRoLCBoZWlnaHQsIDB4MDAwMDAwLCAwLjY1KS5zZXRJbnRlcmFjdGl2ZSgpO1xuICAgIGNvbnN0IHBhbmVsID0gdGhpcy5hZGQucmVjdGFuZ2xlKDAsIDAsIE1hdGgubWluKDcyMCwgd2lkdGggLSA0OCksIDQwMCwgMHgyNjEyMDgsIDAuOTgpLnNldFN0cm9rZVN0eWxlKDQsIDB4ZmZiZTBiKTtcbiAgICBjb25zdCBoZWFkaW5nID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIC0xNTUsICdUT1VSTkFNRU5UIENPTlRST0xTJywge1xuICAgICAgICBmb250RmFtaWx5OiAnQmFuZ2VycywgSW1wYWN0LCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICc0MHB4JyxcbiAgICAgICAgY29sb3I6ICcjZmZiZTBiJyxcbiAgICAgICAgc3Ryb2tlOiAnIzFhMDkwMicsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNixcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICBjb25zdCBwMVRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoXG4gICAgICAgIC0xNjUsXG4gICAgICAgIC0xMDUsXG4gICAgICAgICdQTEFZRVIgMSAoS0VZQk9BUkQpXFxuXFxuTW92ZTogIEEgLyBEXFxuSnVtcDogIFdcXG5Dcm91Y2g6ICBTXFxuUHVuY2g6ICBKXFxuS2ljazogIEtcXG5CbG9jazogIEwgKG9yIGhvbGQgQmFjaylcXG5TcGVjaWFsIDEgLyAyIC8gMzogIFUgLyBJIC8gTycsXG4gICAgICAgIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTZweCcsXG4gICAgICAgICAgY29sb3I6ICcjZmZlOGMyJyxcbiAgICAgICAgICBsaW5lU3BhY2luZzogNixcbiAgICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICAgIH0sXG4gICAgICApXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMCk7XG5cbiAgICBjb25zdCBwMlRleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoXG4gICAgICAgIDE2NSxcbiAgICAgICAgLTEwNSxcbiAgICAgICAgJ1BMQVlFUiAyIChMT0NBTCBWUylcXG5cXG5Nb3ZlOiAgTGVmdCAvIFJpZ2h0XFxuSnVtcDogIFVwXFxuQ3JvdWNoOiAgRG93blxcblB1bmNoOiAgTSAob3IgTnVtcGFkIDEpXFxuS2ljazogICwgKG9yIE51bXBhZCAyKVxcbkJsb2NrOiAgLiAob3IgTnVtcGFkIDMpXFxuU3BlY2lhbHM6ICBOIC8gLyAvIEVudGVyJyxcbiAgICAgICAge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxNnB4JyxcbiAgICAgICAgICBjb2xvcjogJyNiZGUwZmUnLFxuICAgICAgICAgIGxpbmVTcGFjaW5nOiA2LFxuICAgICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgICAgfSxcbiAgICAgIClcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwKTtcblxuICAgIGNvbnN0IHRpcCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChcbiAgICAgICAgMCxcbiAgICAgICAgMTIyLFxuICAgICAgICAnQ09NQk8gVElQOiBDaGFpbiBQdW5jaCAtPiBLaWNrIC0+IFNwZWNpYWwgdG8gcmFjayB1cCBodWdlIFN0YXJjaCBDb21ib3MhXFxuT24gdGhlIGZpbmFsIHJvdW5kIEtPLCBoaXQgYW55IFNwZWNpYWwgd2hlbiBcIkZJTklTSCBUSEUgRElTSCFcIiBhcHBlYXJzIScsXG4gICAgICAgIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTRweCcsXG4gICAgICAgICAgY29sb3I6ICcjZmZkMTY2JyxcbiAgICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICAgIH0sXG4gICAgICApXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICBjb25zdCBjbG9zZUJ0biA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAxNjgsICdDTE9TRScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0JhbmdlcnMsIEltcGFjdCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMjZweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZjhlNycsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJyNlNjM5NDYnLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDI0LCB5OiA2IH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuXG4gICAgY2xvc2VCdG4ub24oJ3BvaW50ZXJkb3duJywgKCkgPT4gdGhpcy50b2dnbGVDb250cm9sc01vZGFsKCkpO1xuICAgIGJsb2NrZXIub24oJ3BvaW50ZXJkb3duJywgKCkgPT4gdGhpcy50b2dnbGVDb250cm9sc01vZGFsKCkpO1xuXG4gICAgbW9kYWwuYWRkKFtibG9ja2VyLCBwYW5lbCwgaGVhZGluZywgcDFUZXh0LCBwMlRleHQsIHRpcCwgY2xvc2VCdG5dKTtcbiAgICB0aGlzLmNvbnRyb2xzTW9kYWwgPSBtb2RhbDtcbiAgfVxuXG4gIHByaXZhdGUgc3RhcnRTZWxlY3QobW9kZTogR2FtZU1vZGUpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5fc3RhcnRpbmcpIHJldHVybjtcbiAgICB0aGlzLl9zdGFydGluZyA9IHRydWU7XG4gICAgQXVkaW9DdHJsLnVubG9ja0FuZFN0YXJ0TXVzaWModGhpcyk7XG4gICAgQXVkaW9DdHJsLnBsYXkodGhpcywgJ3NmeF91aV9zZWxlY3QnLCAwLjcpO1xuICAgIHRoaXMuc2NlbmUuc3RhcnQoJ1NlbGVjdFNjZW5lJywgeyBtb2RlIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jRGVidWdIYW5kbGUoKTogdm9pZCB7XG4gICAgd2luZG93LmdhbWUgPSB7XG4gICAgICBzdGF0ZToge1xuICAgICAgICBzY3JlZW46ICd0aXRsZScsXG4gICAgICAgIG1vZGU6ICcxcF9haScsXG4gICAgICAgIHJvdW5kOiAwLFxuICAgICAgICB0aW1lcjogOTksXG4gICAgICAgIHBoYXNlOiAndGl0bGUnLFxuICAgICAgICBzY29yZTogdGhpcy5yZWNvcmRzLndpbnMsXG4gICAgICAgIGxpdmVzOiAyLFxuICAgICAgICBmaW5pc2hlcldpbmRvdzogZmFsc2UsXG4gICAgICAgIHdpbm5lcjogbnVsbCxcbiAgICAgICAgcGxheWVyOiBudWxsLFxuICAgICAgICBvcHBvbmVudDogbnVsbCxcbiAgICAgIH0sXG4gICAgICBzaW06IChzZWNvbmRzOiBudW1iZXIpID0+IHtcbiAgICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgLyAwLjAxNikpO1xuICAgICAgICBmb3IgKGxldCBpID0gMDsgaSA8IHN0ZXBzOyBpKyspIHtcbiAgICAgICAgICB0aGlzLmdhbWUubG9vcC50aWNrKCk7XG4gICAgICAgIH1cbiAgICAgIH0sXG4gICAgICBwYXVzZTogKCkgPT4gdGhpcy5zY2VuZS5wYXVzZSgpLFxuICAgICAgcmVzdW1lOiAoKSA9PiB0aGlzLnNjZW5lLnJlc3VtZSgpLFxuICAgIH07XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5cbmV4cG9ydCB0eXBlIFNvdW5kS2V5ID1cbiAgfCAnc2Z4X3B1bmNoJ1xuICB8ICdzZnhfa2ljaydcbiAgfCAnc2Z4X2hlYXZ5J1xuICB8ICdzZnhfYmxvY2snXG4gIHwgJ3NmeF9zcGVjaWFsJ1xuICB8ICdzZnhfa28nXG4gIHwgJ3NmeF9maW5pc2hlcidcbiAgfCAnc2Z4X3JvdW5kX3N0YXJ0J1xuICB8ICdzZnhfdWlfaG92ZXInXG4gIHwgJ3NmeF91aV9zZWxlY3QnXG4gIHwgJ3NmeF9qdW1wJ1xuICB8ICdzZnhfZGFzaCdcbiAgfCAndm9fcm91bmQxJ1xuICB8ICd2b19yb3VuZDInXG4gIHwgJ3ZvX2ZpbmFsJ1xuICB8ICd2b19maW5pc2gnXG4gIHwgJ3ZvX21hc2hlZCdcbiAgfCAndm9fa28nO1xuXG5jbGFzcyBTb3VuZENvbnRyb2xsZXIge1xuICBwcml2YXRlIGJnbTogUGhhc2VyLlNvdW5kLkJhc2VTb3VuZCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIG11dGVkID0gZmFsc2U7XG4gIHByaXZhdGUgdW5sb2NrZWQgPSBmYWxzZTtcblxuICBwdWJsaWMgdW5sb2NrQW5kU3RhcnRNdXNpYyhzY2VuZTogUGhhc2VyLlNjZW5lKTogdm9pZCB7XG4gICAgaWYgKHRoaXMubXV0ZWQpIHJldHVybjtcbiAgICB0aGlzLnVubG9ja2VkID0gdHJ1ZTtcblxuICAgIHRyeSB7XG4gICAgICBpZiAoc2NlbmUuc291bmQgaW5zdGFuY2VvZiBQaGFzZXIuU291bmQuV2ViQXVkaW9Tb3VuZE1hbmFnZXIpIHtcbiAgICAgICAgY29uc3QgY3R4ID0gc2NlbmUuc291bmQuY29udGV4dDtcbiAgICAgICAgaWYgKGN0eCAmJiBjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgICAgdm9pZCBjdHgucmVzdW1lKCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGlmICghdGhpcy5iZ20gJiYgc2NlbmUuY2FjaGUuYXVkaW8uZXhpc3RzKCdiZ21fYXJlbmEnKSkge1xuICAgICAgICB0aGlzLmJnbSA9IHNjZW5lLnNvdW5kLmFkZCgnYmdtX2FyZW5hJywge1xuICAgICAgICAgIGxvb3A6IHRydWUsXG4gICAgICAgICAgdm9sdW1lOiAwLjI4LFxuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5iZ20ucGxheSgpO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLmJnbSAmJiAhdGhpcy5iZ20uaXNQbGF5aW5nKSB7XG4gICAgICAgIHRoaXMuYmdtLnBsYXkoKTtcbiAgICAgIH1cbiAgICB9IGNhdGNoIHtcbiAgICAgIC8vIEF1ZGlvIHBsYXliYWNrIHNraXBwZWQgc2FmZWx5IHVuZGVyIGhlYWRsZXNzL2F1dG9wbGF5IHJlc3RyaWN0aW9uc1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBwbGF5KHNjZW5lOiBQaGFzZXIuU2NlbmUsIGtleTogU291bmRLZXksIHZvbHVtZSA9IDAuNjUsIHJhdGUgPSAxLjApOiB2b2lkIHtcbiAgICBpZiAodGhpcy5tdXRlZCB8fCAhdGhpcy51bmxvY2tlZCkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICBpZiAoc2NlbmUuY2FjaGUuYXVkaW8uZXhpc3RzKGtleSkpIHtcbiAgICAgICAgc2NlbmUuc291bmQucGxheShrZXksIHsgdm9sdW1lLCByYXRlIH0pO1xuICAgICAgfVxuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIGF1ZGlvIGVycm9yc1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBzZXRNdXRlZChtdXRlZDogYm9vbGVhbiwgc2NlbmU6IFBoYXNlci5TY2VuZSk6IHZvaWQge1xuICAgIHRoaXMubXV0ZWQgPSBtdXRlZDtcbiAgICB0cnkge1xuICAgICAgc2NlbmUuc291bmQubXV0ZSA9IG11dGVkO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlXG4gICAgfVxuICB9XG5cbiAgcHVibGljIGlzTXV0ZWQoKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIHRoaXMubXV0ZWQ7XG4gIH1cblxuICBwdWJsaWMgdG9nZ2xlTXV0ZShzY2VuZTogUGhhc2VyLlNjZW5lKTogYm9vbGVhbiB7XG4gICAgdGhpcy5zZXRNdXRlZCghdGhpcy5tdXRlZCwgc2NlbmUpO1xuICAgIHJldHVybiB0aGlzLm11dGVkO1xuICB9XG59XG5cbmV4cG9ydCBjb25zdCBBdWRpb0N0cmwgPSBuZXcgU291bmRDb250cm9sbGVyKCk7XG4iLCAiaW1wb3J0IFBoYXNlciBmcm9tICdwaGFzZXInO1xuaW1wb3J0IHsgQXVkaW9DdHJsIH0gZnJvbSAnLi4vYXVkaW8nO1xuaW1wb3J0IHsgc2V0VG91Y2hHYW1lcGFkIH0gZnJvbSAnLi4vcGxhdGZvcm0nO1xuaW1wb3J0IHsgRklHSFRFUlMgfSBmcm9tICcuLi9yb3N0ZXInO1xuaW1wb3J0IHR5cGUgeyBGaWdodGVyRGVmLCBHYW1lTW9kZSB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIFNlbGVjdERhdGEge1xuICBtb2RlPzogR2FtZU1vZGU7XG59XG5cbmV4cG9ydCBjbGFzcyBTZWxlY3RTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgbW9kZTogR2FtZU1vZGUgPSAnMXBfYWknO1xuICBwcml2YXRlIHAxSWR4ID0gMDtcbiAgcHJpdmF0ZSBwMklkeCA9IDE7XG4gIHByaXZhdGUgcGlja2luZ1Nsb3Q6ICdwMScgfCAncDInID0gJ3AxJztcbiAgcHJpdmF0ZSBfc3RhcnRpbmcgPSBmYWxzZTtcblxuICBwcml2YXRlIHAxUHJldmlld1Nwcml0ZSE6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGU7XG4gIHByaXZhdGUgcDJQcmV2aWV3U3ByaXRlITogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgcHJpdmF0ZSBwMU5hbWVUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgcDJOYW1lVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHAxRGV0YWlsc1RleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBwMkRldGFpbHNUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgc2xvdEhpbnRUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgY2FyZEJvcmRlcnM6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGVbXSA9IFtdO1xuICBwcml2YXRlIGNhcmRCYWRnZXM6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0W10gPSBbXTtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ1NlbGVjdFNjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBpbml0KGRhdGE/OiBTZWxlY3REYXRhKTogdm9pZCB7XG4gICAgdGhpcy5tb2RlID0gZGF0YT8ubW9kZSA/PyAnMXBfYWknO1xuICAgIHRoaXMucDFJZHggPSAwO1xuICAgIHRoaXMucDJJZHggPSAxO1xuICAgIHRoaXMucGlja2luZ1Nsb3QgPSAncDEnO1xuICAgIHRoaXMuX3N0YXJ0aW5nID0gZmFsc2U7XG4gICAgdGhpcy5jYXJkQm9yZGVycyA9IFtdO1xuICAgIHRoaXMuY2FyZEJhZGdlcyA9IFtdO1xuICAgIHNldFRvdWNoR2FtZXBhZChudWxsKTtcbiAgfVxuXG4gIHB1YmxpYyBjcmVhdGUoKTogdm9pZCB7XG4gICAgY29uc3QgeyB3aWR0aCwgaGVpZ2h0IH0gPSB0aGlzLnNjYWxlO1xuICAgIGNvbnN0IGN4ID0gd2lkdGggKiAwLjU7XG4gICAgY29uc3QgY3kgPSBoZWlnaHQgKiAwLjU7XG5cbiAgICAvLyBCYWNrZ3JvdW5kXG4gICAgY29uc3QgYmcgPSB0aGlzLmFkZC5pbWFnZShjeCwgY3ksICdraXRjaGVuX3BvdF9hcmVuYScpO1xuICAgIGJnLnNldFNjYWxlKE1hdGgubWF4KHdpZHRoIC8gYmcud2lkdGgsIGhlaWdodCAvIGJnLmhlaWdodCkpO1xuICAgIHRoaXMuYWRkLnJlY3RhbmdsZShjeCwgY3ksIHdpZHRoLCBoZWlnaHQsIDB4MTYwYTA0LCAwLjcyKTtcblxuICAgIC8vIFRvcCBiYXJcbiAgICB0aGlzLmFkZFxuICAgICAgLnRleHQoY3gsIDMyLCAnU0VMRUNUIFlPVVIgQ0hBTVBJT04nLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdCYW5nZXJzLCBJbXBhY3QsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzQ2cHgnLFxuICAgICAgICBjb2xvcjogJyNmZmJlMGInLFxuICAgICAgICBzdHJva2U6ICcjMmIwZDAwJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA4LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIGNvbnN0IG1vZGVCYWRnZSA9IHRoaXMubW9kZSA9PT0gJzFwX2FpJyA/ICdNT0RFOiAxUCBWUyBDUFUnIDogJ01PREU6IDJQIExPQ0FMIFZFUlNVUyc7XG4gICAgdGhpcy5hZGRcbiAgICAgIC50ZXh0KHdpZHRoIC0gMjIsIDIyLCBtb2RlQmFkZ2UsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgICAgY29sb3I6ICcjZmZlOGMyJyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnIzNhMWEwYScsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogMTIsIHk6IDYgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDEsIDApO1xuXG4gICAgLy8gQmFjayBidXR0b25cbiAgICBjb25zdCBiYWNrQnRuID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDIyLCAyMiwgJzwgQkFDSycsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0JhbmdlcnMsIEltcGFjdCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMjRweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZThjMicsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJyM1YzI2MGUnLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDE0LCB5OiA2IH0sXG4gICAgICB9KVxuICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICBiYWNrQnRuLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIEF1ZGlvQ3RybC5wbGF5KHRoaXMsICdzZnhfdWlfc2VsZWN0JywgMC41KTtcbiAgICAgIHRoaXMuc2NlbmUuc3RhcnQoJ1RpdGxlU2NlbmUnKTtcbiAgICB9KTtcblxuICAgIC8vIFNsb3Qgc2VsZWN0b3IgdG9nZ2xlIChQaWNrIFAxIHZzIFBpY2sgUDIvQ1BVKVxuICAgIHRoaXMuc2xvdEhpbnRUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KGN4LCA3NCwgJycsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNnB4JyxcbiAgICAgICAgY29sb3I6ICcjZmZkMTY2JyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnIzNhMTYwOCcsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogMTYsIHk6IDUgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgdGhpcy5zbG90SGludFRleHQub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy5waWNraW5nU2xvdCA9IHRoaXMucGlja2luZ1Nsb3QgPT09ICdwMScgPyAncDInIDogJ3AxJztcbiAgICAgIEF1ZGlvQ3RybC5wbGF5KHRoaXMsICdzZnhfdWlfaG92ZXInLCAwLjUpO1xuICAgICAgdGhpcy5yZWZyZXNoU2VsZWN0aW9uVUkoKTtcbiAgICB9KTtcblxuICAgIC8vIExlZnQgJiBSaWdodCBDaGFtcGlvbiBQcmV2aWV3IFBhbmVsc1xuICAgIGNvbnN0IHBhbmVsVyA9IE1hdGgubWluKDI3NSwgTWF0aC5mbG9vcih3aWR0aCAqIDAuMjIpKTtcbiAgICBjb25zdCBwYW5lbEggPSBNYXRoLm1pbig0MzAsIGhlaWdodCAtIDE4MCk7XG4gICAgY29uc3QgcGFuZWxZID0gaGVpZ2h0ICogMC40OTtcblxuICAgIGNvbnN0IHAxUGFuZWxYID0gTWF0aC5tYXgocGFuZWxXICogMC41ICsgMTgsIHdpZHRoICogMC4xMzUpO1xuICAgIGNvbnN0IHAyUGFuZWxYID0gTWF0aC5taW4od2lkdGggLSBwYW5lbFcgKiAwLjUgLSAxOCwgd2lkdGggKiAwLjg2NSk7XG5cbiAgICB0aGlzLmFkZC5yZWN0YW5nbGUocDFQYW5lbFgsIHBhbmVsWSwgcGFuZWxXLCBwYW5lbEgsIDB4MjYxMjA4LCAwLjkyKS5zZXRTdHJva2VTdHlsZSgzLCAweGZmN2IwMCk7XG4gICAgdGhpcy5hZGQucmVjdGFuZ2xlKHAyUGFuZWxYLCBwYW5lbFksIHBhbmVsVywgcGFuZWxILCAweDI2MTIwOCwgMC45Mikuc2V0U3Ryb2tlU3R5bGUoMywgMHgzYTg2ZmYpO1xuXG4gICAgdGhpcy5hZGRcbiAgICAgIC50ZXh0KHAxUGFuZWxYLCBwYW5lbFkgLSBwYW5lbEggKiAwLjUgKyAxNiwgJ1BMQVlFUiAxJywge1xuICAgICAgICBmb250RmFtaWx5OiAnQmFuZ2VycywgSW1wYWN0LCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcyMnB4JyxcbiAgICAgICAgY29sb3I6ICcjZmY5ZjFjJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMClcbiAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSlcbiAgICAgIC5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgIHRoaXMucGlja2luZ1Nsb3QgPSAncDEnO1xuICAgICAgICB0aGlzLnJlZnJlc2hTZWxlY3Rpb25VSSgpO1xuICAgICAgfSk7XG5cbiAgICB0aGlzLmFkZFxuICAgICAgLnRleHQocDJQYW5lbFgsIHBhbmVsWSAtIHBhbmVsSCAqIDAuNSArIDE2LCB0aGlzLm1vZGUgPT09ICcxcF9haScgPyAnQ1BVIENIQUxMRU5HRVInIDogJ1BMQVlFUiAyJywge1xuICAgICAgICBmb250RmFtaWx5OiAnQmFuZ2VycywgSW1wYWN0LCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcyMnB4JyxcbiAgICAgICAgY29sb3I6ICcjNGVhOGRlJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMClcbiAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSlcbiAgICAgIC5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgIHRoaXMucGlja2luZ1Nsb3QgPSAncDInO1xuICAgICAgICB0aGlzLnJlZnJlc2hTZWxlY3Rpb25VSSgpO1xuICAgICAgfSk7XG5cbiAgICB0aGlzLnAxUHJldmlld1Nwcml0ZSA9IHRoaXMuYWRkLnNwcml0ZShwMVBhbmVsWCwgcGFuZWxZIC0gMjAsIEZJR0hURVJTWzBdLmlkKS5zZXRTY2FsZSgwLjM2KTtcbiAgICB0aGlzLnAyUHJldmlld1Nwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAuc3ByaXRlKHAyUGFuZWxYLCBwYW5lbFkgLSAyMCwgRklHSFRFUlNbMV0uaWQpXG4gICAgICAuc2V0U2NhbGUoMC4zNilcbiAgICAgIC5zZXRGbGlwWCh0cnVlKTtcblxuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBbdGhpcy5wMVByZXZpZXdTcHJpdGUsIHRoaXMucDJQcmV2aWV3U3ByaXRlXSxcbiAgICAgIHk6IHBhbmVsWSAtIDI2LFxuICAgICAgZHVyYXRpb246IDY1MCxcbiAgICAgIHlveW86IHRydWUsXG4gICAgICByZXBlYXQ6IC0xLFxuICAgICAgZWFzZTogJ1NpbmUuZWFzZUluT3V0JyxcbiAgICB9KTtcblxuICAgIHRoaXMucDFOYW1lVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChwMVBhbmVsWCwgcGFuZWxZICsgNTgsICcnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdCYW5nZXJzLCBJbXBhY3QsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzI4cHgnLFxuICAgICAgICBjb2xvcjogJyNmZmY4ZTcnLFxuICAgICAgICBzdHJva2U6ICcjMWEwOTAyJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA1LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIHRoaXMucDJOYW1lVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChwMlBhbmVsWCwgcGFuZWxZICsgNTgsICcnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdCYW5nZXJzLCBJbXBhY3QsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzI4cHgnLFxuICAgICAgICBjb2xvcjogJyNmZmY4ZTcnLFxuICAgICAgICBzdHJva2U6ICcjMWEwOTAyJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA1LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIHRoaXMucDFEZXRhaWxzVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChwMVBhbmVsWCwgcGFuZWxZICsgODQsICcnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZThjMicsXG4gICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgICAgd29yZFdyYXA6IHsgd2lkdGg6IHBhbmVsVyAtIDIyIH0sXG4gICAgICAgIGxpbmVTcGFjaW5nOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwKTtcblxuICAgIHRoaXMucDJEZXRhaWxzVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dChwMlBhbmVsWCwgcGFuZWxZICsgODQsICcnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTJweCcsXG4gICAgICAgIGNvbG9yOiAnI2JkZTBmZScsXG4gICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgICAgd29yZFdyYXA6IHsgd2lkdGg6IHBhbmVsVyAtIDIyIH0sXG4gICAgICAgIGxpbmVTcGFjaW5nOiA0LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAwKTtcblxuICAgIC8vIENlbnRlciAyeDQgUm9zdGVyIEdyaWRcbiAgICBjb25zdCBjb2xzID0gNDtcbiAgICBjb25zdCBjYXJkVyA9IE1hdGgubWluKDEzOCwgTWF0aC5mbG9vcigod2lkdGggLSBwYW5lbFcgKiAyIC0gOTYpIC8gNCkpO1xuICAgIGNvbnN0IGNhcmRIID0gTWF0aC5taW4oMTcwLCBNYXRoLmZsb29yKChoZWlnaHQgLSAyMzApIC8gMikpO1xuICAgIGNvbnN0IGdhcFggPSAxMjtcbiAgICBjb25zdCBnYXBZID0gMTQ7XG4gICAgY29uc3QgZ3JpZFcgPSBjb2xzICogY2FyZFcgKyAoY29scyAtIDEpICogZ2FwWDtcbiAgICBjb25zdCBzdGFydFggPSBjeCAtIGdyaWRXICogMC41ICsgY2FyZFcgKiAwLjU7XG4gICAgY29uc3Qgc3RhcnRZID0gcGFuZWxZIC0gY2FyZEggKiAwLjUgLSBnYXBZICogMC41IC0gMTA7XG5cbiAgICBGSUdIVEVSUy5mb3JFYWNoKChmLCBpZHgpID0+IHtcbiAgICAgIGNvbnN0IGNvbCA9IGlkeCAlIGNvbHM7XG4gICAgICBjb25zdCByb3cgPSBNYXRoLmZsb29yKGlkeCAvIGNvbHMpO1xuICAgICAgY29uc3QgeCA9IHN0YXJ0WCArIGNvbCAqIChjYXJkVyArIGdhcFgpO1xuICAgICAgY29uc3QgeSA9IHN0YXJ0WSArIHJvdyAqIChjYXJkSCArIGdhcFkpO1xuXG4gICAgICBjb25zdCBjYXJkQmcgPSB0aGlzLmFkZC5yZWN0YW5nbGUoeCwgeSwgY2FyZFcsIGNhcmRILCAweDMyMTkwYiwgMC45NSkuc2V0U3Ryb2tlU3R5bGUoMywgMHg4YTRiMjQpO1xuICAgICAgY29uc3QgcG9ydHJhaXQgPSB0aGlzLmFkZC5pbWFnZSh4LCB5IC0gMTYsIGYuaWQpO1xuICAgICAgY29uc3QgbWF4RGltID0gTWF0aC5taW4oY2FyZFcgLSAxOCwgY2FyZEggLSA1NCk7XG4gICAgICBwb3J0cmFpdC5zZXRTY2FsZShNYXRoLm1pbihtYXhEaW0gLyBwb3J0cmFpdC53aWR0aCwgbWF4RGltIC8gcG9ydHJhaXQuaGVpZ2h0KSk7XG5cbiAgICAgIGNvbnN0IG5hbWVQbGF0ZSA9IHRoaXMuYWRkLnJlY3RhbmdsZSh4LCB5ICsgY2FyZEggKiAwLjUgLSAyMCwgY2FyZFcgLSA2LCAzNiwgMHgxYTBiMDQsIDAuODgpO1xuICAgICAgY29uc3QgbmFtZUxibCA9IHRoaXMuYWRkXG4gICAgICAgIC50ZXh0KHgsIHkgKyBjYXJkSCAqIDAuNSAtIDIwLCBmLm5hbWUudG9VcHBlckNhc2UoKSwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdCYW5nZXJzLCBJbXBhY3QsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiBjYXJkVyA8IDExNSA/ICcxM3B4JyA6ICcxNnB4JyxcbiAgICAgICAgICBjb2xvcjogJyNmZmY4ZTcnLFxuICAgICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgICAgICB3b3JkV3JhcDogeyB3aWR0aDogY2FyZFcgLSAxMCB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICAgIGNvbnN0IGJhZGdlID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoeCAtIGNhcmRXICogMC41ICsgNiwgeSAtIGNhcmRIICogMC41ICsgNCwgJycsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnQmFuZ2VycywgSW1wYWN0LCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE1cHgnLFxuICAgICAgICAgIGNvbG9yOiAnI2ZmZmZmZicsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnI2ZmN2IwMCcsXG4gICAgICAgICAgcGFkZGluZzogeyB4OiA2LCB5OiAyIH0sXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgICAgdGhpcy5jYXJkQm9yZGVycy5wdXNoKGNhcmRCZyk7XG4gICAgICB0aGlzLmNhcmRCYWRnZXMucHVzaChiYWRnZSk7XG5cbiAgICAgIGNhcmRCZy5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgICBjYXJkQmcub24oJ3BvaW50ZXJvdmVyJywgKCkgPT4ge1xuICAgICAgICBBdWRpb0N0cmwucGxheSh0aGlzLCAnc2Z4X3VpX2hvdmVyJywgMC4zNSk7XG4gICAgICB9KTtcbiAgICAgIGNhcmRCZy5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICAgIEF1ZGlvQ3RybC51bmxvY2tBbmRTdGFydE11c2ljKHRoaXMpO1xuICAgICAgICBBdWRpb0N0cmwucGxheSh0aGlzLCAnc2Z4X3VpX3NlbGVjdCcsIDAuNjUpO1xuICAgICAgICBpZiAodGhpcy5waWNraW5nU2xvdCA9PT0gJ3AxJykge1xuICAgICAgICAgIHRoaXMucDFJZHggPSBpZHg7XG4gICAgICAgICAgaWYgKHRoaXMubW9kZSA9PT0gJzFwX2FpJykge1xuICAgICAgICAgICAgdGhpcy5waWNraW5nU2xvdCA9ICdwMic7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMucGlja2luZ1Nsb3QgPSAncDInO1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLnAySWR4ID0gaWR4O1xuICAgICAgICB9XG4gICAgICAgIHRoaXMucmVmcmVzaFNlbGVjdGlvblVJKCk7XG4gICAgICB9KTtcblxuICAgICAgLy8gS2VlcCB1bnVzZWQgdmFyaWFibGVzIHRpZHlcbiAgICAgIHZvaWQgbmFtZVBsYXRlO1xuICAgICAgdm9pZCBuYW1lTGJsO1xuICAgIH0pO1xuXG4gICAgLy8gQm90dG9tIENUQSBSb3c6IFJhbmRvbWl6ZSBPcHBvbmVudCArIEZJR0hUIVxuICAgIGNvbnN0IGJ0blkgPSBoZWlnaHQgLSA0ODtcbiAgICBjb25zdCByYW5kQnRuID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUoY3ggLSAxNzAsIGJ0blksIDIwMCwgNDgsIDB4NWMzMDE4LCAwLjk2KVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDMsIDB4ZjRhMjYxKVxuICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICB0aGlzLmFkZFxuICAgICAgLnRleHQoY3ggLSAxNzAsIGJ0blksICdSQU5ET00gTUFUQ0hVUCcsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0JhbmdlcnMsIEltcGFjdCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMjJweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZThjMicsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIHJhbmRCdG4ub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgQXVkaW9DdHJsLnBsYXkodGhpcywgJ3NmeF91aV9zZWxlY3QnLCAwLjYpO1xuICAgICAgdGhpcy5wMUlkeCA9IFBoYXNlci5NYXRoLkJldHdlZW4oMCwgRklHSFRFUlMubGVuZ3RoIC0gMSk7XG4gICAgICB0aGlzLnAySWR4ID0gKHRoaXMucDFJZHggKyBQaGFzZXIuTWF0aC5CZXR3ZWVuKDEsIEZJR0hURVJTLmxlbmd0aCAtIDEpKSAlIEZJR0hURVJTLmxlbmd0aDtcbiAgICAgIHRoaXMucmVmcmVzaFNlbGVjdGlvblVJKCk7XG4gICAgfSk7XG5cbiAgICBjb25zdCBmaWdodEJ0biA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKGN4ICsgMTE1LCBidG5ZLCAyNjAsIDU2LCAweGU2Mzk0NiwgMC45OClcbiAgICAgIC5zZXRTdHJva2VTdHlsZSg0LCAweGZmYmUwYilcbiAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgdGhpcy5hZGRcbiAgICAgIC50ZXh0KGN4ICsgMTE1LCBidG5ZICsgMSwgJ0JPSUwgJiBGSUdIVCEnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdCYW5nZXJzLCBJbXBhY3QsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzMycHgnLFxuICAgICAgICBjb2xvcjogJyNmZmY4ZTcnLFxuICAgICAgICBzdHJva2U6ICcjMmIwZDAwJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA2LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIGZpZ2h0QnRuLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IGZpZ2h0QnRuLnNldFNjYWxlKDEuMDQpKTtcbiAgICBmaWdodEJ0bi5vbigncG9pbnRlcm91dCcsICgpID0+IGZpZ2h0QnRuLnNldFNjYWxlKDEpKTtcbiAgICBmaWdodEJ0bi5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB0aGlzLmxhdW5jaE1hdGNoKCkpO1xuXG4gICAgdGhpcy5pbnB1dC5rZXlib2FyZD8ub24oJ2tleWRvd24tRU5URVInLCAoKSA9PiB0aGlzLmxhdW5jaE1hdGNoKCkpO1xuICAgIHRoaXMuaW5wdXQua2V5Ym9hcmQ/Lm9uKCdrZXlkb3duLVNQQUNFJywgKCkgPT4gdGhpcy5sYXVuY2hNYXRjaCgpKTtcblxuICAgIHRoaXMucmVmcmVzaFNlbGVjdGlvblVJKCk7XG4gICAgdGhpcy5zeW5jRGVidWdIYW5kbGUoKTtcbiAgfVxuXG4gIHByaXZhdGUgZm9ybWF0RmlnaHRlckRldGFpbHMoZjogRmlnaHRlckRlZik6IHN0cmluZyB7XG4gICAgY29uc3Qgc3BkU3RhcnMgPSBmLndhbGtTcGVlZCA+PSAzNjAgPyAnXHUyNjA1XHUyNjA1XHUyNjA1XHUyNjA1XHUyNjA1JyA6IGYud2Fsa1NwZWVkID49IDMwMCA/ICdcdTI2MDVcdTI2MDVcdTI2MDVcdTI2MDUnIDogJ1x1MjYwNVx1MjYwNVx1MjYwNSc7XG4gICAgY29uc3QgcHdyU3RhcnMgPSBmLnB1bmNoRGFtYWdlID49IDEwID8gJ1x1MjYwNVx1MjYwNVx1MjYwNVx1MjYwNVx1MjYwNScgOiBmLnB1bmNoRGFtYWdlID49IDggPyAnXHUyNjA1XHUyNjA1XHUyNjA1XHUyNjA1JyA6ICdcdTI2MDVcdTI2MDVcdTI2MDUnO1xuICAgIHJldHVybiBbXG4gICAgICBgJHtmLmFyY2hldHlwZX0gIHwgIEhQOiAke2YubWF4SHB9YCxcbiAgICAgIGBTUEQ6ICR7c3BkU3RhcnN9ICBQV1I6ICR7cHdyU3RhcnN9YCxcbiAgICAgIGBTUEVDSUFMUzpgLFxuICAgICAgYFx1MjAyMiAke2Yuc3BlY2lhbHNbMF0ubmFtZX0gKCR7Zi5zcGVjaWFsc1swXS5jb3N0fSlgLFxuICAgICAgYFx1MjAyMiAke2Yuc3BlY2lhbHNbMV0ubmFtZX0gKCR7Zi5zcGVjaWFsc1sxXS5jb3N0fSlgLFxuICAgICAgYFx1MjAyMiAke2Yuc3BlY2lhbHNbMl0ubmFtZX0gKCR7Zi5zcGVjaWFsc1syXS5jb3N0fSlgLFxuICAgIF0uam9pbignXFxuJyk7XG4gIH1cblxuICBwcml2YXRlIHJlZnJlc2hTZWxlY3Rpb25VSSgpOiB2b2lkIHtcbiAgICBjb25zdCBwMSA9IEZJR0hURVJTW3RoaXMucDFJZHhdO1xuICAgIGNvbnN0IHAyID0gRklHSFRFUlNbdGhpcy5wMklkeF07XG5cbiAgICB0aGlzLnAxUHJldmlld1Nwcml0ZS5zZXRUZXh0dXJlKHAxLmlkKTtcbiAgICB0aGlzLnAxUHJldmlld1Nwcml0ZS5zZXRTY2FsZShNYXRoLm1pbigxNDUgLyB0aGlzLnAxUHJldmlld1Nwcml0ZS53aWR0aCwgMTQ1IC8gdGhpcy5wMVByZXZpZXdTcHJpdGUuaGVpZ2h0KSk7XG4gICAgdGhpcy5wMU5hbWVUZXh0LnNldFRleHQocDEubmFtZS50b1VwcGVyQ2FzZSgpKTtcbiAgICB0aGlzLnAxRGV0YWlsc1RleHQuc2V0VGV4dCh0aGlzLmZvcm1hdEZpZ2h0ZXJEZXRhaWxzKHAxKSk7XG5cbiAgICB0aGlzLnAyUHJldmlld1Nwcml0ZS5zZXRUZXh0dXJlKHAyLmlkKTtcbiAgICB0aGlzLnAyUHJldmlld1Nwcml0ZS5zZXRTY2FsZShNYXRoLm1pbigxNDUgLyB0aGlzLnAyUHJldmlld1Nwcml0ZS53aWR0aCwgMTQ1IC8gdGhpcy5wMlByZXZpZXdTcHJpdGUuaGVpZ2h0KSk7XG4gICAgdGhpcy5wMk5hbWVUZXh0LnNldFRleHQocDIubmFtZS50b1VwcGVyQ2FzZSgpKTtcbiAgICB0aGlzLnAyRGV0YWlsc1RleHQuc2V0VGV4dCh0aGlzLmZvcm1hdEZpZ2h0ZXJEZXRhaWxzKHAyKSk7XG5cbiAgICBjb25zdCBzbG90TGFiZWwgPVxuICAgICAgdGhpcy5waWNraW5nU2xvdCA9PT0gJ3AxJ1xuICAgICAgICA/ICdQSUNLSU5HOiBQTEFZRVIgMSAgKENsaWNrIGEgY2FyZCBvciB0YXAgaGVyZSB0byBzd2l0Y2ggdG8gUDIvQ1BVKSdcbiAgICAgICAgOiBgUElDS0lORzogJHt0aGlzLm1vZGUgPT09ICcxcF9haScgPyAnQ1BVIENIQUxMRU5HRVInIDogJ1BMQVlFUiAyJ30gIChDbGljayBhIGNhcmQgb3IgdGFwIGhlcmUgdG8gc3dpdGNoIHRvIFAxKWA7XG4gICAgdGhpcy5zbG90SGludFRleHQuc2V0VGV4dChzbG90TGFiZWwpO1xuXG4gICAgdGhpcy5jYXJkQm9yZGVycy5mb3JFYWNoKChib3JkZXIsIGlkeCkgPT4ge1xuICAgICAgY29uc3QgYmFkZ2UgPSB0aGlzLmNhcmRCYWRnZXNbaWR4XTtcbiAgICAgIGlmIChpZHggPT09IHRoaXMucDFJZHggJiYgaWR4ID09PSB0aGlzLnAySWR4KSB7XG4gICAgICAgIGJvcmRlci5zZXRTdHJva2VTdHlsZSg0LCAweGZmYmUwYik7XG4gICAgICAgIGJhZGdlLnNldFRleHQoJ1AxICYgUDInKS5zZXRCYWNrZ3JvdW5kQ29sb3IoJyM5ZDRlZGQnKS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgfSBlbHNlIGlmIChpZHggPT09IHRoaXMucDFJZHgpIHtcbiAgICAgICAgYm9yZGVyLnNldFN0cm9rZVN0eWxlKDQsIDB4ZmY3YjAwKTtcbiAgICAgICAgYmFkZ2Uuc2V0VGV4dCgnUDEnKS5zZXRCYWNrZ3JvdW5kQ29sb3IoJyNmZjdiMDAnKS5zZXRWaXNpYmxlKHRydWUpO1xuICAgICAgfSBlbHNlIGlmIChpZHggPT09IHRoaXMucDJJZHgpIHtcbiAgICAgICAgYm9yZGVyLnNldFN0cm9rZVN0eWxlKDQsIDB4M2E4NmZmKTtcbiAgICAgICAgYmFkZ2VcbiAgICAgICAgICAuc2V0VGV4dCh0aGlzLm1vZGUgPT09ICcxcF9haScgPyAnQ1BVJyA6ICdQMicpXG4gICAgICAgICAgLnNldEJhY2tncm91bmRDb2xvcignIzNhODZmZicpXG4gICAgICAgICAgLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBib3JkZXIuc2V0U3Ryb2tlU3R5bGUoMywgMHg4YTRiMjQpO1xuICAgICAgICBiYWRnZS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgbGF1bmNoTWF0Y2goKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuX3N0YXJ0aW5nKSByZXR1cm47XG4gICAgdGhpcy5fc3RhcnRpbmcgPSB0cnVlO1xuICAgIEF1ZGlvQ3RybC51bmxvY2tBbmRTdGFydE11c2ljKHRoaXMpO1xuICAgIEF1ZGlvQ3RybC5wbGF5KHRoaXMsICdzZnhfcm91bmRfc3RhcnQnLCAwLjc1KTtcbiAgICB0aGlzLnNjZW5lLnN0YXJ0KCdCYXR0bGVTY2VuZScsIHtcbiAgICAgIG1vZGU6IHRoaXMubW9kZSxcbiAgICAgIHAxSWQ6IEZJR0hURVJTW3RoaXMucDFJZHhdLmlkLFxuICAgICAgcDJJZDogRklHSFRFUlNbdGhpcy5wMklkeF0uaWQsXG4gICAgfSk7XG4gIH1cblxuICBwcml2YXRlIHN5bmNEZWJ1Z0hhbmRsZSgpOiB2b2lkIHtcbiAgICB3aW5kb3cuZ2FtZSA9IHtcbiAgICAgIHN0YXRlOiB7XG4gICAgICAgIHNjcmVlbjogJ3NlbGVjdCcsXG4gICAgICAgIG1vZGU6IHRoaXMubW9kZSxcbiAgICAgICAgcm91bmQ6IDAsXG4gICAgICAgIHRpbWVyOiA5OSxcbiAgICAgICAgcGhhc2U6ICdzZWxlY3QnLFxuICAgICAgICBzY29yZTogMCxcbiAgICAgICAgbGl2ZXM6IDIsXG4gICAgICAgIGZpbmlzaGVyV2luZG93OiBmYWxzZSxcbiAgICAgICAgd2lubmVyOiBudWxsLFxuICAgICAgICBwbGF5ZXI6IG51bGwsXG4gICAgICAgIG9wcG9uZW50OiBudWxsLFxuICAgICAgfSxcbiAgICAgIHNpbTogKHNlY29uZHM6IG51bWJlcikgPT4ge1xuICAgICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAvIDAuMDE2KSk7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICAgIHRoaXMuZ2FtZS5sb29wLnRpY2soKTtcbiAgICAgICAgfVxuICAgICAgfSxcbiAgICAgIHBhdXNlOiAoKSA9PiB0aGlzLnNjZW5lLnBhdXNlKCksXG4gICAgICByZXN1bWU6ICgpID0+IHRoaXMuc2NlbmUucmVzdW1lKCksXG4gICAgfTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IGVuc3VyZUZpZ2h0ZXJBbmltYXRpb25zLCBxdWV1ZUZpZ2h0ZXJBbmltVGV4dHVyZXMgfSBmcm9tICcuLi9hbmltTG9hZGVyJztcbmltcG9ydCB7IEF1ZGlvQ3RybCB9IGZyb20gJy4uL2F1ZGlvJztcbmltcG9ydCB7XG4gIEFSRU5BX0xFRlQsXG4gIEFSRU5BX1JJR0hULFxuICBGaWdodGVyLFxuICBGaWdodGVySW5wdXQsXG4gIEZMT09SX1ksXG4gIEhpdGJveEV2ZW50LFxuICBXT1JMRF9ILFxuICBXT1JMRF9XLFxufSBmcm9tICcuLi9maWdodGVyJztcbmltcG9ydCB7IGxvYWRSZWNvcmRzLCBzYXZlUmVjb3Jkcywgc2V0VG91Y2hHYW1lcGFkIH0gZnJvbSAnLi4vcGxhdGZvcm0nO1xuaW1wb3J0IHsgZ2V0RmlnaHRlckRlZiB9IGZyb20gJy4uL3Jvc3Rlcic7XG5pbXBvcnQgdHlwZSB7IEZpZ2h0ZXJJZCwgR2FtZU1vZGUsIFNwZWNpYWxNb3ZlRGVmIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5pbnRlcmZhY2UgQmF0dGxlRGF0YSB7XG4gIG1vZGU/OiBHYW1lTW9kZTtcbiAgcDFJZD86IEZpZ2h0ZXJJZDtcbiAgcDJJZD86IEZpZ2h0ZXJJZDtcbn1cblxudHlwZSBNYXRjaFBoYXNlID1cbiAgfCAnaW50cm8nXG4gIHwgJ2ZpZ2h0J1xuICB8ICdyb3VuZF9lbmQnXG4gIHwgJ2ZpbmlzaGVyX3dpbmRvdydcbiAgfCAnZmluaXNoZXJfYW5pbSdcbiAgfCAnbWF0Y2hfb3Zlcic7XG5cbmludGVyZmFjZSBBY3RpdmVQcm9qZWN0aWxlIHtcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBvd25lcjogJ3AxJyB8ICdwMic7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICB2eDogbnVtYmVyO1xuICB2eTogbnVtYmVyO1xuICBkYW1hZ2U6IG51bWJlcjtcbiAga25vY2tiYWNrWDogbnVtYmVyO1xuICBrbm9ja2JhY2tZOiBudW1iZXI7XG4gIGNvbG9yOiBudW1iZXI7XG4gIGxpZmU6IG51bWJlcjtcbiAgYm9vbWVyYW5nOiBib29sZWFuO1xuICBoYXNSZXR1cm5lZDogYm9vbGVhbjtcbiAgaGl0SWRzOiBTZXQ8J3AxJyB8ICdwMic+O1xufVxuXG5leHBvcnQgY2xhc3MgQmF0dGxlU2NlbmUgZXh0ZW5kcyBQaGFzZXIuU2NlbmUge1xuICBwcml2YXRlIG1vZGU6IEdhbWVNb2RlID0gJzFwX2FpJztcbiAgcHJpdmF0ZSBwMUlkOiBGaWdodGVySWQgPSAncnVzc2V0X2JydWlzZXInO1xuICBwcml2YXRlIHAySWQ6IEZpZ2h0ZXJJZCA9ICdzd2VldF9zcHVkJztcblxuICBwcml2YXRlIHdvcmxkTGF5ZXIhOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIGh1ZExheWVyITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBodWRDYW0hOiBQaGFzZXIuQ2FtZXJhcy5TY2VuZTJELkNhbWVyYTtcblxuICBwcml2YXRlIHAxITogRmlnaHRlcjtcbiAgcHJpdmF0ZSBwMiE6IEZpZ2h0ZXI7XG4gIHByaXZhdGUgcHJvamVjdGlsZXM6IEFjdGl2ZVByb2plY3RpbGVbXSA9IFtdO1xuXG4gIHByaXZhdGUgcm91bmQgPSAxO1xuICBwcml2YXRlIHJvdW5kVGltZXIgPSA5OTtcbiAgcHJpdmF0ZSBwaGFzZTogTWF0Y2hQaGFzZSA9ICdpbnRybyc7XG4gIHByaXZhdGUgcGhhc2VUaW1lciA9IDA7XG4gIHByaXZhdGUgaGl0c3RvcFRpbWVyID0gMDtcbiAgcHJpdmF0ZSBpc1BhdXNlZCA9IGZhbHNlO1xuICBwcml2YXRlIHNjb3JlID0gMDtcbiAgcHJpdmF0ZSBmaW5pc2hlckNvdW50ID0gMDtcbiAgcHJpdmF0ZSBiZXN0Q29tYm8gPSAwO1xuICBwcml2YXRlIHdpbm5lclNsb3Q6ICdwMScgfCAncDInIHwgbnVsbCA9IG51bGw7XG5cbiAgLy8gSW5wdXQga2V5c1xuICBwcml2YXRlIGtleXMhOiBSZWNvcmQ8c3RyaW5nLCBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5PjtcbiAgcHJpdmF0ZSBwMVByZXYgPSB7IHB1bmNoOiBmYWxzZSwga2ljazogZmFsc2UsIHMxOiBmYWxzZSwgczI6IGZhbHNlLCBzMzogZmFsc2UgfTtcbiAgcHJpdmF0ZSBwMlByZXYgPSB7IHB1bmNoOiBmYWxzZSwga2ljazogZmFsc2UsIHMxOiBmYWxzZSwgczI6IGZhbHNlLCBzMzogZmFsc2UgfTtcbiAgcHJpdmF0ZSBhaVRoaW5rVGltZXIgPSAwO1xuICBwcml2YXRlIGFpUGxhbjogJ2FwcHJvYWNoJyB8ICdyZXRyZWF0JyB8ICdibG9jaycgfCAnYXR0YWNrJyB8ICdqdW1wJyA9ICdhcHByb2FjaCc7XG5cbiAgLy8gSFVEIGVsZW1lbnRzIChzY3JlZW4tc3BhY2UpXG4gIHByaXZhdGUgcDFIcEZpbGwhOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwcml2YXRlIHAySHBGaWxsITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSBwMUhwTGFnITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSBwMkhwTGFnITogUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgcHJpdmF0ZSBwMUxhZ1JhdGlvID0gMTtcbiAgcHJpdmF0ZSBwMkxhZ1JhdGlvID0gMTtcbiAgcHJpdmF0ZSBwMU1ldGVyRmlsbCE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByaXZhdGUgcDJNZXRlckZpbGwhOiBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICBwcml2YXRlIHAxUm91bmREb3RzOiBQaGFzZXIuR2FtZU9iamVjdHMuQXJjW10gPSBbXTtcbiAgcHJpdmF0ZSBwMlJvdW5kRG90czogUGhhc2VyLkdhbWVPYmplY3RzLkFyY1tdID0gW107XG4gIHByaXZhdGUgdGltZXJUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgcm91bmRCYW5uZXIhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBzdWJCYW5uZXIhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBwMUNvbWJvVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIHAyQ29tYm9UZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgcDFTcGVjaWFsQnRuczogUGhhc2VyLkdhbWVPYmplY3RzLlRleHRbXSA9IFtdO1xuICBwcml2YXRlIGZpbmlzaGVyUHJvbXB0Q29udGFpbmVyITogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcjtcbiAgcHJpdmF0ZSBwb3N0TWF0Y2hDb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBjb250cm9sc0hlbHBPdmVybGF5OiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgZmluaXNoZXJTcG90bGlnaHQ6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGUgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBmaW5pc2hlckRpc2hTcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5TcHJpdGUgfCBudWxsID0gbnVsbDtcblxuICBwcml2YXRlIHJlc2l6ZUhhbmRsZXI/OiAoKSA9PiB2b2lkO1xuXG4gIC8vIExheW91dCBtZXRyaWNzXG4gIHByaXZhdGUgaHBCYXJXID0gMzYwO1xuICBwcml2YXRlIG1ldGVyQmFyVyA9IDI4MDtcblxuICBjb25zdHJ1Y3RvcigpIHtcbiAgICBzdXBlcih7IGtleTogJ0JhdHRsZVNjZW5lJyB9KTtcbiAgfVxuXG4gIHB1YmxpYyBpbml0KGRhdGE/OiBCYXR0bGVEYXRhKTogdm9pZCB7XG4gICAgdGhpcy5tb2RlID0gZGF0YT8ubW9kZSA/PyAnMXBfYWknO1xuICAgIHRoaXMucDFJZCA9IGRhdGE/LnAxSWQgPz8gJ3J1c3NldF9icnVpc2VyJztcbiAgICB0aGlzLnAySWQgPSBkYXRhPy5wMklkID8/ICdzd2VldF9zcHVkJztcbiAgICB0aGlzLnJvdW5kID0gMTtcbiAgICB0aGlzLnJvdW5kVGltZXIgPSA5OTtcbiAgICB0aGlzLnBoYXNlID0gJ2ludHJvJztcbiAgICB0aGlzLnBoYXNlVGltZXIgPSAxLjY7XG4gICAgdGhpcy5oaXRzdG9wVGltZXIgPSAwO1xuICAgIHRoaXMuaXNQYXVzZWQgPSBmYWxzZTtcbiAgICB0aGlzLnNjb3JlID0gMDtcbiAgICB0aGlzLndpbm5lclNsb3QgPSBudWxsO1xuICAgIHRoaXMucHJvamVjdGlsZXMgPSBbXTtcbiAgICB0aGlzLnAxUm91bmREb3RzID0gW107XG4gICAgdGhpcy5wMlJvdW5kRG90cyA9IFtdO1xuICAgIHRoaXMucDFTcGVjaWFsQnRucyA9IFtdO1xuICAgIHRoaXMucG9zdE1hdGNoQ29udGFpbmVyID0gbnVsbDtcbiAgICB0aGlzLmNvbnRyb2xzSGVscE92ZXJsYXkgPSBudWxsO1xuICAgIHRoaXMuZmluaXNoZXJTcG90bGlnaHQgPSBudWxsO1xuICAgIHRoaXMuZmluaXNoZXJEaXNoU3ByaXRlID0gbnVsbDtcbiAgfVxuXG4gIHB1YmxpYyBwcmVsb2FkKCk6IHZvaWQge1xuICAgIHF1ZXVlRmlnaHRlckFuaW1UZXh0dXJlcyh0aGlzLCB0aGlzLnAxSWQpO1xuICAgIHF1ZXVlRmlnaHRlckFuaW1UZXh0dXJlcyh0aGlzLCB0aGlzLnAySWQpO1xuICB9XG5cbiAgcHVibGljIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICBlbnN1cmVGaWdodGVyQW5pbWF0aW9ucyh0aGlzLCB0aGlzLnAxSWQpO1xuICAgIGVuc3VyZUZpZ2h0ZXJBbmltYXRpb25zKHRoaXMsIHRoaXMucDJJZCk7XG4gICAgdGhpcy53b3JsZExheWVyID0gdGhpcy5hZGQuY29udGFpbmVyKDAsIDApO1xuICAgIHRoaXMuaHVkTGF5ZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoNTApO1xuXG4gICAgLy8gQXJlbmEgQmFja2dyb3VuZCBpbnNpZGUgd29ybGRMYXllclxuICAgIGNvbnN0IGJnID0gdGhpcy5hZGQuaW1hZ2UoV09STERfVyAqIDAuNSwgV09STERfSCAqIDAuNSwgJ2tpdGNoZW5fcG90X2FyZW5hJyk7XG4gICAgY29uc3QgYmdTY2FsZSA9IE1hdGgubWF4KFdPUkxEX1cgLyBiZy53aWR0aCwgV09STERfSCAvIGJnLmhlaWdodCkgKiAxLjE1O1xuICAgIGJnLnNldFNjYWxlKGJnU2NhbGUpO1xuICAgIHRoaXMud29ybGRMYXllci5hZGQoYmcpO1xuXG4gICAgLy8gU3VidGxlIGRhcmsgcG90LXJpbSB2aWduZXR0ZSAmIGZsb29yIHNoYWRvdyBzdHJpcFxuICAgIGNvbnN0IGZsb29yQmFuZCA9IHRoaXMuYWRkLnJlY3RhbmdsZShXT1JMRF9XICogMC41LCBGTE9PUl9ZICsgNjAsIFdPUkxEX1cgKiAxLjQsIDE0MCwgMHgxZTBlMDYsIDAuMjUpO1xuICAgIHRoaXMud29ybGRMYXllci5hZGQoZmxvb3JCYW5kKTtcblxuICAgIC8vIEFtYmllbnQga2l0Y2hlbiBzdGVhbSAmIGJvaWxpbmcgYnJvdGggc3BhcmtzIGluc2lkZSB3b3JsZExheWVyXG4gICAgY29uc3Qgc3RlYW0gPSB0aGlzLmFkZC5wYXJ0aWNsZXMoMCwgMCwgJ3N0ZWFtX3B1ZmYnLCB7XG4gICAgICB4OiB7IG1pbjogMTMwLCBtYXg6IFdPUkxEX1cgLSAxMzAgfSxcbiAgICAgIHk6IEZMT09SX1kgLSAxMTAsXG4gICAgICBzcGVlZFk6IHsgbWluOiAtNTUsIG1heDogLTIyIH0sXG4gICAgICBzcGVlZFg6IHsgbWluOiAtMTQsIG1heDogMTQgfSxcbiAgICAgIHNjYWxlOiB7IHN0YXJ0OiAwLjM1LCBlbmQ6IDEuMjUgfSxcbiAgICAgIGFscGhhOiB7IHN0YXJ0OiAwLjIyLCBlbmQ6IDAgfSxcbiAgICAgIGxpZmVzcGFuOiAzMjAwLFxuICAgICAgZnJlcXVlbmN5OiAyNjAsXG4gICAgfSk7XG4gICAgY29uc3QgYnViYmxlcyA9IHRoaXMuYWRkLnBhcnRpY2xlcygwLCAwLCAnZ3JlYXNlX2Ryb3AnLCB7XG4gICAgICB4OiB7IG1pbjogMTYwLCBtYXg6IFdPUkxEX1cgLSAxNjAgfSxcbiAgICAgIHk6IEZMT09SX1kgLSA2NSxcbiAgICAgIHNwZWVkWTogeyBtaW46IC04NSwgbWF4OiAtMzUgfSxcbiAgICAgIHNjYWxlOiB7IHN0YXJ0OiAwLjMsIGVuZDogMC4wOCB9LFxuICAgICAgYWxwaGE6IHsgc3RhcnQ6IDAuNzUsIGVuZDogMCB9LFxuICAgICAgbGlmZXNwYW46IDEyMDAsXG4gICAgICBmcmVxdWVuY3k6IDM4MCxcbiAgICB9KTtcbiAgICB0aGlzLndvcmxkTGF5ZXIuYWRkKFtzdGVhbSwgYnViYmxlc10pO1xuXG4gICAgLy8gRmlnaHRlcnNcbiAgICB0aGlzLnAxID0gbmV3IEZpZ2h0ZXIodGhpcywgdGhpcy53b3JsZExheWVyLCAncDEnLCBnZXRGaWdodGVyRGVmKHRoaXMucDFJZCksIDM4MCk7XG4gICAgdGhpcy5wMiA9IG5ldyBGaWdodGVyKHRoaXMsIHRoaXMud29ybGRMYXllciwgJ3AyJywgZ2V0RmlnaHRlckRlZih0aGlzLnAySWQpLCA5MDApO1xuXG4gICAgLy8gRHVhbC1jYW1lcmEgc2V0dXA6IGNhbWVyYXMubWFpbiBmcmFtZXMgdGhlIDEyODB4NzIwIGFyZW5hIHJlc3BvbnNpdmVseSwgaHVkQ2FtIHJlbmRlcnMgY3Jpc3Agc2NyZWVuLXNwYWNlIEhVRCBvbiB0b3BcbiAgICB0aGlzLmh1ZENhbSA9IHRoaXMuY2FtZXJhcy5hZGQoMCwgMCwgdGhpcy5zY2FsZS53aWR0aCwgdGhpcy5zY2FsZS5oZWlnaHQpO1xuICAgIHRoaXMuaHVkQ2FtLmlnbm9yZSh0aGlzLndvcmxkTGF5ZXIpO1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLmlnbm9yZSh0aGlzLmh1ZExheWVyKTtcblxuICAgIC8vIEJ1aWxkIEhVRFxuICAgIHRoaXMuYnVpbGRIVUQoKTtcblxuICAgIC8vIFJlZ2lzdGVyIEtleWJvYXJkIENvbnRyb2xzXG4gICAgY29uc3Qga2IgPSB0aGlzLmlucHV0LmtleWJvYXJkITtcbiAgICB0aGlzLmtleXMgPSB7XG4gICAgICBBOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkEpLFxuICAgICAgRDoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5EKSxcbiAgICAgIFc6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuVyksXG4gICAgICBTOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlMpLFxuICAgICAgSjoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5KKSxcbiAgICAgIEs6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuSyksXG4gICAgICBMOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkwpLFxuICAgICAgVToga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5VKSxcbiAgICAgIEk6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuSSksXG4gICAgICBPOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLk8pLFxuICAgICAgU1BBQ0U6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuU1BBQ0UpLFxuXG4gICAgICBMRUZUOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkxFRlQpLFxuICAgICAgUklHSFQ6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuUklHSFQpLFxuICAgICAgVVA6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuVVApLFxuICAgICAgRE9XTjoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5ET1dOKSxcbiAgICAgIE06IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuTSksXG4gICAgICBDT01NQToga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5DT01NQSksXG4gICAgICBQRVJJT0Q6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuUEVSSU9EKSxcbiAgICAgIE46IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuTiksXG4gICAgICBTTEFTSDoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5GT1JXQVJEX1NMQVNIKSxcbiAgICAgIEVOVEVSOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkVOVEVSKSxcbiAgICB9O1xuXG4gICAgLy8gVG91Y2ggZ2FtZXBhZCBmb3IgbW9iaWxlIHBsYXlcbiAgICBzZXRUb3VjaEdhbWVwYWQoe1xuICAgICAgZHBhZDogJ3dhc2QnLFxuICAgICAgYTogeyBsYWJlbDogJ1B1bmNoJywga2V5OiAnSicgfSxcbiAgICAgIGI6IHsgbGFiZWw6ICdLaWNrJywga2V5OiAnSycgfSxcbiAgICAgIHg6IHsgbGFiZWw6ICdCbG9jaycsIGtleTogJ0wnIH0sXG4gICAgICB5OiB7IGxhYmVsOiAnU3BlYycsIGtleTogJ1UnIH0sXG4gICAgfSk7XG5cbiAgICAvLyBMb2FkIGxpZmV0aW1lIHJlY29yZHMgZm9yIHVwZGF0aW5nIG9uIG1hdGNoIGVuZFxuICAgIGxvYWRSZWNvcmRzKCkudGhlbigocmVjKSA9PiB7XG4gICAgICB0aGlzLmZpbmlzaGVyQ291bnQgPSByZWMuZmluaXNoZXJzTGFuZGVkO1xuICAgICAgdGhpcy5iZXN0Q29tYm8gPSByZWMuYmVzdENvbWJvO1xuICAgIH0pO1xuXG4gICAgLy8gUmVzcG9uc2l2ZSByZXNpemUgaGFuZGxpbmdcbiAgICB0aGlzLmFwcGx5TGF5b3V0KCk7XG4gICAgdGhpcy5yZXNpemVIYW5kbGVyID0gKCkgPT4gdGhpcy5hcHBseUxheW91dCgpO1xuICAgIHRoaXMuc2NhbGUub24oJ3Jlc2l6ZScsIHRoaXMucmVzaXplSGFuZGxlcik7XG4gICAgdGhpcy5ldmVudHMub25jZSgnc2h1dGRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5yZXNpemVIYW5kbGVyKSB7XG4gICAgICAgIHRoaXMuc2NhbGUub2ZmKCdyZXNpemUnLCB0aGlzLnJlc2l6ZUhhbmRsZXIpO1xuICAgICAgfVxuICAgICAgc2V0VG91Y2hHYW1lcGFkKG51bGwpO1xuICAgIH0pO1xuXG4gICAgLy8gS2ljayBvZmYgUm91bmQgMSBhbm5vdW5jZW1lbnRcbiAgICB0aGlzLnN0YXJ0Um91bmRJbnRybygpO1xuICAgIHRoaXMuc3luY0RlYnVnSGFuZGxlKCk7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkSFVEKCk6IHZvaWQge1xuICAgIGNvbnN0IHcgPSB0aGlzLnNjYWxlLndpZHRoO1xuICAgIGNvbnN0IG1hcmdpbiA9IE1hdGgubWF4KDE0LCBNYXRoLnJvdW5kKHcgKiAwLjAxOCkpO1xuICAgIHRoaXMuaHBCYXJXID0gTWF0aC5tYXgoMTUwLCBNYXRoLm1pbig0MDAsIE1hdGguZmxvb3IoKHcgLSBtYXJnaW4gKiAyIC0gODYgLSAzNikgKiAwLjUpKSk7XG4gICAgdGhpcy5tZXRlckJhclcgPSBNYXRoLm1heCgxMzAsIE1hdGgubWluKDI5MCwgTWF0aC5mbG9vcih3ICogMC4yNSkpKTtcblxuICAgIGNvbnN0IHAxRGVmID0gdGhpcy5wMS5kZWY7XG4gICAgY29uc3QgcDJEZWYgPSB0aGlzLnAyLmRlZjtcblxuICAgIC8vIFRvcC1sZWZ0ICYgVG9wLXJpZ2h0IEhlYWx0aCBQbGF0ZXNcbiAgICBjb25zdCBwbGF0ZUJnMSA9IHRoaXMuYWRkLnJlY3RhbmdsZSgwLCAwLCB0aGlzLmhwQmFyVyArIDEyLCAzNCwgMHgxYTA5MDIsIDAuOSkuc2V0U3Ryb2tlU3R5bGUoMywgMHhmNGEyNjEpLnNldE9yaWdpbigwLCAwKTtcbiAgICBjb25zdCBwbGF0ZUJnMiA9IHRoaXMuYWRkLnJlY3RhbmdsZSgwLCAwLCB0aGlzLmhwQmFyVyArIDEyLCAzNCwgMHgxYTA5MDIsIDAuOSkuc2V0U3Ryb2tlU3R5bGUoMywgMHhmNGEyNjEpLnNldE9yaWdpbigwLCAwKTtcblxuICAgIHRoaXMucDFIcExhZyA9IHRoaXMuYWRkLnJlY3RhbmdsZSgwLCAwLCB0aGlzLmhwQmFyVywgMjIsIDB4ZmZmZmZmLCAwLjg1KS5zZXRPcmlnaW4oMSwgMCk7XG4gICAgdGhpcy5wMUhwRmlsbCA9IHRoaXMuYWRkLnJlY3RhbmdsZSgwLCAwLCB0aGlzLmhwQmFyVywgMjIsIDB4ZmZiZTBiKS5zZXRPcmlnaW4oMSwgMCk7XG5cbiAgICB0aGlzLnAySHBMYWcgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMCwgdGhpcy5ocEJhclcsIDIyLCAweGZmZmZmZiwgMC44NSkuc2V0T3JpZ2luKDAsIDApO1xuICAgIHRoaXMucDJIcEZpbGwgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMCwgdGhpcy5ocEJhclcsIDIyLCAweGZmYmUwYikuc2V0T3JpZ2luKDAsIDApO1xuXG4gICAgY29uc3QgcDFOYW1lID0gdGhpcy5hZGQudGV4dCgwLCAwLCBwMURlZi5uYW1lLnRvVXBwZXJDYXNlKCksIHtcbiAgICAgIGZvbnRGYW1pbHk6ICdCYW5nZXJzLCBJbXBhY3QsIHNhbnMtc2VyaWYnLFxuICAgICAgZm9udFNpemU6ICcyNHB4JyxcbiAgICAgIGNvbG9yOiAnI2ZmZjhlNycsXG4gICAgICBzdHJva2U6ICcjMWEwOTAyJyxcbiAgICAgIHN0cm9rZVRoaWNrbmVzczogNSxcbiAgICB9KTtcbiAgICBjb25zdCBwMk5hbWUgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgYCR7cDJEZWYubmFtZS50b1VwcGVyQ2FzZSgpfSR7dGhpcy5tb2RlID09PSAnMXBfYWknID8gJyAoQ1BVKScgOiAnJ31gLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdCYW5nZXJzLCBJbXBhY3QsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzI0cHgnLFxuICAgICAgICBjb2xvcjogJyNmZmY4ZTcnLFxuICAgICAgICBzdHJva2U6ICcjMWEwOTAyJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA1LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMSwgMCk7XG5cbiAgICAvLyBSb3VuZCBXaW4gRG90cyAoQmVzdCBvZiAzIC0+IDIgZG90cyBwZXIgc2lkZSlcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDI7IGkrKykge1xuICAgICAgdGhpcy5wMVJvdW5kRG90cy5wdXNoKHRoaXMuYWRkLmNpcmNsZSgwLCAwLCA5LCAweDNiMjAxMCkuc2V0U3Ryb2tlU3R5bGUoMiwgMHhmZmJlMGIpKTtcbiAgICAgIHRoaXMucDJSb3VuZERvdHMucHVzaCh0aGlzLmFkZC5jaXJjbGUoMCwgMCwgOSwgMHgzYjIwMTApLnNldFN0cm9rZVN0eWxlKDIsIDB4ZmZiZTBiKSk7XG4gICAgfVxuXG4gICAgLy8gQ2VudGVyIFJvdW5kIFRpbWVyXG4gICAgY29uc3QgdGltZXJCb3ggPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMCwgODIsIDYyLCAweDI2MTEwNywgMC45NSkuc2V0U3Ryb2tlU3R5bGUoMywgMHhmZmJlMGIpO1xuICAgIHRoaXMudGltZXJUZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICc5OScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0JhbmdlcnMsIEltcGFjdCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnNDJweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmYmUwYicsXG4gICAgICAgIHN0cm9rZTogJyMxYTA5MDInLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDUsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgLy8gU3BlY2lhbCBNZXRlcnMgKEJvdHRvbS1sZWZ0ICYgQm90dG9tLXJpZ2h0LCBsZWF2aW5nIGNvcm5lcnMgY2xlYXIgZm9yIG1vYmlsZSB0b3VjaCBjb250cm9scyBvciBzYWZlbHkgY29tcGFjdClcbiAgICBjb25zdCBtZXRlckJnMSA9IHRoaXMuYWRkLnJlY3RhbmdsZSgwLCAwLCB0aGlzLm1ldGVyQmFyVyArIDgsIDIwLCAweDFhMDkwMiwgMC44OCkuc2V0U3Ryb2tlU3R5bGUoMiwgMHg5YmY2ZmYpLnNldE9yaWdpbigwLCAwLjUpO1xuICAgIHRoaXMucDFNZXRlckZpbGwgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMCwgdGhpcy5tZXRlckJhclcsIDEyLCAweDAwYmJmOSkuc2V0T3JpZ2luKDAsIDAuNSk7XG5cbiAgICBjb25zdCBtZXRlckJnMiA9IHRoaXMuYWRkLnJlY3RhbmdsZSgwLCAwLCB0aGlzLm1ldGVyQmFyVyArIDgsIDIwLCAweDFhMDkwMiwgMC44OCkuc2V0U3Ryb2tlU3R5bGUoMiwgMHg5YmY2ZmYpLnNldE9yaWdpbigwLCAwLjUpO1xuICAgIHRoaXMucDJNZXRlckZpbGwgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMCwgdGhpcy5tZXRlckJhclcsIDEyLCAweDAwYmJmOSkuc2V0T3JpZ2luKDEsIDAuNSk7XG5cbiAgICAvLyBDbGlja2FibGUgLyBsYWJlbGVkIFAxIFNwZWNpYWwgcXVpY2stY2hpcHMgKGFsc28gc2hvd3MgVSAvIEkgLyBPIGJpbmRpbmdzISlcbiAgICBjb25zdCBrZXlzID0gWydVJywgJ0knLCAnTyddO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgICBjb25zdCBzcGVjID0gcDFEZWYuc3BlY2lhbHNbaV07XG4gICAgICBjb25zdCBjaGlwID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoMCwgMCwgYFske2tleXNbaV19XSAke3NwZWMubmFtZX0gKCR7c3BlYy5jb3N0fSlgLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzEycHgnLFxuICAgICAgICAgIGNvbG9yOiAnI2ZmZThjMicsXG4gICAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnIzJjMTQwOCcsXG4gICAgICAgICAgcGFkZGluZzogeyB4OiA4LCB5OiA0IH0sXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICAgIGNoaXAub24oJ3BvaW50ZXJkb3duJywgKCkgPT4ge1xuICAgICAgICBpZiAodGhpcy5waGFzZSA9PT0gJ2ZpZ2h0JyAmJiAhdGhpcy5pc1BhdXNlZCkge1xuICAgICAgICAgIHRoaXMudHJpZ2dlclNwZWNpYWxGcm9tVWkoaSBhcyAwIHwgMSB8IDIpO1xuICAgICAgICB9IGVsc2UgaWYgKHRoaXMucGhhc2UgPT09ICdmaW5pc2hlcl93aW5kb3cnICYmIHRoaXMud2lubmVyU2xvdCA9PT0gJ3AxJykge1xuICAgICAgICAgIHRoaXMudHJpZ2dlckZpbmlzaGVyKCk7XG4gICAgICAgIH1cbiAgICAgIH0pO1xuICAgICAgdGhpcy5wMVNwZWNpYWxCdG5zLnB1c2goY2hpcCk7XG4gICAgfVxuXG4gICAgLy8gVG9wLXJpZ2h0IE1lbnUgJiBDb250cm9scyBjb21wYWN0IGJ1dHRvbnNcbiAgICBjb25zdCBjb250cm9sc0J0biA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnQ09OVFJPTFMnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTNweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZThjMicsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJyMzYTFhMGEnLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDEwLCB5OiA1IH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUsIDApXG4gICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgIGNvbnRyb2xzQnRuLm9uKCdwb2ludGVyZG93bicsICgpID0+IHRoaXMudG9nZ2xlQ29udHJvbHNPdmVybGF5KCkpO1xuXG4gICAgY29uc3QgbWVudUJ0biA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnTUVOVScsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1ZhcmVsYVJvdW5kLCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxM3B4JyxcbiAgICAgICAgY29sb3I6ICcjZmZlOGMyJyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnIzVjMjYwZScsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogMTAsIHk6IDUgfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMClcbiAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgbWVudUJ0bi5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICBBdWRpb0N0cmwucGxheSh0aGlzLCAnc2Z4X3VpX3NlbGVjdCcsIDAuNSk7XG4gICAgICB0aGlzLnNjZW5lLnN0YXJ0KCdUaXRsZVNjZW5lJyk7XG4gICAgfSk7XG5cbiAgICAvLyBDb21ibyBjb3VudGVyc1xuICAgIHRoaXMucDFDb21ib1RleHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJycsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0JhbmdlcnMsIEltcGFjdCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMzZweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmYmUwYicsXG4gICAgICAgIHN0cm9rZTogJyMyYjA5MDAnLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDcsXG4gICAgICB9KVxuICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgdGhpcy5wMkNvbWJvVGV4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnJywge1xuICAgICAgICBmb250RmFtaWx5OiAnQmFuZ2VycywgSW1wYWN0LCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICczNnB4JyxcbiAgICAgICAgY29sb3I6ICcjNGVhOGRlJyxcbiAgICAgICAgc3Ryb2tlOiAnIzAwMTgzMycsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDEsIDApXG4gICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAvLyBDZW50ZXIgUm91bmQgLyBBY3Rpb24gQmFubmVyXG4gICAgdGhpcy5yb3VuZEJhbm5lciA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnJywge1xuICAgICAgICBmb250RmFtaWx5OiAnQmFuZ2VycywgSW1wYWN0LCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICc3NnB4JyxcbiAgICAgICAgY29sb3I6ICcjZmZiZTBiJyxcbiAgICAgICAgc3Ryb2tlOiAnIzJiMDkwMCcsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogMTIsXG4gICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIHRoaXMuc3ViQmFubmVyID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsICcnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMjBweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZjhlNycsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJyMyYjEyMDUnLFxuICAgICAgICBwYWRkaW5nOiB7IHg6IDE2LCB5OiA2IH0sXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICAvLyBGaW5pc2hlciBQcm9tcHQgQ29udGFpbmVyXG4gICAgdGhpcy5maW5pc2hlclByb21wdENvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcigwLCAwKS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICBjb25zdCBmaW5CdG5CZyA9IHRoaXMuYWRkXG4gICAgICAucmVjdGFuZ2xlKDAsIDAsIDM5MCwgNjgsIDB4ZTYzOTQ2LCAwLjk2KVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDQsIDB4ZmZiZTBiKVxuICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICBjb25zdCBmaW5CdG5UeHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMCwgJ0ZJTklTSCBUSEUgRElTSCEgKFBSRVNTIFNQRUNJQUwgLyBDTElDSyknLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdCYW5nZXJzLCBJbXBhY3QsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzI0cHgnLFxuICAgICAgICBjb2xvcjogJyNmZmY4ZTcnLFxuICAgICAgICBzdHJva2U6ICcjMmIwOTAwJyxcbiAgICAgICAgc3Ryb2tlVGhpY2tuZXNzOiA1LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICBmaW5CdG5CZy5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5waGFzZSA9PT0gJ2ZpbmlzaGVyX3dpbmRvdycpIHtcbiAgICAgICAgdGhpcy50cmlnZ2VyRmluaXNoZXIoKTtcbiAgICAgIH1cbiAgICB9KTtcbiAgICB0aGlzLmZpbmlzaGVyUHJvbXB0Q29udGFpbmVyLmFkZChbZmluQnRuQmcsIGZpbkJ0blR4dF0pO1xuXG4gICAgLy8gU3RvcmUgbGF5b3V0IHJlZmVyZW5jZXMgYnkgdGFnIG5hbWVzIG9uIGh1ZExheWVyXG4gICAgcGxhdGVCZzEuc2V0TmFtZSgncGxhdGVCZzEnKTtcbiAgICBwbGF0ZUJnMi5zZXROYW1lKCdwbGF0ZUJnMicpO1xuICAgIHAxTmFtZS5zZXROYW1lKCdwMU5hbWUnKTtcbiAgICBwMk5hbWUuc2V0TmFtZSgncDJOYW1lJyk7XG4gICAgdGltZXJCb3guc2V0TmFtZSgndGltZXJCb3gnKTtcbiAgICBtZXRlckJnMS5zZXROYW1lKCdtZXRlckJnMScpO1xuICAgIG1ldGVyQmcyLnNldE5hbWUoJ21ldGVyQmcyJyk7XG4gICAgY29udHJvbHNCdG4uc2V0TmFtZSgnY29udHJvbHNCdG4nKTtcbiAgICBtZW51QnRuLnNldE5hbWUoJ21lbnVCdG4nKTtcblxuICAgIHRoaXMuaHVkTGF5ZXIuYWRkKFtcbiAgICAgIHBsYXRlQmcxLFxuICAgICAgcGxhdGVCZzIsXG4gICAgICB0aGlzLnAxSHBMYWcsXG4gICAgICB0aGlzLnAxSHBGaWxsLFxuICAgICAgdGhpcy5wMkhwTGFnLFxuICAgICAgdGhpcy5wMkhwRmlsbCxcbiAgICAgIHAxTmFtZSxcbiAgICAgIHAyTmFtZSxcbiAgICAgIC4uLnRoaXMucDFSb3VuZERvdHMsXG4gICAgICAuLi50aGlzLnAyUm91bmREb3RzLFxuICAgICAgdGltZXJCb3gsXG4gICAgICB0aGlzLnRpbWVyVGV4dCxcbiAgICAgIG1ldGVyQmcxLFxuICAgICAgdGhpcy5wMU1ldGVyRmlsbCxcbiAgICAgIG1ldGVyQmcyLFxuICAgICAgdGhpcy5wMk1ldGVyRmlsbCxcbiAgICAgIC4uLnRoaXMucDFTcGVjaWFsQnRucyxcbiAgICAgIGNvbnRyb2xzQnRuLFxuICAgICAgbWVudUJ0bixcbiAgICAgIHRoaXMucDFDb21ib1RleHQsXG4gICAgICB0aGlzLnAyQ29tYm9UZXh0LFxuICAgICAgdGhpcy5yb3VuZEJhbm5lcixcbiAgICAgIHRoaXMuc3ViQmFubmVyLFxuICAgICAgdGhpcy5maW5pc2hlclByb21wdENvbnRhaW5lcixcbiAgICBdKTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlMYXlvdXQoKTogdm9pZCB7XG4gICAgY29uc3QgdyA9IHRoaXMuc2NhbGUud2lkdGg7XG4gICAgY29uc3QgaCA9IHRoaXMuc2NhbGUuaGVpZ2h0O1xuXG4gICAgLy8gRnJhbWUgdGhlIDEyODB4NzIwIGFyZW5hIGluc2lkZSBjYW1lcmFzLm1haW4gc28gYm90aCB3YWxscyBhbHdheXMgc3RheSB2aXNpYmxlIG9uIGFueSBhc3BlY3QgcmF0aW9cbiAgICBpZiAodGhpcy5jYW1lcmFzLm1haW4pIHtcbiAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldFNpemUodywgaCk7XG4gICAgICBjb25zdCB6b29tID0gTWF0aC5taW4odyAvIFdPUkxEX1csIGggLyBXT1JMRF9IKTtcbiAgICAgIGNvbnN0IGZpdFpvb20gPSBNYXRoLm1heCh6b29tLCBNYXRoLm1pbih3IC8gV09STERfVywgKGggLyBXT1JMRF9IKSAqIDEuMTUpKTtcbiAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldFpvb20oZml0Wm9vbSk7XG4gICAgICB0aGlzLmNhbWVyYXMubWFpbi5jZW50ZXJPbihXT1JMRF9XICogMC41LCBXT1JMRF9IICogMC41KTtcbiAgICB9XG4gICAgaWYgKHRoaXMuaHVkQ2FtKSB7XG4gICAgICB0aGlzLmh1ZENhbS5zZXRTaXplKHcsIGgpO1xuICAgIH1cblxuICAgIGNvbnN0IG1hcmdpbiA9IE1hdGgubWF4KDE0LCBNYXRoLnJvdW5kKHcgKiAwLjAxOCkpO1xuICAgIGNvbnN0IHRpbWVyVyA9IDg2O1xuICAgIHRoaXMuaHBCYXJXID0gTWF0aC5tYXgoMTUwLCBNYXRoLm1pbig0MDAsIE1hdGguZmxvb3IoKHcgLSBtYXJnaW4gKiAyIC0gdGltZXJXIC0gMzYpICogMC41KSkpO1xuICAgIHRoaXMubWV0ZXJCYXJXID0gTWF0aC5tYXgoMTMwLCBNYXRoLm1pbigyOTAsIE1hdGguZmxvb3IodyAqIDAuMjUpKSk7XG5cbiAgICBjb25zdCB0b3BZID0gMTg7XG4gICAgY29uc3QgYmFyWSA9IHRvcFkgKyA2O1xuICAgIGNvbnN0IGN4ID0gdyAqIDAuNTtcblxuICAgIGNvbnN0IHBsYXRlQmcxID0gdGhpcy5odWRMYXllci5nZXRCeU5hbWUoJ3BsYXRlQmcxJykgYXMgUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgICBjb25zdCBwbGF0ZUJnMiA9IHRoaXMuaHVkTGF5ZXIuZ2V0QnlOYW1lKCdwbGF0ZUJnMicpIGFzIFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gICAgY29uc3QgcDFOYW1lID0gdGhpcy5odWRMYXllci5nZXRCeU5hbWUoJ3AxTmFtZScpIGFzIFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICAgIGNvbnN0IHAyTmFtZSA9IHRoaXMuaHVkTGF5ZXIuZ2V0QnlOYW1lKCdwMk5hbWUnKSBhcyBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgICBjb25zdCB0aW1lckJveCA9IHRoaXMuaHVkTGF5ZXIuZ2V0QnlOYW1lKCd0aW1lckJveCcpIGFzIFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gICAgY29uc3QgbWV0ZXJCZzEgPSB0aGlzLmh1ZExheWVyLmdldEJ5TmFtZSgnbWV0ZXJCZzEnKSBhcyBQaGFzZXIuR2FtZU9iamVjdHMuUmVjdGFuZ2xlO1xuICAgIGNvbnN0IG1ldGVyQmcyID0gdGhpcy5odWRMYXllci5nZXRCeU5hbWUoJ21ldGVyQmcyJykgYXMgUGhhc2VyLkdhbWVPYmplY3RzLlJlY3RhbmdsZTtcbiAgICBjb25zdCBjb250cm9sc0J0biA9IHRoaXMuaHVkTGF5ZXIuZ2V0QnlOYW1lKCdjb250cm9sc0J0bicpIGFzIFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICAgIGNvbnN0IG1lbnVCdG4gPSB0aGlzLmh1ZExheWVyLmdldEJ5TmFtZSgnbWVudUJ0bicpIGFzIFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuXG4gICAgcGxhdGVCZzEuc2V0UG9zaXRpb24obWFyZ2luLCB0b3BZKTtcbiAgICBwbGF0ZUJnMi5zZXRQb3NpdGlvbih3IC0gbWFyZ2luIC0gKHRoaXMuaHBCYXJXICsgMTIpLCB0b3BZKTtcblxuICAgIC8vIFAxIGJhciBkcmFpbnMgdG93YXJkIGNlbnRlci1yaWdodFxuICAgIGNvbnN0IHAxUmlnaHRFZGdlID0gbWFyZ2luICsgNiArIHRoaXMuaHBCYXJXO1xuICAgIHRoaXMucDFIcExhZy5zZXRQb3NpdGlvbihwMVJpZ2h0RWRnZSwgYmFyWSk7XG4gICAgdGhpcy5wMUhwRmlsbC5zZXRQb3NpdGlvbihwMVJpZ2h0RWRnZSwgYmFyWSk7XG5cbiAgICAvLyBQMiBiYXIgZHJhaW5zIHRvd2FyZCBjZW50ZXItbGVmdFxuICAgIGNvbnN0IHAyTGVmdEVkZ2UgPSB3IC0gbWFyZ2luIC0gNiAtIHRoaXMuaHBCYXJXO1xuICAgIHRoaXMucDJIcExhZy5zZXRQb3NpdGlvbihwMkxlZnRFZGdlLCBiYXJZKTtcbiAgICB0aGlzLnAySHBGaWxsLnNldFBvc2l0aW9uKHAyTGVmdEVkZ2UsIGJhclkpO1xuXG4gICAgcDFOYW1lLnNldFBvc2l0aW9uKG1hcmdpbiArIDIsIHRvcFkgKyAzOCk7XG4gICAgcDJOYW1lLnNldFBvc2l0aW9uKHcgLSBtYXJnaW4gLSAyLCB0b3BZICsgMzgpO1xuXG4gICAgLy8gUm91bmQgZG90cyByaWdodCB1bmRlciBuYW1lc1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMjsgaSsrKSB7XG4gICAgICB0aGlzLnAxUm91bmREb3RzW2ldLnNldFBvc2l0aW9uKG1hcmdpbiArIDEyICsgaSAqIDI0LCB0b3BZICsgNzYpO1xuICAgICAgdGhpcy5wMlJvdW5kRG90c1tpXS5zZXRQb3NpdGlvbih3IC0gbWFyZ2luIC0gMTIgLSBpICogMjQsIHRvcFkgKyA3Nik7XG4gICAgfVxuXG4gICAgdGltZXJCb3guc2V0UG9zaXRpb24oY3gsIHRvcFkgKyAyNik7XG4gICAgdGhpcy50aW1lclRleHQuc2V0UG9zaXRpb24oY3gsIHRvcFkgKyAyOCk7XG5cbiAgICBjb250cm9sc0J0bi5zZXRQb3NpdGlvbihjeCAtIDQyLCB0b3BZICsgNjYpO1xuICAgIG1lbnVCdG4uc2V0UG9zaXRpb24oY3ggKyA0MiwgdG9wWSArIDY2KTtcblxuICAgIGNvbnN0IG1ldGVyWSA9IGggLSAyNjtcbiAgICBtZXRlckJnMS5zZXRQb3NpdGlvbihtYXJnaW4sIG1ldGVyWSk7XG4gICAgdGhpcy5wMU1ldGVyRmlsbC5zZXRQb3NpdGlvbihtYXJnaW4gKyA0LCBtZXRlclkpO1xuXG4gICAgbWV0ZXJCZzIuc2V0UG9zaXRpb24odyAtIG1hcmdpbiAtICh0aGlzLm1ldGVyQmFyVyArIDgpLCBtZXRlclkpO1xuICAgIHRoaXMucDJNZXRlckZpbGwuc2V0UG9zaXRpb24odyAtIG1hcmdpbiAtIDQsIG1ldGVyWSk7XG5cbiAgICAvLyBTcGVjaWFsIGNoaXBzIHJvdyBhYm92ZSBQMSBtZXRlciAoaGlkZSBvciBjb21wYWN0IG9uIHN1cGVyIHNtYWxsIHNjcmVlbnMpXG4gICAgbGV0IGNoaXBYID0gbWFyZ2luO1xuICAgIGNvbnN0IGNoaXBZID0gaCAtIDU4O1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgdGhpcy5wMVNwZWNpYWxCdG5zLmxlbmd0aDsgaSsrKSB7XG4gICAgICBjb25zdCBjaGlwID0gdGhpcy5wMVNwZWNpYWxCdG5zW2ldO1xuICAgICAgY2hpcC5zZXRQb3NpdGlvbihjaGlwWCwgY2hpcFkpO1xuICAgICAgY2hpcFggKz0gY2hpcC53aWR0aCArIDY7XG4gICAgfVxuXG4gICAgdGhpcy5wMUNvbWJvVGV4dC5zZXRQb3NpdGlvbihtYXJnaW4gKyAxMiwgMTMwKTtcbiAgICB0aGlzLnAyQ29tYm9UZXh0LnNldFBvc2l0aW9uKHcgLSBtYXJnaW4gLSAxMiwgMTMwKTtcblxuICAgIHRoaXMucm91bmRCYW5uZXIuc2V0UG9zaXRpb24oY3gsIGggKiAwLjM2KTtcbiAgICB0aGlzLnN1YkJhbm5lci5zZXRQb3NpdGlvbihjeCwgaCAqIDAuNDgpO1xuICAgIHRoaXMuZmluaXNoZXJQcm9tcHRDb250YWluZXIuc2V0UG9zaXRpb24oY3gsIGggKiAwLjI4KTtcbiAgfVxuXG4gIHByaXZhdGUgc3RhcnRSb3VuZEludHJvKCk6IHZvaWQge1xuICAgIHRoaXMucGhhc2UgPSAnaW50cm8nO1xuICAgIHRoaXMucGhhc2VUaW1lciA9IDEuNjU7XG4gICAgdGhpcy5yb3VuZFRpbWVyID0gOTk7XG4gICAgdGhpcy5wcm9qZWN0aWxlcy5mb3JFYWNoKChwKSA9PiBwLnNwcml0ZS5kZXN0cm95KCkpO1xuICAgIHRoaXMucHJvamVjdGlsZXMgPSBbXTtcblxuICAgIHRoaXMucDEucmVzZXRGb3JSb3VuZCgzODApO1xuICAgIHRoaXMucDIucmVzZXRGb3JSb3VuZCg5MDApO1xuICAgIHRoaXMucDFMYWdSYXRpbyA9IDE7XG4gICAgdGhpcy5wMkxhZ1JhdGlvID0gMTtcblxuICAgIGNvbnN0IHJvdW5kVGl0bGUgPVxuICAgICAgdGhpcy5yb3VuZCA9PT0gMSA/ICdST1VORCAxJyA6IHRoaXMucm91bmQgPT09IDIgPyAnUk9VTkQgMicgOiAnRklOQUwgUk9VTkQhJztcbiAgICB0aGlzLnJvdW5kQmFubmVyLnNldFRleHQocm91bmRUaXRsZSkuc2V0VmlzaWJsZSh0cnVlKS5zZXRTY2FsZSgwLjYpO1xuICAgIHRoaXMuc3ViQmFubmVyLnNldFRleHQoJ0dFVCBSRUFEWSBUTyBCT0lMIScpLnNldFZpc2libGUodHJ1ZSk7XG5cbiAgICB0aGlzLnR3ZWVucy5hZGQoe1xuICAgICAgdGFyZ2V0czogdGhpcy5yb3VuZEJhbm5lcixcbiAgICAgIHNjYWxlWDogMSxcbiAgICAgIHNjYWxlWTogMSxcbiAgICAgIGR1cmF0aW9uOiAyNjAsXG4gICAgICBlYXNlOiAnQmFjay5lYXNlT3V0JyxcbiAgICB9KTtcblxuICAgIEF1ZGlvQ3RybC5wbGF5KHRoaXMsICdzZnhfcm91bmRfc3RhcnQnLCAwLjY1KTtcbiAgICBjb25zdCB2b0tleSA9IHRoaXMucm91bmQgPT09IDEgPyAndm9fcm91bmQxJyA6IHRoaXMucm91bmQgPT09IDIgPyAndm9fcm91bmQyJyA6ICd2b19maW5hbCc7XG4gICAgQXVkaW9DdHJsLnBsYXkodGhpcywgdm9LZXksIDAuODUpO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShfdGltZTogbnVtYmVyLCBkZWx0YU1zOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKGRlbHRhTXMgLyAxMDAwLCAwLjA1KTtcbiAgICBpZiAoIXRoaXMuaXNQYXVzZWQpIHtcbiAgICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oZHQpO1xuICAgIH1cbiAgICB0aGlzLnVwZGF0ZUhVRCgpO1xuICAgIHRoaXMuc3luY0RlYnVnSGFuZGxlKCk7XG4gIH1cblxuICBwcml2YXRlIHN0ZXBTaW11bGF0aW9uKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5oaXRzdG9wVGltZXIgPiAwKSB7XG4gICAgICB0aGlzLmhpdHN0b3BUaW1lciAtPSBkdDtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgYWN0aXZlIHByb2plY3RpbGVzXG4gICAgdGhpcy51cGRhdGVQcm9qZWN0aWxlcyhkdCk7XG5cbiAgICBpZiAodGhpcy5waGFzZSA9PT0gJ2ludHJvJykge1xuICAgICAgdGhpcy5waGFzZVRpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMucGhhc2VUaW1lciA8PSAwLjQ1ICYmIHRoaXMucm91bmRCYW5uZXIudGV4dCAhPT0gJ0JPSUwhJykge1xuICAgICAgICB0aGlzLnJvdW5kQmFubmVyLnNldFRleHQoJ0JPSUwhJykuc2V0U2NhbGUoMS4yNSk7XG4gICAgICAgIHRoaXMuc3ViQmFubmVyLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMucGhhc2VUaW1lciA8PSAwKSB7XG4gICAgICAgIHRoaXMucGhhc2UgPSAnZmlnaHQnO1xuICAgICAgICB0aGlzLnJvdW5kQmFubmVyLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICB0aGlzLnN1YkJhbm5lci5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICAgIH1cbiAgICAgIHRoaXMucDEudXBkYXRlKGR0LCB0aGlzLmVtcHR5SW5wdXQoKSwgdGhpcy5wMiwgZmFsc2UsICgpID0+IHt9LCAoKSA9PiB7fSwgKCkgPT4ge30pO1xuICAgICAgdGhpcy5wMi51cGRhdGUoZHQsIHRoaXMuZW1wdHlJbnB1dCgpLCB0aGlzLnAxLCBmYWxzZSwgKCkgPT4ge30sICgpID0+IHt9LCAoKSA9PiB7fSk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHRoaXMucGhhc2UgPT09ICdmaWdodCcpIHtcbiAgICAgIHRoaXMucm91bmRUaW1lciA9IE1hdGgubWF4KDAsIHRoaXMucm91bmRUaW1lciAtIGR0KTtcblxuICAgICAgY29uc3QgcDFJbnB1dCA9IHRoaXMucmVhZFAxSW5wdXQoKTtcbiAgICAgIGNvbnN0IHAySW5wdXQgPSB0aGlzLm1vZGUgPT09ICcycF9sb2NhbCcgPyB0aGlzLnJlYWRQMklucHV0KCkgOiB0aGlzLmNvbXB1dGVBaUlucHV0KGR0KTtcblxuICAgICAgdGhpcy5wMS51cGRhdGUoXG4gICAgICAgIGR0LFxuICAgICAgICBwMUlucHV0LFxuICAgICAgICB0aGlzLnAyLFxuICAgICAgICB0cnVlLFxuICAgICAgICAoZXYpID0+IHRoaXMucmVzb2x2ZUhpdGJveChldiksXG4gICAgICAgIChzcGVjKSA9PiB0aGlzLmV4ZWN1dGVTcGVjaWFsVmZ4KHRoaXMucDEsIHRoaXMucDIsIHNwZWMpLFxuICAgICAgICAoKSA9PiBBdWRpb0N0cmwucGxheSh0aGlzLCAnc2Z4X2p1bXAnLCAwLjQ1KSxcbiAgICAgICk7XG5cbiAgICAgIHRoaXMucDIudXBkYXRlKFxuICAgICAgICBkdCxcbiAgICAgICAgcDJJbnB1dCxcbiAgICAgICAgdGhpcy5wMSxcbiAgICAgICAgdHJ1ZSxcbiAgICAgICAgKGV2KSA9PiB0aGlzLnJlc29sdmVIaXRib3goZXYpLFxuICAgICAgICAoc3BlYykgPT4gdGhpcy5leGVjdXRlU3BlY2lhbFZmeCh0aGlzLnAyLCB0aGlzLnAxLCBzcGVjKSxcbiAgICAgICAgKCkgPT4gQXVkaW9DdHJsLnBsYXkodGhpcywgJ3NmeF9qdW1wJywgMC40NSksXG4gICAgICApO1xuXG4gICAgICAvLyBQdXNoIGZpZ2h0ZXJzIGFwYXJ0IGdlbnRseSBzbyB0aGV5IGRvbid0IG92ZXJsYXAgb24gdGhlIHNhbWUgWFxuICAgICAgdGhpcy5yZXNvbHZlQm9keVB1c2goKTtcblxuICAgICAgLy8gQ2hlY2sgS08gb3IgVGltZW91dFxuICAgICAgaWYgKHRoaXMucDEuaHAgPD0gMCB8fCB0aGlzLnAyLmhwIDw9IDAgfHwgdGhpcy5yb3VuZFRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5oYW5kbGVSb3VuZEZpbmlzaCgpO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnBoYXNlID09PSAnZmluaXNoZXJfd2luZG93Jykge1xuICAgICAgdGhpcy5waGFzZVRpbWVyIC09IGR0O1xuICAgICAgdGhpcy5wMS51cGRhdGUoZHQsIHRoaXMuZW1wdHlJbnB1dCgpLCB0aGlzLnAyLCBmYWxzZSwgKCkgPT4ge30sICgpID0+IHt9LCAoKSA9PiB7fSk7XG4gICAgICB0aGlzLnAyLnVwZGF0ZShkdCwgdGhpcy5lbXB0eUlucHV0KCksIHRoaXMucDEsIGZhbHNlLCAoKSA9PiB7fSwgKCkgPT4ge30sICgpID0+IHt9KTtcblxuICAgICAgY29uc3Qgd2lubmVyID0gdGhpcy53aW5uZXJTbG90ID09PSAncDEnID8gdGhpcy5wMSA6IHRoaXMucDI7XG4gICAgICBpZiAodGhpcy53aW5uZXJTbG90ID09PSAncDEnKSB7XG4gICAgICAgIGNvbnN0IGlucCA9IHRoaXMucmVhZFAxSW5wdXQoKTtcbiAgICAgICAgaWYgKFxuICAgICAgICAgIGlucC5zcGVjaWFsMUp1c3RQcmVzc2VkIHx8XG4gICAgICAgICAgaW5wLnNwZWNpYWwySnVzdFByZXNzZWQgfHxcbiAgICAgICAgICBpbnAuc3BlY2lhbDNKdXN0UHJlc3NlZCB8fFxuICAgICAgICAgIFBoYXNlci5JbnB1dC5LZXlib2FyZC5KdXN0RG93bih0aGlzLmtleXMuU1BBQ0UpXG4gICAgICAgICkge1xuICAgICAgICAgIHRoaXMudHJpZ2dlckZpbmlzaGVyKCk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKHRoaXMubW9kZSA9PT0gJzJwX2xvY2FsJykge1xuICAgICAgICBjb25zdCBpbnAgPSB0aGlzLnJlYWRQMklucHV0KCk7XG4gICAgICAgIGlmIChpbnAuc3BlY2lhbDFKdXN0UHJlc3NlZCB8fCBpbnAuc3BlY2lhbDJKdXN0UHJlc3NlZCB8fCBpbnAuc3BlY2lhbDNKdXN0UHJlc3NlZCkge1xuICAgICAgICAgIHRoaXMudHJpZ2dlckZpbmlzaGVyKCk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICB9IGVsc2UgaWYgKHRoaXMucGhhc2VUaW1lciA8IDMuMSkge1xuICAgICAgICAvLyBBSSBhdXRvLXRyaWdnZXJzIGZpbmlzaGVyIHNvbWV0aW1lcyBmb3Igc3BlY3RhY2xlIVxuICAgICAgICB0aGlzLnRyaWdnZXJGaW5pc2hlcigpO1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIGlmICh0aGlzLnBoYXNlVGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLmZpbmlzaGVyUHJvbXB0Q29udGFpbmVyLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICB0aGlzLmZpbmlzaGVyU3BvdGxpZ2h0Py5kZXN0cm95KCk7XG4gICAgICAgIHRoaXMuZmluaXNoZXJTcG90bGlnaHQgPSBudWxsO1xuICAgICAgICBjb25zdCBsb3NlciA9IHdpbm5lciA9PT0gdGhpcy5wMSA/IHRoaXMucDIgOiB0aGlzLnAxO1xuICAgICAgICBsb3Nlci5lbnRlcktub2NrZG93bigpO1xuICAgICAgICB3aW5uZXIuZW50ZXJWaWN0b3J5KCk7XG4gICAgICAgIEF1ZGlvQ3RybC5wbGF5KHRoaXMsICdzZnhfa28nLCAwLjc1KTtcbiAgICAgICAgQXVkaW9DdHJsLnBsYXkodGhpcywgJ3ZvX2tvJywgMC44NSk7XG4gICAgICAgIHRoaXMucm91bmRCYW5uZXIuc2V0VGV4dCgnQ09PS0VEIScpLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICAgIHRoaXMucGhhc2UgPSAncm91bmRfZW5kJztcbiAgICAgICAgdGhpcy5waGFzZVRpbWVyID0gMi4wO1xuICAgICAgfVxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh0aGlzLnBoYXNlID09PSAnZmluaXNoZXJfYW5pbScpIHtcbiAgICAgIHRoaXMucGhhc2VUaW1lciAtPSBkdDtcbiAgICAgIGlmICh0aGlzLnBoYXNlVGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLnNob3dNYXRjaE92ZXJQYW5lbCh0cnVlKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5waGFzZSA9PT0gJ3JvdW5kX2VuZCcpIHtcbiAgICAgIHRoaXMucGhhc2VUaW1lciAtPSBkdDtcbiAgICAgIHRoaXMucDEudXBkYXRlKGR0LCB0aGlzLmVtcHR5SW5wdXQoKSwgdGhpcy5wMiwgZmFsc2UsICgpID0+IHt9LCAoKSA9PiB7fSwgKCkgPT4ge30pO1xuICAgICAgdGhpcy5wMi51cGRhdGUoZHQsIHRoaXMuZW1wdHlJbnB1dCgpLCB0aGlzLnAxLCBmYWxzZSwgKCkgPT4ge30sICgpID0+IHt9LCAoKSA9PiB7fSk7XG4gICAgICBpZiAodGhpcy5waGFzZVRpbWVyIDw9IDApIHtcbiAgICAgICAgaWYgKHRoaXMucDEucm91bmRzV29uID49IDIgfHwgdGhpcy5wMi5yb3VuZHNXb24gPj0gMikge1xuICAgICAgICAgIHRoaXMuc2hvd01hdGNoT3ZlclBhbmVsKGZhbHNlKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICB0aGlzLnJvdW5kICs9IDE7XG4gICAgICAgICAgdGhpcy5zdGFydFJvdW5kSW50cm8oKTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVzb2x2ZUJvZHlQdXNoKCk6IHZvaWQge1xuICAgIGNvbnN0IG1pblNlcCA9ICh0aGlzLnAxLmRlZi5jb2xsaWRlclcgKyB0aGlzLnAyLmRlZi5jb2xsaWRlclcpICogMC40MjtcbiAgICBjb25zdCBkeCA9IHRoaXMucDIueCAtIHRoaXMucDEueDtcbiAgICBjb25zdCBkeSA9IE1hdGguYWJzKHRoaXMucDIueSAtIHRoaXMucDEueSk7XG4gICAgaWYgKGR5IDwgMTEwICYmIE1hdGguYWJzKGR4KSA8IG1pblNlcCkge1xuICAgICAgY29uc3QgcHVzaCA9IChtaW5TZXAgLSBNYXRoLmFicyhkeCkpICogMC41O1xuICAgICAgY29uc3Qgc2lnbiA9IGR4ID49IDAgPyAxIDogLTE7XG4gICAgICB0aGlzLnAxLnggPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLnAxLnggLSBzaWduICogcHVzaCwgQVJFTkFfTEVGVCwgQVJFTkFfUklHSFQpO1xuICAgICAgdGhpcy5wMi54ID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5wMi54ICsgc2lnbiAqIHB1c2gsIEFSRU5BX0xFRlQsIEFSRU5BX1JJR0hUKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlc29sdmVIaXRib3goZXY6IEhpdGJveEV2ZW50KTogdm9pZCB7XG4gICAgY29uc3QgYXR0YWNrZXIgPSBldi5hdHRhY2tlclNsb3QgPT09ICdwMScgPyB0aGlzLnAxIDogdGhpcy5wMjtcbiAgICBjb25zdCBkZWZlbmRlciA9IGV2LmF0dGFja2VyU2xvdCA9PT0gJ3AxJyA/IHRoaXMucDIgOiB0aGlzLnAxO1xuXG4gICAgY29uc3QgZHggPSBkZWZlbmRlci54IC0gYXR0YWNrZXIueDtcbiAgICBjb25zdCBpbkZyb250ID0gYXR0YWNrZXIuZmFjaW5nID09PSAxID8gZHggPj0gLTI1IDogZHggPD0gMjU7XG4gICAgY29uc3QgZGlzdCA9IE1hdGguYWJzKGR4KTtcbiAgICBjb25zdCB2ZXJ0RGlzdCA9IE1hdGguYWJzKGRlZmVuZGVyLnkgLSBhdHRhY2tlci55KTtcblxuICAgIGlmICghaW5Gcm9udCB8fCBkaXN0ID4gZXYucmFuZ2UgKyBkZWZlbmRlci5kZWYuY29sbGlkZXJXICogMC40NSB8fCB2ZXJ0RGlzdCA+IDEyNSkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IHJlcyA9IGRlZmVuZGVyLnJlY2VpdmVIaXQoXG4gICAgICBldi5kYW1hZ2UsXG4gICAgICBldi5rbm9ja2JhY2tYLFxuICAgICAgZXYua25vY2tiYWNrWSxcbiAgICAgIGV2LmhpdHN0dW5NcyxcbiAgICAgIGF0dGFja2VyLmZhY2luZyxcbiAgICApO1xuXG4gICAgaWYgKHJlcy5ibG9ja2VkKSB7XG4gICAgICBBdWRpb0N0cmwucGxheSh0aGlzLCAnc2Z4X2Jsb2NrJywgMC42NSk7XG4gICAgICB0aGlzLnNwYXduU3BhcmtzKChhdHRhY2tlci54ICsgZGVmZW5kZXIueCkgKiAwLjUsIGRlZmVuZGVyLnkgLSA5NSwgMHg5YmY2ZmYsIDEwKTtcbiAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ0xhYmVsKGRlZmVuZGVyLngsIGRlZmVuZGVyLnkgLSAxNjUsICdCTE9DS0VEIScsICcjOWJmNmZmJyk7XG4gICAgICB0aGlzLmhpdHN0b3BUaW1lciA9IDAuMDM7XG4gICAgfSBlbHNlIHtcbiAgICAgIGF0dGFja2VyLm1ldGVyID0gTWF0aC5taW4oMTAwLCBhdHRhY2tlci5tZXRlciArIChldi5pc0hlYXZ5ID8gMTEgOiA4KSk7XG4gICAgICBpZiAoYXR0YWNrZXIgPT09IHRoaXMucDEpIHtcbiAgICAgICAgdGhpcy5zY29yZSArPSByZXMuYWN0dWFsRGFtYWdlICogMTUgKiBNYXRoLm1heCgxLCBkZWZlbmRlci5jb21ib0NvdW50KTtcbiAgICAgIH1cbiAgICAgIGlmIChkZWZlbmRlci5jb21ib0NvdW50ID4gdGhpcy5iZXN0Q29tYm8pIHtcbiAgICAgICAgdGhpcy5iZXN0Q29tYm8gPSBkZWZlbmRlci5jb21ib0NvdW50O1xuICAgICAgfVxuXG4gICAgICBBdWRpb0N0cmwucGxheSh0aGlzLCBldi5pc1NwZWNpYWwgPyAnc2Z4X2hlYXZ5JyA6IGV2LmlzSGVhdnkgPyAnc2Z4X2tpY2snIDogJ3NmeF9wdW5jaCcsIDAuNzIpO1xuICAgICAgdGhpcy5zcGF3blNwYXJrcygoYXR0YWNrZXIueCArIGRlZmVuZGVyLngpICogMC41LCBkZWZlbmRlci55IC0gOTUsIGV2LmNvbG9yLCBldi5pc0hlYXZ5ID8gMTggOiAxMSk7XG4gICAgICB0aGlzLnNwYXduR3JlYXNlU3BsYXNoKGRlZmVuZGVyLngsIGRlZmVuZGVyLnkgLSA5MCwgZXYuaXNIZWF2eSA/IDEwIDogNSk7XG4gICAgICB0aGlzLnNwYXduRmxvYXRpbmdMYWJlbChcbiAgICAgICAgZGVmZW5kZXIueCxcbiAgICAgICAgZGVmZW5kZXIueSAtIDE3NSxcbiAgICAgICAgYCR7ZXYubGFiZWx9IC0ke3Jlcy5hY3R1YWxEYW1hZ2V9YCxcbiAgICAgICAgZXYuaXNTcGVjaWFsID8gJyNmZmJlMGInIDogJyNmZmZmZmYnLFxuICAgICAgKTtcbiAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKGV2LmlzSGVhdnkgPyAxNDAgOiA3NSwgZXYuaXNIZWF2eSA/IDAuMDA5IDogMC4wMDQpO1xuICAgICAgdGhpcy5oaXRzdG9wVGltZXIgPSBldi5pc1NwZWNpYWwgPyAwLjA4NSA6IGV2LmlzSGVhdnkgPyAwLjA1NSA6IDAuMDM1O1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZXhlY3V0ZVNwZWNpYWxWZngoYXR0YWNrZXI6IEZpZ2h0ZXIsIGRlZmVuZGVyOiBGaWdodGVyLCBzcGVjOiBTcGVjaWFsTW92ZURlZik6IHZvaWQge1xuICAgIEF1ZGlvQ3RybC5wbGF5KHRoaXMsICdzZnhfc3BlY2lhbCcsIDAuNzIpO1xuICAgIHRoaXMuc3Bhd25GbG9hdGluZ0xhYmVsKGF0dGFja2VyLngsIGF0dGFja2VyLnkgLSAyMDUsIHNwZWMubmFtZS50b1VwcGVyQ2FzZSgpICsgJyEnLCBhdHRhY2tlci5kZWYuYWNjZW50SGV4KTtcblxuICAgIGlmIChzcGVjLmtpbmQgPT09ICdzbW9rZV9hbWJ1c2gnKSB7XG4gICAgICB0aGlzLnNwYXduU3RlYW1CdXJzdChhdHRhY2tlci54LCBhdHRhY2tlci55IC0gODAsIDE0KTtcbiAgICAgIGNvbnN0IGJlaGluZFggPSBQaGFzZXIuTWF0aC5DbGFtcChkZWZlbmRlci54ICsgKGRlZmVuZGVyLmZhY2luZyA9PT0gMSA/IC05NSA6IDk1KSwgQVJFTkFfTEVGVCwgQVJFTkFfUklHSFQpO1xuICAgICAgYXR0YWNrZXIueCA9IGJlaGluZFg7XG4gICAgICBhdHRhY2tlci5mYWNpbmcgPSBkZWZlbmRlci54ID49IGF0dGFja2VyLnggPyAxIDogLTE7XG4gICAgICB0aGlzLnNwYXduU3RlYW1CdXJzdChhdHRhY2tlci54LCBhdHRhY2tlci55IC0gODAsIDE0KTtcbiAgICB9IGVsc2UgaWYgKHNwZWMua2luZCA9PT0gJ3Byb2plY3RpbGVfd2F2ZScgfHwgc3BlYy5raW5kID09PSAnYm9vbWVyYW5nJykge1xuICAgICAgdGhpcy5zcGF3blByb2plY3RpbGUoXG4gICAgICAgIGF0dGFja2VyLFxuICAgICAgICBhdHRhY2tlci54ICsgYXR0YWNrZXIuZmFjaW5nICogNTUsXG4gICAgICAgIGF0dGFja2VyLnkgLSA5MCxcbiAgICAgICAgYXR0YWNrZXIuZmFjaW5nICogNTIwLFxuICAgICAgICAwLFxuICAgICAgICBzcGVjLmRhbWFnZSxcbiAgICAgICAgc3BlYy5rbm9ja2JhY2tYLFxuICAgICAgICBzcGVjLmtub2NrYmFja1ksXG4gICAgICAgIHNwZWMuY29sb3IsXG4gICAgICAgIHNwZWMua2luZCA9PT0gJ2Jvb21lcmFuZycsXG4gICAgICApO1xuICAgIH0gZWxzZSBpZiAoc3BlYy5raW5kID09PSAnbXVsdGlfcHJvamVjdGlsZXMnKSB7XG4gICAgICBmb3IgKGxldCBpID0gLTE7IGkgPD0gMTsgaSsrKSB7XG4gICAgICAgIHRoaXMuc3Bhd25Qcm9qZWN0aWxlKFxuICAgICAgICAgIGF0dGFja2VyLFxuICAgICAgICAgIGF0dGFja2VyLnggKyBhdHRhY2tlci5mYWNpbmcgKiA1NSxcbiAgICAgICAgICBhdHRhY2tlci55IC0gOTUgKyBpICogMjYsXG4gICAgICAgICAgYXR0YWNrZXIuZmFjaW5nICogKDU0MCArIGkgKiAzNSksXG4gICAgICAgICAgaSAqIDU1LFxuICAgICAgICAgIE1hdGgucm91bmQoc3BlYy5kYW1hZ2UgLyAyLjUpLFxuICAgICAgICAgIDE5MCxcbiAgICAgICAgICAtMTQwLFxuICAgICAgICAgIHNwZWMuY29sb3IsXG4gICAgICAgICAgZmFsc2UsXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmIChzcGVjLmtpbmQgPT09ICdncm91bmRfd2F2ZScgfHwgc3BlYy5raW5kID09PSAndHJpcGxlX3BpbGxhcnMnIHx8IHNwZWMua2luZCA9PT0gJ2dleXNlcl90cmFwJykge1xuICAgICAgY29uc3QgdGFyZ2V0cyA9XG4gICAgICAgIHNwZWMua2luZCA9PT0gJ2dleXNlcl90cmFwJ1xuICAgICAgICAgID8gW2RlZmVuZGVyLnhdXG4gICAgICAgICAgOiBzcGVjLmtpbmQgPT09ICd0cmlwbGVfcGlsbGFycydcbiAgICAgICAgICA/IFthdHRhY2tlci54ICsgYXR0YWNrZXIuZmFjaW5nICogMTUwLCBhdHRhY2tlci54ICsgYXR0YWNrZXIuZmFjaW5nICogMjkwLCBhdHRhY2tlci54ICsgYXR0YWNrZXIuZmFjaW5nICogNDMwXVxuICAgICAgICAgIDogW2F0dGFja2VyLnggKyBhdHRhY2tlci5mYWNpbmcgKiAxNzAsIGF0dGFja2VyLnggKyBhdHRhY2tlci5mYWNpbmcgKiAzMjBdO1xuXG4gICAgICB0YXJnZXRzLmZvckVhY2goKHB4LCBpZHgpID0+IHtcbiAgICAgICAgY29uc3QgY2xhbXBlZFggPSBQaGFzZXIuTWF0aC5DbGFtcChweCwgQVJFTkFfTEVGVCwgQVJFTkFfUklHSFQpO1xuICAgICAgICB0aGlzLnRpbWUuZGVsYXllZENhbGwoaWR4ICogMTIwLCAoKSA9PiB7XG4gICAgICAgICAgaWYgKHRoaXMucGhhc2UgIT09ICdmaWdodCcpIHJldHVybjtcbiAgICAgICAgICBjb25zdCBwaWxsYXIgPSB0aGlzLmFkZFxuICAgICAgICAgICAgLnJlY3RhbmdsZShjbGFtcGVkWCwgRkxPT1JfWSwgNzQsIDIxMCwgc3BlYy5jb2xvciwgMC43OClcbiAgICAgICAgICAgIC5zZXRPcmlnaW4oMC41LCAxKVxuICAgICAgICAgICAgLnNldFN0cm9rZVN0eWxlKDMsIDB4ZmZmZmZmKTtcbiAgICAgICAgICB0aGlzLndvcmxkTGF5ZXIuYWRkKHBpbGxhcik7XG4gICAgICAgICAgdGhpcy5zcGF3bkdyZWFzZVNwbGFzaChjbGFtcGVkWCwgRkxPT1JfWSAtIDQwLCAxMCk7XG4gICAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICAgIHRhcmdldHM6IHBpbGxhcixcbiAgICAgICAgICAgIHNjYWxlWTogMS4xNSxcbiAgICAgICAgICAgIGFscGhhOiAwLFxuICAgICAgICAgICAgZHVyYXRpb246IDM2MCxcbiAgICAgICAgICAgIG9uQ29tcGxldGU6ICgpID0+IHBpbGxhci5kZXN0cm95KCksXG4gICAgICAgICAgfSk7XG5cbiAgICAgICAgICBpZiAoTWF0aC5hYnMoZGVmZW5kZXIueCAtIGNsYW1wZWRYKSA8IDY2ICYmIE1hdGguYWJzKGRlZmVuZGVyLnkgLSBGTE9PUl9ZKSA8IDE3MCkge1xuICAgICAgICAgICAgY29uc3QgcmVzID0gZGVmZW5kZXIucmVjZWl2ZUhpdChcbiAgICAgICAgICAgICAgTWF0aC5yb3VuZChzcGVjLmRhbWFnZSAvIHRhcmdldHMubGVuZ3RoKSArIDQsXG4gICAgICAgICAgICAgIHNwZWMua25vY2tiYWNrWCAqIDAuNyxcbiAgICAgICAgICAgICAgc3BlYy5rbm9ja2JhY2tZLFxuICAgICAgICAgICAgICAzNjAsXG4gICAgICAgICAgICAgIGF0dGFja2VyLmZhY2luZyxcbiAgICAgICAgICAgICk7XG4gICAgICAgICAgICBBdWRpb0N0cmwucGxheSh0aGlzLCByZXMuYmxvY2tlZCA/ICdzZnhfYmxvY2snIDogJ3NmeF9oZWF2eScsIDAuNjUpO1xuICAgICAgICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMTIwLCAwLjAwOCk7XG4gICAgICAgICAgfVxuICAgICAgICB9KTtcbiAgICAgIH0pO1xuICAgIH0gZWxzZSBpZiAoc3BlYy5raW5kID09PSAnc3RlYW1fYnVyc3QnKSB7XG4gICAgICB0aGlzLnNwYXduU3RlYW1CdXJzdChhdHRhY2tlci54LCBhdHRhY2tlci55IC0gODAsIDIyKTtcbiAgICAgIGNvbnN0IHJpbmcgPSB0aGlzLmFkZC5jaXJjbGUoYXR0YWNrZXIueCwgYXR0YWNrZXIueSAtIDgwLCAzMCwgc3BlYy5jb2xvciwgMC40NSkuc2V0U3Ryb2tlU3R5bGUoNSwgMHhmZmZmZmYpO1xuICAgICAgdGhpcy53b3JsZExheWVyLmFkZChyaW5nKTtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IHJpbmcsXG4gICAgICAgIHNjYWxlOiA0LjUsXG4gICAgICAgIGFscGhhOiAwLFxuICAgICAgICBkdXJhdGlvbjogMzQwLFxuICAgICAgICBvbkNvbXBsZXRlOiAoKSA9PiByaW5nLmRlc3Ryb3koKSxcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25Qcm9qZWN0aWxlKFxuICAgIG93bmVyOiBGaWdodGVyLFxuICAgIHg6IG51bWJlcixcbiAgICB5OiBudW1iZXIsXG4gICAgdng6IG51bWJlcixcbiAgICB2eTogbnVtYmVyLFxuICAgIGRhbWFnZTogbnVtYmVyLFxuICAgIGtub2NrYmFja1g6IG51bWJlcixcbiAgICBrbm9ja2JhY2tZOiBudW1iZXIsXG4gICAgY29sb3I6IG51bWJlcixcbiAgICBib29tZXJhbmc6IGJvb2xlYW4sXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IGNvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcih4LCB5KTtcbiAgICBjb25zdCBvdXRlciA9IHRoaXMuYWRkLmNpcmNsZSgwLCAwLCAyMiwgY29sb3IsIDAuOTIpLnNldFN0cm9rZVN0eWxlKDQsIDB4ZmZmOGU3KTtcbiAgICBjb25zdCBjb3JlID0gdGhpcy5hZGQuc3RhcigwLCAwLCA1LCA4LCAxOCwgMHhmZmJlMGIsIDEpO1xuICAgIGNvbnRhaW5lci5hZGQoW291dGVyLCBjb3JlXSk7XG4gICAgdGhpcy53b3JsZExheWVyLmFkZChjb250YWluZXIpO1xuXG4gICAgdGhpcy5wcm9qZWN0aWxlcy5wdXNoKHtcbiAgICAgIHNwcml0ZTogY29udGFpbmVyLFxuICAgICAgb3duZXI6IG93bmVyLnNsb3QsXG4gICAgICB4LFxuICAgICAgeSxcbiAgICAgIHZ4LFxuICAgICAgdnksXG4gICAgICBkYW1hZ2UsXG4gICAgICBrbm9ja2JhY2tYLFxuICAgICAga25vY2tiYWNrWSxcbiAgICAgIGNvbG9yLFxuICAgICAgbGlmZTogYm9vbWVyYW5nID8gMS41NSA6IDEuMzUsXG4gICAgICBib29tZXJhbmcsXG4gICAgICBoYXNSZXR1cm5lZDogZmFsc2UsXG4gICAgICBoaXRJZHM6IG5ldyBTZXQoKSxcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlUHJvamVjdGlsZXMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGZvciAobGV0IGkgPSB0aGlzLnByb2plY3RpbGVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCBwID0gdGhpcy5wcm9qZWN0aWxlc1tpXTtcbiAgICAgIHAubGlmZSAtPSBkdDtcbiAgICAgIGlmIChwLmJvb21lcmFuZyAmJiAhcC5oYXNSZXR1cm5lZCAmJiBwLmxpZmUgPCAwLjg1KSB7XG4gICAgICAgIHAuaGFzUmV0dXJuZWQgPSB0cnVlO1xuICAgICAgICBwLnZ4ID0gLXAudng7XG4gICAgICAgIHAuaGl0SWRzLmNsZWFyKCk7XG4gICAgICB9XG4gICAgICBwLnggKz0gcC52eCAqIGR0O1xuICAgICAgcC55ICs9IHAudnkgKiBkdDtcbiAgICAgIHAuc3ByaXRlLnNldFBvc2l0aW9uKHAueCwgcC55KTtcbiAgICAgIHAuc3ByaXRlLmFuZ2xlICs9IDU0MCAqIGR0O1xuXG4gICAgICBjb25zdCB0YXJnZXQgPSBwLm93bmVyID09PSAncDEnID8gdGhpcy5wMiA6IHRoaXMucDE7XG4gICAgICBpZiAoXG4gICAgICAgICFwLmhpdElkcy5oYXModGFyZ2V0LnNsb3QpICYmXG4gICAgICAgIE1hdGguYWJzKHRhcmdldC54IC0gcC54KSA8IHRhcmdldC5kZWYuY29sbGlkZXJXICogMC41NSAmJlxuICAgICAgICBNYXRoLmFicyh0YXJnZXQueSAtIDg1IC0gcC55KSA8IDg4XG4gICAgICApIHtcbiAgICAgICAgcC5oaXRJZHMuYWRkKHRhcmdldC5zbG90KTtcbiAgICAgICAgY29uc3QgZGlyOiAxIHwgLTEgPSBwLnZ4ID49IDAgPyAxIDogLTE7XG4gICAgICAgIGNvbnN0IHJlcyA9IHRhcmdldC5yZWNlaXZlSGl0KHAuZGFtYWdlLCBwLmtub2NrYmFja1gsIHAua25vY2tiYWNrWSwgMjgwLCBkaXIpO1xuICAgICAgICBBdWRpb0N0cmwucGxheSh0aGlzLCByZXMuYmxvY2tlZCA/ICdzZnhfYmxvY2snIDogJ3NmeF9wdW5jaCcsIDAuNjUpO1xuICAgICAgICB0aGlzLnNwYXduU3BhcmtzKHAueCwgcC55LCBwLmNvbG9yLCAxMik7XG4gICAgICAgIHRoaXMuc3Bhd25GbG9hdGluZ0xhYmVsKHRhcmdldC54LCB0YXJnZXQueSAtIDE2NSwgcmVzLmJsb2NrZWQgPyAnQkxPQ0tFRCEnIDogYC0ke3Jlcy5hY3R1YWxEYW1hZ2V9YCwgJyNmZmJlMGInKTtcbiAgICAgICAgaWYgKCFwLmJvb21lcmFuZykge1xuICAgICAgICAgIHAubGlmZSA9IDA7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKHAubGlmZSA8PSAwIHx8IHAueCA8IC02MCB8fCBwLnggPiBXT1JMRF9XICsgNjApIHtcbiAgICAgICAgcC5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICB0aGlzLnByb2plY3RpbGVzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGhhbmRsZVJvdW5kRmluaXNoKCk6IHZvaWQge1xuICAgIGxldCByb3VuZFdpbm5lcjogRmlnaHRlcjtcbiAgICBpZiAodGhpcy5wMS5ocCA9PT0gdGhpcy5wMi5ocCkge1xuICAgICAgcm91bmRXaW5uZXIgPSB0aGlzLnAxOyAvLyBzbGlnaHQgdGllLWJyZWFrZXIgdG8gUDFcbiAgICB9IGVsc2Uge1xuICAgICAgcm91bmRXaW5uZXIgPSB0aGlzLnAxLmhwID4gdGhpcy5wMi5ocCA/IHRoaXMucDEgOiB0aGlzLnAyO1xuICAgIH1cbiAgICBjb25zdCBsb3NlciA9IHJvdW5kV2lubmVyID09PSB0aGlzLnAxID8gdGhpcy5wMiA6IHRoaXMucDE7XG5cbiAgICByb3VuZFdpbm5lci5yb3VuZHNXb24gKz0gMTtcbiAgICB0aGlzLndpbm5lclNsb3QgPSByb3VuZFdpbm5lci5zbG90O1xuXG4gICAgLy8gRGVjaXNpdmUgRmluYWwgUm91bmQgS08gLT4gRW50ZXIgQ3VsaW5hcnkgRmluaXNoZXIgd2luZG93IVxuICAgIGlmIChyb3VuZFdpbm5lci5yb3VuZHNXb24gPj0gMiAmJiBsb3Nlci5ocCA8PSAwKSB7XG4gICAgICB0aGlzLnBoYXNlID0gJ2ZpbmlzaGVyX3dpbmRvdyc7XG4gICAgICB0aGlzLnBoYXNlVGltZXIgPSA0LjI7XG4gICAgICBsb3Nlci5lbnRlckRpenp5KCk7XG4gICAgICByb3VuZFdpbm5lci5lbnRlclZpY3RvcnkoKTtcblxuICAgICAgdGhpcy5maW5pc2hlclNwb3RsaWdodCA9IHRoaXMuYWRkLnJlY3RhbmdsZShXT1JMRF9XICogMC41LCBXT1JMRF9IICogMC41LCBXT1JMRF9XICogMS40LCBXT1JMRF9IICogMS40LCAweDBiMDMwMCwgMC41NSk7XG4gICAgICB0aGlzLndvcmxkTGF5ZXIuYWRkKHRoaXMuZmluaXNoZXJTcG90bGlnaHQpO1xuICAgICAgdGhpcy53b3JsZExheWVyLmJyaW5nVG9Ub3Aocm91bmRXaW5uZXIuc3ByaXRlKTtcbiAgICAgIHRoaXMud29ybGRMYXllci5icmluZ1RvVG9wKGxvc2VyLnNwcml0ZSk7XG5cbiAgICAgIHRoaXMucm91bmRCYW5uZXIuc2V0VGV4dCgnRklOSVNIIFRIRSBESVNIIScpLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICB0aGlzLmZpbmlzaGVyUHJvbXB0Q29udGFpbmVyLnNldFZpc2libGUodHJ1ZSk7XG4gICAgICBBdWRpb0N0cmwucGxheSh0aGlzLCAndm9fZmluaXNoJywgMC45KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBTdGFuZGFyZCBSb3VuZCBFbmRcbiAgICBsb3Nlci5lbnRlcktub2NrZG93bigpO1xuICAgIHJvdW5kV2lubmVyLmVudGVyVmljdG9yeSgpO1xuICAgIHRoaXMucm91bmRCYW5uZXIuc2V0VGV4dCh0aGlzLnJvdW5kVGltZXIgPD0gMCA/ICdUSU1FIFVQIScgOiAnQ09PS0VEIScpLnNldFZpc2libGUodHJ1ZSk7XG4gICAgdGhpcy5zdWJCYW5uZXIuc2V0VGV4dChgJHtyb3VuZFdpbm5lci5kZWYubmFtZS50b1VwcGVyQ2FzZSgpfSBUQUtFUyBUSEUgUk9VTkQhYCkuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICBBdWRpb0N0cmwucGxheSh0aGlzLCAnc2Z4X2tvJywgMC43NSk7XG4gICAgQXVkaW9DdHJsLnBsYXkodGhpcywgJ3ZvX2tvJywgMC44NSk7XG5cbiAgICB0aGlzLnBoYXNlID0gJ3JvdW5kX2VuZCc7XG4gICAgdGhpcy5waGFzZVRpbWVyID0gMi4yO1xuICB9XG5cbiAgcHJpdmF0ZSB0cmlnZ2VyRmluaXNoZXIoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMucGhhc2UgIT09ICdmaW5pc2hlcl93aW5kb3cnKSByZXR1cm47XG4gICAgdGhpcy5waGFzZSA9ICdmaW5pc2hlcl9hbmltJztcbiAgICB0aGlzLnBoYXNlVGltZXIgPSAyLjY7XG4gICAgdGhpcy5maW5pc2hlclByb21wdENvbnRhaW5lci5zZXRWaXNpYmxlKGZhbHNlKTtcblxuICAgIGNvbnN0IHdpbm5lciA9IHRoaXMud2lubmVyU2xvdCA9PT0gJ3AxJyA/IHRoaXMucDEgOiB0aGlzLnAyO1xuICAgIGNvbnN0IGxvc2VyID0gd2lubmVyID09PSB0aGlzLnAxID8gdGhpcy5wMiA6IHRoaXMucDE7XG5cbiAgICBpZiAod2lubmVyID09PSB0aGlzLnAxKSB7XG4gICAgICB0aGlzLnNjb3JlICs9IDE1MDA7XG4gICAgICB0aGlzLmZpbmlzaGVyQ291bnQgKz0gMTtcbiAgICB9XG5cbiAgICAvLyBEcmFtYXRpYyB6b29tICsgZmxhc2ggKyBncmVhc2UgJiBzdGVhbSBlcnVwdGlvbiFcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgzMjAsIDAuMDE4KTtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5mbGFzaCgyMjAsIDI1NSwgMjIwLCAxMjApO1xuICAgIEF1ZGlvQ3RybC5wbGF5KHRoaXMsICdzZnhfZmluaXNoZXInLCAwLjg1KTtcbiAgICBBdWRpb0N0cmwucGxheSh0aGlzLCAndm9fbWFzaGVkJywgMC45KTtcblxuICAgIHRoaXMuc3Bhd25HcmVhc2VTcGxhc2gobG9zZXIueCwgbG9zZXIueSAtIDYwLCAyOCk7XG4gICAgdGhpcy5zcGF3blN0ZWFtQnVyc3QobG9zZXIueCwgbG9zZXIueSAtIDcwLCAyNCk7XG4gICAgdGhpcy5zcGF3blNwYXJrcyhsb3Nlci54LCBsb3Nlci55IC0gODAsIDB4ZmZiZTBiLCAzMCk7XG5cbiAgICAvLyBUcmFuc2Zvcm0gZGVmZWF0ZWQgcG90YXRvIGludG8gdGhlIHdpbm5lcidzIHNpZ25hdHVyZSBmaW5pc2hlZCBkaXNoIVxuICAgIGxvc2VyLnN0YXRlID0gJ2ZpbmlzaGVkJztcbiAgICBsb3Nlci5zcHJpdGUuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgdGhpcy5maW5pc2hlckRpc2hTcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgLnNwcml0ZShsb3Nlci54LCBGTE9PUl9ZLCAnZmluaXNoZWRfZGlzaGVzJywgd2lubmVyLmRlZi5maW5pc2hlckRpc2hGcmFtZSlcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAxKVxuICAgICAgLnNldFNjYWxlKDAuMDUpO1xuICAgIHRoaXMud29ybGRMYXllci5hZGQodGhpcy5maW5pc2hlckRpc2hTcHJpdGUpO1xuXG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHRoaXMuZmluaXNoZXJEaXNoU3ByaXRlLFxuICAgICAgc2NhbGVYOiAwLjQ0LFxuICAgICAgc2NhbGVZOiAwLjQ0LFxuICAgICAgZHVyYXRpb246IDM4MCxcbiAgICAgIGVhc2U6ICdCYWNrLmVhc2VPdXQnLFxuICAgIH0pO1xuXG4gICAgdGhpcy5yb3VuZEJhbm5lci5zZXRUZXh0KHdpbm5lci5kZWYuZmluaXNoZXJCYW5uZXIpLnNldFZpc2libGUodHJ1ZSk7XG4gICAgdGhpcy5zdWJCYW5uZXIuc2V0VGV4dChgJHt3aW5uZXIuZGVmLmZpbmlzaGVyVGl0bGUudG9VcHBlckNhc2UoKX06ICR7d2lubmVyLmRlZi5maW5pc2hlckZsYXZvcn1gKS5zZXRWaXNpYmxlKHRydWUpO1xuICB9XG5cbiAgcHJpdmF0ZSBzaG93TWF0Y2hPdmVyUGFuZWwod2FzRmluaXNoZXI6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLnBoYXNlID0gJ21hdGNoX292ZXInO1xuICAgIHRoaXMucm91bmRCYW5uZXIuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgdGhpcy5zdWJCYW5uZXIuc2V0VmlzaWJsZShmYWxzZSk7XG5cbiAgICBjb25zdCB3aW5uZXIgPSB0aGlzLndpbm5lclNsb3QgPT09ICdwMScgPyB0aGlzLnAxIDogdGhpcy5wMjtcbiAgICBjb25zdCBwMVdvbiA9IHdpbm5lciA9PT0gdGhpcy5wMTtcblxuICAgIC8vIFBlcnNpc3QgbGlmZXRpbWUgdG91cm5hbWVudCByZWNvcmRzXG4gICAgbG9hZFJlY29yZHMoKS50aGVuKChyZWMpID0+IHtcbiAgICAgIGNvbnN0IHVwZGF0ZWQgPSB7XG4gICAgICAgIHdpbnM6IHJlYy53aW5zICsgKHAxV29uID8gMSA6IDApLFxuICAgICAgICBtYXRjaGVzUGxheWVkOiByZWMubWF0Y2hlc1BsYXllZCArIDEsXG4gICAgICAgIGZpbmlzaGVyc0xhbmRlZDogTWF0aC5tYXgocmVjLmZpbmlzaGVyc0xhbmRlZCwgdGhpcy5maW5pc2hlckNvdW50KSxcbiAgICAgICAgYmVzdENvbWJvOiBNYXRoLm1heChyZWMuYmVzdENvbWJvLCB0aGlzLmJlc3RDb21ibyksXG4gICAgICB9O1xuICAgICAgc2F2ZVJlY29yZHModXBkYXRlZCk7XG4gICAgfSk7XG5cbiAgICBjb25zdCB3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCBoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG4gICAgY29uc3QgY3ggPSB3ICogMC41O1xuICAgIGNvbnN0IGN5ID0gaCAqIDAuNTtcblxuICAgIGNvbnN0IG1vZGFsID0gdGhpcy5hZGQuY29udGFpbmVyKGN4LCBjeSkuc2V0RGVwdGgoNzApO1xuICAgIGNvbnN0IHBhbmVsID0gdGhpcy5hZGQucmVjdGFuZ2xlKDAsIDAsIE1hdGgubWluKDU0MCwgdyAtIDQwKSwgMzMwLCAweDI0MTAwNywgMC45Nikuc2V0U3Ryb2tlU3R5bGUoNCwgMHhmZmJlMGIpO1xuICAgIGNvbnN0IHRpdGxlID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIC0xMjAsIGAke3dpbm5lci5kZWYubmFtZS50b1VwcGVyQ2FzZSgpfSBXSU5TIWAsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ0JhbmdlcnMsIEltcGFjdCwgc2Fucy1zZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnNDhweCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmYmUwYicsXG4gICAgICAgIHN0cm9rZTogJyMxYTA5MDInLFxuICAgICAgICBzdHJva2VUaGlja25lc3M6IDgsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgY29uc3Qgc3VidGl0bGUgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoXG4gICAgICAgIDAsXG4gICAgICAgIC01NixcbiAgICAgICAgd2FzRmluaXNoZXJcbiAgICAgICAgICA/IGBDVUxJTkFSWSBGSU5JU0hFUjogJHt3aW5uZXIuZGVmLmZpbmlzaGVyVGl0bGUudG9VcHBlckNhc2UoKX0hXFxuU0NPUkU6ICR7dGhpcy5zY29yZX0gICBcdTIwMjIgICBCRVNUIENPTUJPOiAke3RoaXMuYmVzdENvbWJvfSBISVRTYFxuICAgICAgICAgIDogYFRPVVJOQU1FTlQgVklDVE9SWSEgKCR7dGhpcy5wMS5yb3VuZHNXb259IC0gJHt0aGlzLnAyLnJvdW5kc1dvbn0pXFxuU0NPUkU6ICR7dGhpcy5zY29yZX0gICBcdTIwMjIgICBCRVNUIENPTUJPOiAke3RoaXMuYmVzdENvbWJvfSBISVRTYCxcbiAgICAgICAge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdWYXJlbGFSb3VuZCwgc2Fucy1zZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxN3B4JyxcbiAgICAgICAgICBjb2xvcjogJyNmZmU4YzInLFxuICAgICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgICAgICBsaW5lU3BhY2luZzogNixcbiAgICAgICAgfSxcbiAgICAgIClcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIGNvbnN0IG1ha2VCdG4gPSAoYng6IG51bWJlciwgYnk6IG51bWJlciwgYnc6IG51bWJlciwgdGV4dDogc3RyaW5nLCBjb2xvcjogbnVtYmVyLCBjYjogKCkgPT4gdm9pZCkgPT4ge1xuICAgICAgY29uc3QgYmcgPSB0aGlzLmFkZFxuICAgICAgICAucmVjdGFuZ2xlKGJ4LCBieSwgYncsIDUwLCBjb2xvciwgMC45OClcbiAgICAgICAgLnNldFN0cm9rZVN0eWxlKDMsIDB4ZmZiZTBiKVxuICAgICAgICAuc2V0SW50ZXJhY3RpdmUoeyB1c2VIYW5kQ3Vyc29yOiB0cnVlIH0pO1xuICAgICAgY29uc3QgbGJsID0gdGhpcy5hZGRcbiAgICAgICAgLnRleHQoYngsIGJ5LCB0ZXh0LCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ0JhbmdlcnMsIEltcGFjdCwgc2Fucy1zZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcyNXB4JyxcbiAgICAgICAgICBjb2xvcjogJyNmZmY4ZTcnLFxuICAgICAgICAgIHN0cm9rZTogJyMxYTA5MDInLFxuICAgICAgICAgIHN0cm9rZVRoaWNrbmVzczogNSxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgICAgYmcub24oJ3BvaW50ZXJkb3duJywgY2IpO1xuICAgICAgcmV0dXJuIFtiZywgbGJsXTtcbiAgICB9O1xuXG4gICAgY29uc3QgYnV0dG9ucyA9IFtcbiAgICAgIC4uLm1ha2VCdG4oLTEzMCwgNDgsIDIyMCwgJ1JFTUFUQ0gnLCAweGU2Mzk0NiwgKCkgPT4ge1xuICAgICAgICBBdWRpb0N0cmwucGxheSh0aGlzLCAnc2Z4X3VpX3NlbGVjdCcsIDAuNik7XG4gICAgICAgIHRoaXMuc2NlbmUucmVzdGFydCh7IG1vZGU6IHRoaXMubW9kZSwgcDFJZDogdGhpcy5wMUlkLCBwMklkOiB0aGlzLnAySWQgfSk7XG4gICAgICB9KSxcbiAgICAgIC4uLm1ha2VCdG4oMTMwLCA0OCwgMjIwLCAnRklHSFRFUiBTRUxFQ1QnLCAweGZmN2IwMCwgKCkgPT4ge1xuICAgICAgICBBdWRpb0N0cmwucGxheSh0aGlzLCAnc2Z4X3VpX3NlbGVjdCcsIDAuNik7XG4gICAgICAgIHRoaXMuc2NlbmUuc3RhcnQoJ1NlbGVjdFNjZW5lJywgeyBtb2RlOiB0aGlzLm1vZGUgfSk7XG4gICAgICB9KSxcbiAgICAgIC4uLm1ha2VCdG4oMCwgMTE0LCAyMjAsICdNQUlOIE1FTlUnLCAweDVjMzAxOCwgKCkgPT4ge1xuICAgICAgICBBdWRpb0N0cmwucGxheSh0aGlzLCAnc2Z4X3VpX3NlbGVjdCcsIDAuNik7XG4gICAgICAgIHRoaXMuc2NlbmUuc3RhcnQoJ1RpdGxlU2NlbmUnKTtcbiAgICAgIH0pLFxuICAgIF07XG5cbiAgICBtb2RhbC5hZGQoW3BhbmVsLCB0aXRsZSwgc3VidGl0bGUsIC4uLmJ1dHRvbnNdKTtcbiAgICB0aGlzLmh1ZExheWVyLmFkZChtb2RhbCk7XG4gICAgdGhpcy5wb3N0TWF0Y2hDb250YWluZXIgPSBtb2RhbDtcbiAgICBzZXRUb3VjaEdhbWVwYWQobnVsbCk7XG4gIH1cblxuICBwcml2YXRlIHRvZ2dsZUNvbnRyb2xzT3ZlcmxheSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5jb250cm9sc0hlbHBPdmVybGF5KSB7XG4gICAgICB0aGlzLmNvbnRyb2xzSGVscE92ZXJsYXkuZGVzdHJveSgpO1xuICAgICAgdGhpcy5jb250cm9sc0hlbHBPdmVybGF5ID0gbnVsbDtcbiAgICAgIHRoaXMuaXNQYXVzZWQgPSBmYWxzZTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmlzUGF1c2VkID0gdHJ1ZTtcbiAgICBjb25zdCB3ID0gdGhpcy5zY2FsZS53aWR0aDtcbiAgICBjb25zdCBoID0gdGhpcy5zY2FsZS5oZWlnaHQ7XG4gICAgY29uc3QgbW9kYWwgPSB0aGlzLmFkZC5jb250YWluZXIodyAqIDAuNSwgaCAqIDAuNSkuc2V0RGVwdGgoODApO1xuICAgIGNvbnN0IGRpbSA9IHRoaXMuYWRkLnJlY3RhbmdsZSgwLCAwLCB3LCBoLCAweDAwMDAwMCwgMC42NSkuc2V0SW50ZXJhY3RpdmUoKTtcbiAgICBjb25zdCBib3ggPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMCwgTWF0aC5taW4oNjIwLCB3IC0gNDApLCAzNDAsIDB4MjYxMjA4LCAwLjk4KS5zZXRTdHJva2VTdHlsZSg0LCAweGZmYmUwYik7XG4gICAgY29uc3QgdGl0bGUgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgLTEzNSwgJ0NPTlRST0xTICYgU1BFQ0lBTFMnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdCYW5nZXJzLCBJbXBhY3QsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzM2cHgnLFxuICAgICAgICBjb2xvcjogJyNmZmJlMGInLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIGNvbnN0IGJvZHkgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoXG4gICAgICAgIDAsXG4gICAgICAgIC0xMCxcbiAgICAgICAgYFAxOiBBL0QgTW92ZSBcdTIwMjIgVyBKdW1wIFx1MjAyMiBTIENyb3VjaCBcdTIwMjIgSiBQdW5jaCBcdTIwMjIgSyBLaWNrIFx1MjAyMiBMIEJsb2NrIFx1MjAyMiBVL0kvTyBTcGVjaWFsc1xcbmAgK1xuICAgICAgICAgIGBQMjogQXJyb3dzIE1vdmUvSnVtcC9Dcm91Y2ggXHUyMDIyIE0gUHVuY2ggXHUyMDIyICwgS2ljayBcdTIwMjIgLiBCbG9jayBcdTIwMjIgTiAvIC8gLyBFbnRlciBTcGVjaWFsc1xcblxcbmAgK1xuICAgICAgICAgIGBDT01CTzogQ2hhaW4gUHVuY2ggKEopIC0+IEtpY2sgKEspIC0+IFNwZWNpYWwgKFUvSS9PKSFcXG5gICtcbiAgICAgICAgICBgRklOSVNIRVI6IE9uIHRoZSBmaW5hbCByb3VuZCBLTywgcHJlc3MgYW55IFNwZWNpYWwgd2hlbiBcIkZJTklTSCBUSEUgRElTSCFcIiBhcHBlYXJzIWAsXG4gICAgICAgIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnVmFyZWxhUm91bmQsIHNhbnMtc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTVweCcsXG4gICAgICAgICAgY29sb3I6ICcjZmZlOGMyJyxcbiAgICAgICAgICBhbGlnbjogJ2NlbnRlcicsXG4gICAgICAgICAgd29yZFdyYXA6IHsgd2lkdGg6IDU2MCB9LFxuICAgICAgICAgIGxpbmVTcGFjaW5nOiA4LFxuICAgICAgICB9LFxuICAgICAgKVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgY29uc3QgY2xvc2VCdG4gPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMTIyLCAnUkVTVU1FIEJSQVdMJywge1xuICAgICAgICBmb250RmFtaWx5OiAnQmFuZ2VycywgSW1wYWN0LCBzYW5zLXNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcyNnB4JyxcbiAgICAgICAgY29sb3I6ICcjZmZmOGU3JyxcbiAgICAgICAgYmFja2dyb3VuZENvbG9yOiAnI2U2Mzk0NicsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogMjQsIHk6IDggfSxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICBjbG9zZUJ0bi5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB0aGlzLnRvZ2dsZUNvbnRyb2xzT3ZlcmxheSgpKTtcbiAgICBkaW0ub24oJ3BvaW50ZXJkb3duJywgKCkgPT4gdGhpcy50b2dnbGVDb250cm9sc092ZXJsYXkoKSk7XG5cbiAgICBtb2RhbC5hZGQoW2RpbSwgYm94LCB0aXRsZSwgYm9keSwgY2xvc2VCdG5dKTtcbiAgICB0aGlzLmh1ZExheWVyLmFkZChtb2RhbCk7XG4gICAgdGhpcy5jb250cm9sc0hlbHBPdmVybGF5ID0gbW9kYWw7XG4gIH1cblxuICBwcml2YXRlIHRyaWdnZXJTcGVjaWFsRnJvbVVpKGlkeDogMCB8IDEgfCAyKTogdm9pZCB7XG4gICAgY29uc3QgaW5wID0gdGhpcy5lbXB0eUlucHV0KCk7XG4gICAgaWYgKGlkeCA9PT0gMCkgaW5wLnNwZWNpYWwxSnVzdFByZXNzZWQgPSB0cnVlO1xuICAgIGlmIChpZHggPT09IDEpIGlucC5zcGVjaWFsMkp1c3RQcmVzc2VkID0gdHJ1ZTtcbiAgICBpZiAoaWR4ID09PSAyKSBpbnAuc3BlY2lhbDNKdXN0UHJlc3NlZCA9IHRydWU7XG4gICAgdGhpcy5wMS51cGRhdGUoXG4gICAgICAwLjAxNixcbiAgICAgIGlucCxcbiAgICAgIHRoaXMucDIsXG4gICAgICB0cnVlLFxuICAgICAgKGV2KSA9PiB0aGlzLnJlc29sdmVIaXRib3goZXYpLFxuICAgICAgKHNwZWMpID0+IHRoaXMuZXhlY3V0ZVNwZWNpYWxWZngodGhpcy5wMSwgdGhpcy5wMiwgc3BlYyksXG4gICAgICAoKSA9PiBBdWRpb0N0cmwucGxheSh0aGlzLCAnc2Z4X2p1bXAnLCAwLjQ1KSxcbiAgICApO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVIVUQoKTogdm9pZCB7XG4gICAgY29uc3QgcDFSYXRpbyA9IFBoYXNlci5NYXRoLkNsYW1wKHRoaXMucDEuaHAgLyB0aGlzLnAxLm1heEhwLCAwLCAxKTtcbiAgICBjb25zdCBwMlJhdGlvID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5wMi5ocCAvIHRoaXMucDIubWF4SHAsIDAsIDEpO1xuXG4gICAgdGhpcy5wMUxhZ1JhdGlvID0gUGhhc2VyLk1hdGguTGluZWFyKHRoaXMucDFMYWdSYXRpbywgcDFSYXRpbywgMC4xKTtcbiAgICB0aGlzLnAyTGFnUmF0aW8gPSBQaGFzZXIuTWF0aC5MaW5lYXIodGhpcy5wMkxhZ1JhdGlvLCBwMlJhdGlvLCAwLjEpO1xuXG4gICAgdGhpcy5wMUhwRmlsbC5zZXRTY2FsZShwMVJhdGlvLCAxKTtcbiAgICB0aGlzLnAySHBGaWxsLnNldFNjYWxlKHAyUmF0aW8sIDEpO1xuICAgIHRoaXMucDFIcExhZy5zZXRTY2FsZSh0aGlzLnAxTGFnUmF0aW8sIDEpO1xuICAgIHRoaXMucDJIcExhZy5zZXRTY2FsZSh0aGlzLnAyTGFnUmF0aW8sIDEpO1xuXG4gICAgdGhpcy5wMUhwRmlsbC5maWxsQ29sb3IgPSBwMVJhdGlvIDwgMC4yOCA/IDB4ZTYzOTQ2IDogMHhmZmJlMGI7XG4gICAgdGhpcy5wMkhwRmlsbC5maWxsQ29sb3IgPSBwMlJhdGlvIDwgMC4yOCA/IDB4ZTYzOTQ2IDogMHhmZmJlMGI7XG5cbiAgICB0aGlzLnAxTWV0ZXJGaWxsLnNldFNjYWxlKFBoYXNlci5NYXRoLkNsYW1wKHRoaXMucDEubWV0ZXIgLyAxMDAsIDAuMDIsIDEpLCAxKTtcbiAgICB0aGlzLnAyTWV0ZXJGaWxsLnNldFNjYWxlKFBoYXNlci5NYXRoLkNsYW1wKHRoaXMucDIubWV0ZXIgLyAxMDAsIDAuMDIsIDEpLCAxKTtcblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMzsgaSsrKSB7XG4gICAgICBjb25zdCByZWFkeSA9IHRoaXMucDEubWV0ZXIgPj0gdGhpcy5wMS5kZWYuc3BlY2lhbHNbaV0uY29zdDtcbiAgICAgIHRoaXMucDFTcGVjaWFsQnRuc1tpXS5zZXRBbHBoYShyZWFkeSA/IDEgOiAwLjQ1KTtcbiAgICAgIHRoaXMucDFTcGVjaWFsQnRuc1tpXS5zZXRCYWNrZ3JvdW5kQ29sb3IocmVhZHkgPyAnI2E0MzgwYycgOiAnIzJjMTQwOCcpO1xuICAgIH1cblxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgMjsgaSsrKSB7XG4gICAgICB0aGlzLnAxUm91bmREb3RzW2ldLmZpbGxDb2xvciA9IGkgPCB0aGlzLnAxLnJvdW5kc1dvbiA/IDB4ZmZiZTBiIDogMHgzYjIwMTA7XG4gICAgICB0aGlzLnAyUm91bmREb3RzW2ldLmZpbGxDb2xvciA9IGkgPCB0aGlzLnAyLnJvdW5kc1dvbiA/IDB4ZmZiZTBiIDogMHgzYjIwMTA7XG4gICAgfVxuXG4gICAgdGhpcy50aW1lclRleHQuc2V0VGV4dChTdHJpbmcoTWF0aC5jZWlsKHRoaXMucm91bmRUaW1lcikpLnBhZFN0YXJ0KDIsICcwJykpO1xuXG4gICAgaWYgKHRoaXMucDIuY29tYm9Db3VudCA+PSAyKSB7XG4gICAgICB0aGlzLnAxQ29tYm9UZXh0LnNldFRleHQoYCR7dGhpcy5wMi5jb21ib0NvdW50fSBISVQgQ09NQk8hYCkuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5wMUNvbWJvVGV4dC5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5wMS5jb21ib0NvdW50ID49IDIpIHtcbiAgICAgIHRoaXMucDJDb21ib1RleHQuc2V0VGV4dChgJHt0aGlzLnAxLmNvbWJvQ291bnR9IEhJVCBDT01CTyFgKS5zZXRWaXNpYmxlKHRydWUpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnAyQ29tYm9UZXh0LnNldFZpc2libGUoZmFsc2UpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgcmVhZFAxSW5wdXQoKTogRmlnaHRlcklucHV0IHtcbiAgICBjb25zdCBwdW5jaERvd24gPSB0aGlzLmtleXMuSi5pc0Rvd247XG4gICAgY29uc3Qga2lja0Rvd24gPSB0aGlzLmtleXMuSy5pc0Rvd247XG4gICAgY29uc3QgczFEb3duID0gdGhpcy5rZXlzLlUuaXNEb3duO1xuICAgIGNvbnN0IHMyRG93biA9IHRoaXMua2V5cy5JLmlzRG93bjtcbiAgICBjb25zdCBzM0Rvd24gPSB0aGlzLmtleXMuTy5pc0Rvd247XG5cbiAgICAvLyBBbHNvIHBvbGwgc3RhbmRhcmQgaGFyZHdhcmUgR2FtZXBhZCAjMCBpZiBjb25uZWN0ZWRcbiAgICBjb25zdCBwYWQgPSBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHM/LigpPy5bMF07XG4gICAgY29uc3QgZ3BMZWZ0ID0gcGFkID8gcGFkLmF4ZXNbMF0gPCAtMC4zNSB8fCBwYWQuYnV0dG9uc1sxNF0/LnByZXNzZWQgOiBmYWxzZTtcbiAgICBjb25zdCBncFJpZ2h0ID0gcGFkID8gcGFkLmF4ZXNbMF0gPiAwLjM1IHx8IHBhZC5idXR0b25zWzE1XT8ucHJlc3NlZCA6IGZhbHNlO1xuICAgIGNvbnN0IGdwVXAgPSBwYWQgPyBwYWQuYXhlc1sxXSA8IC0wLjQ1IHx8IHBhZC5idXR0b25zWzEyXT8ucHJlc3NlZCA6IGZhbHNlO1xuICAgIGNvbnN0IGdwRG93biA9IHBhZCA/IHBhZC5heGVzWzFdID4gMC40NSB8fCBwYWQuYnV0dG9uc1sxM10/LnByZXNzZWQgOiBmYWxzZTtcbiAgICBjb25zdCBncEJsb2NrID0gcGFkID8gQm9vbGVhbihwYWQuYnV0dG9uc1s0XT8ucHJlc3NlZCB8fCBwYWQuYnV0dG9uc1s1XT8ucHJlc3NlZCkgOiBmYWxzZTtcblxuICAgIGNvbnN0IGlucHV0OiBGaWdodGVySW5wdXQgPSB7XG4gICAgICBsZWZ0OiB0aGlzLmtleXMuQS5pc0Rvd24gfHwgZ3BMZWZ0LFxuICAgICAgcmlnaHQ6IHRoaXMua2V5cy5ELmlzRG93biB8fCBncFJpZ2h0LFxuICAgICAgdXA6IHRoaXMua2V5cy5XLmlzRG93biB8fCBncFVwLFxuICAgICAgZG93bjogdGhpcy5rZXlzLlMuaXNEb3duIHx8IGdwRG93bixcbiAgICAgIGJsb2NrOiB0aGlzLmtleXMuTC5pc0Rvd24gfHwgZ3BCbG9jayxcbiAgICAgIHB1bmNoSnVzdFByZXNzZWQ6IHB1bmNoRG93biAmJiAhdGhpcy5wMVByZXYucHVuY2gsXG4gICAgICBraWNrSnVzdFByZXNzZWQ6IGtpY2tEb3duICYmICF0aGlzLnAxUHJldi5raWNrLFxuICAgICAgc3BlY2lhbDFKdXN0UHJlc3NlZDogczFEb3duICYmICF0aGlzLnAxUHJldi5zMSxcbiAgICAgIHNwZWNpYWwySnVzdFByZXNzZWQ6IHMyRG93biAmJiAhdGhpcy5wMVByZXYuczIsXG4gICAgICBzcGVjaWFsM0p1c3RQcmVzc2VkOiBzM0Rvd24gJiYgIXRoaXMucDFQcmV2LnMzLFxuICAgIH07XG5cbiAgICB0aGlzLnAxUHJldiA9IHsgcHVuY2g6IHB1bmNoRG93biwga2ljazoga2lja0Rvd24sIHMxOiBzMURvd24sIHMyOiBzMkRvd24sIHMzOiBzM0Rvd24gfTtcbiAgICByZXR1cm4gaW5wdXQ7XG4gIH1cblxuICBwcml2YXRlIHJlYWRQMklucHV0KCk6IEZpZ2h0ZXJJbnB1dCB7XG4gICAgY29uc3QgcHVuY2hEb3duID0gdGhpcy5rZXlzLk0uaXNEb3duO1xuICAgIGNvbnN0IGtpY2tEb3duID0gdGhpcy5rZXlzLkNPTU1BLmlzRG93bjtcbiAgICBjb25zdCBzMURvd24gPSB0aGlzLmtleXMuTi5pc0Rvd247XG4gICAgY29uc3QgczJEb3duID0gdGhpcy5rZXlzLlNMQVNILmlzRG93bjtcbiAgICBjb25zdCBzM0Rvd24gPSB0aGlzLmtleXMuRU5URVIuaXNEb3duO1xuXG4gICAgY29uc3QgaW5wdXQ6IEZpZ2h0ZXJJbnB1dCA9IHtcbiAgICAgIGxlZnQ6IHRoaXMua2V5cy5MRUZULmlzRG93bixcbiAgICAgIHJpZ2h0OiB0aGlzLmtleXMuUklHSFQuaXNEb3duLFxuICAgICAgdXA6IHRoaXMua2V5cy5VUC5pc0Rvd24sXG4gICAgICBkb3duOiB0aGlzLmtleXMuRE9XTi5pc0Rvd24sXG4gICAgICBibG9jazogdGhpcy5rZXlzLlBFUklPRC5pc0Rvd24sXG4gICAgICBwdW5jaEp1c3RQcmVzc2VkOiBwdW5jaERvd24gJiYgIXRoaXMucDJQcmV2LnB1bmNoLFxuICAgICAga2lja0p1c3RQcmVzc2VkOiBraWNrRG93biAmJiAhdGhpcy5wMlByZXYua2ljayxcbiAgICAgIHNwZWNpYWwxSnVzdFByZXNzZWQ6IHMxRG93biAmJiAhdGhpcy5wMlByZXYuczEsXG4gICAgICBzcGVjaWFsMkp1c3RQcmVzc2VkOiBzMkRvd24gJiYgIXRoaXMucDJQcmV2LnMyLFxuICAgICAgc3BlY2lhbDNKdXN0UHJlc3NlZDogczNEb3duICYmICF0aGlzLnAyUHJldi5zMyxcbiAgICB9O1xuXG4gICAgdGhpcy5wMlByZXYgPSB7IHB1bmNoOiBwdW5jaERvd24sIGtpY2s6IGtpY2tEb3duLCBzMTogczFEb3duLCBzMjogczJEb3duLCBzMzogczNEb3duIH07XG4gICAgcmV0dXJuIGlucHV0O1xuICB9XG5cbiAgcHJpdmF0ZSBjb21wdXRlQWlJbnB1dChkdDogbnVtYmVyKTogRmlnaHRlcklucHV0IHtcbiAgICBjb25zdCBpbnAgPSB0aGlzLmVtcHR5SW5wdXQoKTtcbiAgICBjb25zdCBkaXN0ID0gTWF0aC5hYnModGhpcy5wMi54IC0gdGhpcy5wMS54KTtcbiAgICBjb25zdCB0b1BsYXllciA9IHRoaXMucDEueCA+PSB0aGlzLnAyLnggPyAxIDogLTE7XG5cbiAgICB0aGlzLmFpVGhpbmtUaW1lciAtPSBkdDtcbiAgICBpZiAodGhpcy5haVRoaW5rVGltZXIgPD0gMCkge1xuICAgICAgdGhpcy5haVRoaW5rVGltZXIgPSBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMC4xOCwgMC4zOCk7XG4gICAgICBjb25zdCBwMUF0dGFja2luZyA9XG4gICAgICAgIHRoaXMucDEuc3RhdGUgPT09ICdwdW5jaCcgfHwgdGhpcy5wMS5zdGF0ZSA9PT0gJ2tpY2snIHx8IHRoaXMucDEuc3RhdGUgPT09ICdzcGVjaWFsJztcblxuICAgICAgaWYgKHAxQXR0YWNraW5nICYmIGRpc3QgPCAxNzAgJiYgTWF0aC5yYW5kb20oKSA8IDAuNDUpIHtcbiAgICAgICAgdGhpcy5haVBsYW4gPSAnYmxvY2snO1xuICAgICAgfSBlbHNlIGlmIChkaXN0ID4gMTQ1KSB7XG4gICAgICAgIHRoaXMuYWlQbGFuID0gTWF0aC5yYW5kb20oKSA8IDAuMTQgPyAnanVtcCcgOiAnYXBwcm9hY2gnO1xuICAgICAgfSBlbHNlIGlmIChkaXN0IDwgMTM1KSB7XG4gICAgICAgIHRoaXMuYWlQbGFuID0gTWF0aC5yYW5kb20oKSA8IDAuMiA/ICdyZXRyZWF0JyA6ICdhdHRhY2snO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5haVBsYW4gPSAnYXBwcm9hY2gnO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmICh0aGlzLmFpUGxhbiA9PT0gJ2FwcHJvYWNoJykge1xuICAgICAgaWYgKHRvUGxheWVyID4gMCkgaW5wLnJpZ2h0ID0gdHJ1ZTtcbiAgICAgIGVsc2UgaW5wLmxlZnQgPSB0cnVlO1xuICAgICAgaWYgKGRpc3QgPiAyMjAgJiYgdGhpcy5wMi5tZXRlciA+PSAyNSAmJiBNYXRoLnJhbmRvbSgpIDwgMC4wNCkge1xuICAgICAgICBpbnAuc3BlY2lhbDFKdXN0UHJlc3NlZCA9IHRydWU7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0aGlzLmFpUGxhbiA9PT0gJ3JldHJlYXQnKSB7XG4gICAgICBpZiAodG9QbGF5ZXIgPiAwKSBpbnAubGVmdCA9IHRydWU7XG4gICAgICBlbHNlIGlucC5yaWdodCA9IHRydWU7XG4gICAgfSBlbHNlIGlmICh0aGlzLmFpUGxhbiA9PT0gJ2Jsb2NrJykge1xuICAgICAgaW5wLmJsb2NrID0gdHJ1ZTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuYWlQbGFuID09PSAnanVtcCcpIHtcbiAgICAgIGlucC51cCA9IHRydWU7XG4gICAgICBpZiAodG9QbGF5ZXIgPiAwKSBpbnAucmlnaHQgPSB0cnVlO1xuICAgICAgZWxzZSBpbnAubGVmdCA9IHRydWU7XG4gICAgfSBlbHNlIGlmICh0aGlzLmFpUGxhbiA9PT0gJ2F0dGFjaycpIHtcbiAgICAgIGNvbnN0IHIgPSBNYXRoLnJhbmRvbSgpO1xuICAgICAgaWYgKHRoaXMucDIubWV0ZXIgPj0gNjUgJiYgciA8IDAuMDgpIHtcbiAgICAgICAgaW5wLnNwZWNpYWwzSnVzdFByZXNzZWQgPSB0cnVlO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLnAyLm1ldGVyID49IDQwICYmIHIgPCAwLjE2KSB7XG4gICAgICAgIGlucC5zcGVjaWFsMkp1c3RQcmVzc2VkID0gdHJ1ZTtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5wMi5tZXRlciA+PSAyNSAmJiByIDwgMC4yNSkge1xuICAgICAgICBpbnAuc3BlY2lhbDFKdXN0UHJlc3NlZCA9IHRydWU7XG4gICAgICB9IGVsc2UgaWYgKHIgPCAwLjU1KSB7XG4gICAgICAgIGlucC5wdW5jaEp1c3RQcmVzc2VkID0gdHJ1ZTtcbiAgICAgIH0gZWxzZSBpZiAociA8IDAuODUpIHtcbiAgICAgICAgaW5wLmtpY2tKdXN0UHJlc3NlZCA9IHRydWU7XG4gICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIGlucDtcbiAgfVxuXG4gIHByaXZhdGUgZW1wdHlJbnB1dCgpOiBGaWdodGVySW5wdXQge1xuICAgIHJldHVybiB7XG4gICAgICBsZWZ0OiBmYWxzZSxcbiAgICAgIHJpZ2h0OiBmYWxzZSxcbiAgICAgIHVwOiBmYWxzZSxcbiAgICAgIGRvd246IGZhbHNlLFxuICAgICAgYmxvY2s6IGZhbHNlLFxuICAgICAgcHVuY2hKdXN0UHJlc3NlZDogZmFsc2UsXG4gICAgICBraWNrSnVzdFByZXNzZWQ6IGZhbHNlLFxuICAgICAgc3BlY2lhbDFKdXN0UHJlc3NlZDogZmFsc2UsXG4gICAgICBzcGVjaWFsMkp1c3RQcmVzc2VkOiBmYWxzZSxcbiAgICAgIHNwZWNpYWwzSnVzdFByZXNzZWQ6IGZhbHNlLFxuICAgIH07XG4gIH1cblxuICBwcml2YXRlIHNwYXduU3BhcmtzKHg6IG51bWJlciwgeTogbnVtYmVyLCBjb2xvcjogbnVtYmVyLCBjb3VudDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZW1pdHRlciA9IHRoaXMuYWRkLnBhcnRpY2xlcyh4LCB5LCAnc3BhcmtfZG90Jywge1xuICAgICAgc3BlZWQ6IHsgbWluOiAxNDAsIG1heDogMzkwIH0sXG4gICAgICBzY2FsZTogeyBzdGFydDogMC41NSwgZW5kOiAwIH0sXG4gICAgICB0aW50OiBjb2xvcixcbiAgICAgIGxpZmVzcGFuOiAyODAsXG4gICAgICBibGVuZE1vZGU6ICdBREQnLFxuICAgICAgZW1pdHRpbmc6IGZhbHNlLFxuICAgIH0pO1xuICAgIHRoaXMud29ybGRMYXllci5hZGQoZW1pdHRlcik7XG4gICAgZW1pdHRlci5leHBsb2RlKGNvdW50KTtcbiAgICB0aGlzLnRpbWUuZGVsYXllZENhbGwoMzUwLCAoKSA9PiBlbWl0dGVyLmRlc3Ryb3koKSk7XG4gIH1cblxuICBwcml2YXRlIHNwYXduR3JlYXNlU3BsYXNoKHg6IG51bWJlciwgeTogbnVtYmVyLCBjb3VudDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZW1pdHRlciA9IHRoaXMuYWRkLnBhcnRpY2xlcyh4LCB5LCAnZ3JlYXNlX2Ryb3AnLCB7XG4gICAgICBzcGVlZDogeyBtaW46IDExMCwgbWF4OiAzMDAgfSxcbiAgICAgIGFuZ2xlOiB7IG1pbjogMjAwLCBtYXg6IDM0MCB9LFxuICAgICAgZ3Jhdml0eVk6IDY1MCxcbiAgICAgIHNjYWxlOiB7IHN0YXJ0OiAwLjY1LCBlbmQ6IDAuMTUgfSxcbiAgICAgIGxpZmVzcGFuOiA0ODAsXG4gICAgICBlbWl0dGluZzogZmFsc2UsXG4gICAgfSk7XG4gICAgdGhpcy53b3JsZExheWVyLmFkZChlbWl0dGVyKTtcbiAgICBlbWl0dGVyLmV4cGxvZGUoY291bnQpO1xuICAgIHRoaXMudGltZS5kZWxheWVkQ2FsbCg1NDAsICgpID0+IGVtaXR0ZXIuZGVzdHJveSgpKTtcbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25TdGVhbUJ1cnN0KHg6IG51bWJlciwgeTogbnVtYmVyLCBjb3VudDogbnVtYmVyKTogdm9pZCB7XG4gICAgY29uc3QgZW1pdHRlciA9IHRoaXMuYWRkLnBhcnRpY2xlcyh4LCB5LCAnc3RlYW1fcHVmZicsIHtcbiAgICAgIHNwZWVkOiB7IG1pbjogNjAsIG1heDogMjAwIH0sXG4gICAgICBzY2FsZTogeyBzdGFydDogMC41LCBlbmQ6IDEuNiB9LFxuICAgICAgYWxwaGE6IHsgc3RhcnQ6IDAuNjUsIGVuZDogMCB9LFxuICAgICAgbGlmZXNwYW46IDUyMCxcbiAgICAgIGVtaXR0aW5nOiBmYWxzZSxcbiAgICB9KTtcbiAgICB0aGlzLndvcmxkTGF5ZXIuYWRkKGVtaXR0ZXIpO1xuICAgIGVtaXR0ZXIuZXhwbG9kZShjb3VudCk7XG4gICAgdGhpcy50aW1lLmRlbGF5ZWRDYWxsKDYwMCwgKCkgPT4gZW1pdHRlci5kZXN0cm95KCkpO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkZsb2F0aW5nTGFiZWwoeDogbnVtYmVyLCB5OiBudW1iZXIsIHRleHQ6IHN0cmluZywgY29sb3I6IHN0cmluZyk6IHZvaWQge1xuICAgIGNvbnN0IGxibCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCh4LCB5LCB0ZXh0LCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdCYW5nZXJzLCBJbXBhY3QsIHNhbnMtc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzI2cHgnLFxuICAgICAgICBjb2xvcixcbiAgICAgICAgc3Ryb2tlOiAnIzFhMDkwMicsXG4gICAgICAgIHN0cm9rZVRoaWNrbmVzczogNixcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgdGhpcy53b3JsZExheWVyLmFkZChsYmwpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBsYmwsXG4gICAgICB5OiB5IC0gNDgsXG4gICAgICBhbHBoYTogMCxcbiAgICAgIGR1cmF0aW9uOiA1ODAsXG4gICAgICBlYXNlOiAnQ3ViaWMuZWFzZU91dCcsXG4gICAgICBvbkNvbXBsZXRlOiAoKSA9PiBsYmwuZGVzdHJveSgpLFxuICAgIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jRGVidWdIYW5kbGUoKTogdm9pZCB7XG4gICAgY29uc3Qgc2NyZWVuID0gdGhpcy5waGFzZSA9PT0gJ21hdGNoX292ZXInID8gJ2dhbWVvdmVyJyA6ICdwbGF5aW5nJztcbiAgICB3aW5kb3cuZ2FtZSA9IHtcbiAgICAgIHN0YXRlOiB7XG4gICAgICAgIHNjcmVlbixcbiAgICAgICAgbW9kZTogdGhpcy5tb2RlLFxuICAgICAgICByb3VuZDogdGhpcy5yb3VuZCxcbiAgICAgICAgdGltZXI6IE1hdGguY2VpbCh0aGlzLnJvdW5kVGltZXIpLFxuICAgICAgICBwaGFzZTogdGhpcy5waGFzZSxcbiAgICAgICAgc2NvcmU6IHRoaXMuc2NvcmUsXG4gICAgICAgIGxpdmVzOiBNYXRoLm1heCgwLCAyIC0gdGhpcy5wMi5yb3VuZHNXb24pLFxuICAgICAgICBmaW5pc2hlcldpbmRvdzogdGhpcy5waGFzZSA9PT0gJ2ZpbmlzaGVyX3dpbmRvdycsXG4gICAgICAgIHdpbm5lcjogdGhpcy53aW5uZXJTbG90LFxuICAgICAgICBwbGF5ZXI6IHRoaXMucDEudG9EZWJ1Z1N0YXRlKCksXG4gICAgICAgIG9wcG9uZW50OiB0aGlzLnAyLnRvRGVidWdTdGF0ZSgpLFxuICAgICAgfSxcbiAgICAgIHNpbTogKHNlY29uZHM6IG51bWJlcikgPT4ge1xuICAgICAgICBjb25zdCBzdGVwcyA9IE1hdGgubWF4KDEsIE1hdGgucm91bmQoc2Vjb25kcyAvIDAuMDE2KSk7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oMC4wMTYpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMudXBkYXRlSFVEKCk7XG4gICAgICAgIHRoaXMuc3luY0RlYnVnSGFuZGxlKCk7XG4gICAgICB9LFxuICAgICAgcGF1c2U6ICgpID0+IHtcbiAgICAgICAgdGhpcy5pc1BhdXNlZCA9IHRydWU7XG4gICAgICB9LFxuICAgICAgcmVzdW1lOiAoKSA9PiB7XG4gICAgICAgIHRoaXMuaXNQYXVzZWQgPSBmYWxzZTtcbiAgICAgIH0sXG4gICAgICBzZXRQbGF5ZXJIcDogKHdobzogJ3AxJyB8ICdwMicsIGhwOiBudW1iZXIpID0+IHtcbiAgICAgICAgY29uc3QgZiA9IHdobyA9PT0gJ3AxJyA/IHRoaXMucDEgOiB0aGlzLnAyO1xuICAgICAgICBmLmhwID0gUGhhc2VyLk1hdGguQ2xhbXAoaHAsIDAsIGYubWF4SHApO1xuICAgICAgfSxcbiAgICAgIHNldFBsYXllck1ldGVyOiAod2hvOiAncDEnIHwgJ3AyJywgbWV0ZXI6IG51bWJlcikgPT4ge1xuICAgICAgICBjb25zdCBmID0gd2hvID09PSAncDEnID8gdGhpcy5wMSA6IHRoaXMucDI7XG4gICAgICAgIGYubWV0ZXIgPSBQaGFzZXIuTWF0aC5DbGFtcChtZXRlciwgMCwgMTAwKTtcbiAgICAgIH0sXG4gICAgfTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB0eXBlIHsgRmlnaHRlckRlZiwgRmlnaHRlckRlYnVnU3RhdGUsIFNwZWNpYWxNb3ZlRGVmIH0gZnJvbSAnLi90eXBlcyc7XG5cbmV4cG9ydCB0eXBlIEZpZ2h0ZXJTdGF0ZSA9XG4gIHwgJ2lkbGUnXG4gIHwgJ3dhbGsnXG4gIHwgJ2p1bXAnXG4gIHwgJ2Nyb3VjaCdcbiAgfCAnYmxvY2snXG4gIHwgJ3B1bmNoJ1xuICB8ICdraWNrJ1xuICB8ICdzcGVjaWFsJ1xuICB8ICdoaXRzdHVuJ1xuICB8ICdrbm9ja2Rvd24nXG4gIHwgJ3ZpY3RvcnknXG4gIHwgJ2Rpenp5J1xuICB8ICdmaW5pc2hlZCc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgRmlnaHRlcklucHV0IHtcbiAgbGVmdDogYm9vbGVhbjtcbiAgcmlnaHQ6IGJvb2xlYW47XG4gIHVwOiBib29sZWFuO1xuICBkb3duOiBib29sZWFuO1xuICBibG9jazogYm9vbGVhbjtcbiAgcHVuY2hKdXN0UHJlc3NlZDogYm9vbGVhbjtcbiAga2lja0p1c3RQcmVzc2VkOiBib29sZWFuO1xuICBzcGVjaWFsMUp1c3RQcmVzc2VkOiBib29sZWFuO1xuICBzcGVjaWFsMkp1c3RQcmVzc2VkOiBib29sZWFuO1xuICBzcGVjaWFsM0p1c3RQcmVzc2VkOiBib29sZWFuO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIEhpdGJveEV2ZW50IHtcbiAgYXR0YWNrZXJTbG90OiAncDEnIHwgJ3AyJztcbiAgZGFtYWdlOiBudW1iZXI7XG4gIGtub2NrYmFja1g6IG51bWJlcjtcbiAga25vY2tiYWNrWTogbnVtYmVyO1xuICBoaXRzdHVuTXM6IG51bWJlcjtcbiAgcmFuZ2U6IG51bWJlcjtcbiAgaXNIZWF2eTogYm9vbGVhbjtcbiAgaXNTcGVjaWFsOiBib29sZWFuO1xuICBjb2xvcjogbnVtYmVyO1xuICBsYWJlbDogc3RyaW5nO1xufVxuXG5leHBvcnQgY29uc3QgV09STERfVyA9IDEyODA7XG5leHBvcnQgY29uc3QgV09STERfSCA9IDcyMDtcbmV4cG9ydCBjb25zdCBGTE9PUl9ZID0gNjE4O1xuZXhwb3J0IGNvbnN0IEFSRU5BX0xFRlQgPSA5NTtcbmV4cG9ydCBjb25zdCBBUkVOQV9SSUdIVCA9IDExODU7XG5leHBvcnQgY29uc3QgR1JBVklUWSA9IDE2NTA7XG5cbmNvbnN0IE1PVkVfQ0VMTF9IID0gMzAwOyAvLyBub3JtYWxpemVkIGludGVybmFsIGJvZHkgaGVpZ2h0IGluc2lkZSA1MTJ4NTEyIGZyYW1lc1xuXG5leHBvcnQgY2xhc3MgRmlnaHRlciB7XG4gIHB1YmxpYyByZWFkb25seSBzbG90OiAncDEnIHwgJ3AyJztcbiAgcHVibGljIHJlYWRvbmx5IGRlZjogRmlnaHRlckRlZjtcbiAgcHVibGljIHJlYWRvbmx5IHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgcHVibGljIHJlYWRvbmx5IHNoYWRvdzogUGhhc2VyLkdhbWVPYmplY3RzLkVsbGlwc2U7XG5cbiAgcHVibGljIHg6IG51bWJlcjtcbiAgcHVibGljIHk6IG51bWJlcjtcbiAgcHVibGljIHZ4ID0gMDtcbiAgcHVibGljIHZ5ID0gMDtcbiAgcHVibGljIGZhY2luZzogMSB8IC0xO1xuXG4gIHB1YmxpYyBocDogbnVtYmVyO1xuICBwdWJsaWMgbWF4SHA6IG51bWJlcjtcbiAgcHVibGljIG1ldGVyID0gMzA7XG4gIHB1YmxpYyByb3VuZHNXb24gPSAwO1xuXG4gIHB1YmxpYyBzdGF0ZTogRmlnaHRlclN0YXRlID0gJ2lkbGUnO1xuICBwdWJsaWMgc3RhdGVUaW1lciA9IDA7XG4gIHB1YmxpYyBzdHVuVGltZXIgPSAwO1xuICBwdWJsaWMgY29tYm9Db3VudCA9IDA7XG4gIHB1YmxpYyBjb21ib1Jlc2V0VGltZXIgPSAwO1xuICBwdWJsaWMgYmxvY2tpbmcgPSBmYWxzZTtcbiAgcHVibGljIGdyb3VuZGVkID0gdHJ1ZTtcblxuICBwdWJsaWMgY3VycmVudFNwZWNpYWw6IFNwZWNpYWxNb3ZlRGVmIHwgbnVsbCA9IG51bGw7XG4gIHB1YmxpYyBhdHRhY2tIYXNIaXQgPSBmYWxzZTtcbiAgcHVibGljIGF0dGFja0NhbkNhbmNlbCA9IGZhbHNlO1xuICBwdWJsaWMgcXVldWVkRm9sbG93dXA6ICdraWNrJyB8IDAgfCAxIHwgMiB8IG51bGwgPSBudWxsO1xuICBwdWJsaWMgbXVsdGlIaXRTdGFnZSA9IDA7XG4gIHB1YmxpYyBhcm1vcmVkID0gZmFsc2U7XG5cbiAgcHJpdmF0ZSBiYXNlU2NhbGU6IG51bWJlcjtcbiAgcHJpdmF0ZSB5VmlzdWFsT2Zmc2V0ID0gMDtcbiAgcHJpdmF0ZSBmbGFzaFRpbWVyID0gMDtcbiAgcHJpdmF0ZSBibG9ja0hlbGQgPSBmYWxzZTtcblxuICBjb25zdHJ1Y3RvcihcbiAgICBzY2VuZTogUGhhc2VyLlNjZW5lLFxuICAgIHBhcmVudENvbnRhaW5lcjogUGhhc2VyLkdhbWVPYmplY3RzLkNvbnRhaW5lcixcbiAgICBzbG90OiAncDEnIHwgJ3AyJyxcbiAgICBkZWY6IEZpZ2h0ZXJEZWYsXG4gICAgc3RhcnRYOiBudW1iZXIsXG4gICkge1xuICAgIHRoaXMuc2xvdCA9IHNsb3Q7XG4gICAgdGhpcy5kZWYgPSBkZWY7XG4gICAgdGhpcy54ID0gc3RhcnRYO1xuICAgIHRoaXMueSA9IEZMT09SX1k7XG4gICAgdGhpcy5mYWNpbmcgPSBzbG90ID09PSAncDEnID8gMSA6IC0xO1xuICAgIHRoaXMuaHAgPSBkZWYubWF4SHA7XG4gICAgdGhpcy5tYXhIcCA9IGRlZi5tYXhIcDtcbiAgICB0aGlzLmJhc2VTY2FsZSA9IGRlZi50YXJnZXRIZWlnaHRQeCAvIE1PVkVfQ0VMTF9IO1xuXG4gICAgLy8gUHVycGxlIE1hamVzdHkncyBtb3ZlIHNoZWV0IHNpdHMgaGlnaGVyIGluIHRoZSA1MTJweCBjZWxsICgxMjdweCBib3R0b20gbWFyZ2luKVxuICAgIGlmIChkZWYuaWQgPT09ICdwdXJwbGVfbWFqZXN0eScpIHtcbiAgICAgIHRoaXMueVZpc3VhbE9mZnNldCA9IDgyO1xuICAgIH1cblxuICAgIHRoaXMuc2hhZG93ID0gc2NlbmUuYWRkLmVsbGlwc2UodGhpcy54LCBGTE9PUl9ZICsgNCwgZGVmLmNvbGxpZGVyVyAqIDEuMTUsIDIyLCAweDA5MDMwMCwgMC40NSk7XG4gICAgdGhpcy5zcHJpdGUgPSBzY2VuZS5hZGRcbiAgICAgIC5zcHJpdGUodGhpcy54LCB0aGlzLnkgKyB0aGlzLnlWaXN1YWxPZmZzZXQsIGRlZi5tb3ZlQW5pbUtleSwgMClcbiAgICAgIC5zZXRPcmlnaW4oMC41LCAxKVxuICAgICAgLnNldFNjYWxlKHRoaXMuYmFzZVNjYWxlKVxuICAgICAgLnNldEZsaXBYKHRoaXMuZmFjaW5nID09PSAtMSk7XG5cbiAgICBwYXJlbnRDb250YWluZXIuYWRkKFt0aGlzLnNoYWRvdywgdGhpcy5zcHJpdGVdKTtcbiAgICB0aGlzLnNwcml0ZS5wbGF5KGAke2RlZi5pZH1faWRsZWApO1xuICB9XG5cbiAgcHVibGljIHJlc2V0Rm9yUm91bmQoc3RhcnRYOiBudW1iZXIpOiB2b2lkIHtcbiAgICB0aGlzLnggPSBzdGFydFg7XG4gICAgdGhpcy55ID0gRkxPT1JfWTtcbiAgICB0aGlzLnZ4ID0gMDtcbiAgICB0aGlzLnZ5ID0gMDtcbiAgICB0aGlzLmZhY2luZyA9IHRoaXMuc2xvdCA9PT0gJ3AxJyA/IDEgOiAtMTtcbiAgICB0aGlzLmhwID0gdGhpcy5tYXhIcDtcbiAgICB0aGlzLm1ldGVyID0gTWF0aC5tYXgodGhpcy5tZXRlciwgMzApO1xuICAgIHRoaXMuc3RhdGUgPSAnaWRsZSc7XG4gICAgdGhpcy5zdGF0ZVRpbWVyID0gMDtcbiAgICB0aGlzLnN0dW5UaW1lciA9IDA7XG4gICAgdGhpcy5jb21ib0NvdW50ID0gMDtcbiAgICB0aGlzLmNvbWJvUmVzZXRUaW1lciA9IDA7XG4gICAgdGhpcy5ibG9ja2luZyA9IGZhbHNlO1xuICAgIHRoaXMuZ3JvdW5kZWQgPSB0cnVlO1xuICAgIHRoaXMuY3VycmVudFNwZWNpYWwgPSBudWxsO1xuICAgIHRoaXMuYXR0YWNrSGFzSGl0ID0gZmFsc2U7XG4gICAgdGhpcy5hdHRhY2tDYW5DYW5jZWwgPSBmYWxzZTtcbiAgICB0aGlzLnF1ZXVlZEZvbGxvd3VwID0gbnVsbDtcbiAgICB0aGlzLm11bHRpSGl0U3RhZ2UgPSAwO1xuICAgIHRoaXMuYXJtb3JlZCA9IGZhbHNlO1xuICAgIHRoaXMuZmxhc2hUaW1lciA9IDA7XG4gICAgdGhpcy5zcHJpdGUuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICB0aGlzLnNwcml0ZS5jbGVhclRpbnQoKS5zZXRUaW50TW9kZShQaGFzZXIuVGludE1vZGVzLk1VTFRJUExZKTtcbiAgICB0aGlzLnNwcml0ZS5zZXRTY2FsZSh0aGlzLmJhc2VTY2FsZSk7XG4gICAgdGhpcy5zcHJpdGUuc2V0QW5nbGUoMCk7XG4gICAgdGhpcy5zcHJpdGUuc2V0QWxwaGEoMSk7XG4gICAgdGhpcy5zcHJpdGUucGxheShgJHt0aGlzLmRlZi5pZH1faWRsZWAsIHRydWUpO1xuICAgIHRoaXMuc3luY1Zpc3VhbHMoKTtcbiAgfVxuXG4gIHB1YmxpYyBpc0J1c3koKTogYm9vbGVhbiB7XG4gICAgcmV0dXJuIChcbiAgICAgIHRoaXMuc3RhdGUgPT09ICdwdW5jaCcgfHxcbiAgICAgIHRoaXMuc3RhdGUgPT09ICdraWNrJyB8fFxuICAgICAgdGhpcy5zdGF0ZSA9PT0gJ3NwZWNpYWwnIHx8XG4gICAgICB0aGlzLnN0YXRlID09PSAnaGl0c3R1bicgfHxcbiAgICAgIHRoaXMuc3RhdGUgPT09ICdrbm9ja2Rvd24nIHx8XG4gICAgICB0aGlzLnN0YXRlID09PSAnZGl6enknIHx8XG4gICAgICB0aGlzLnN0YXRlID09PSAnZmluaXNoZWQnIHx8XG4gICAgICB0aGlzLnN0YXRlID09PSAndmljdG9yeSdcbiAgICApO1xuICB9XG5cbiAgcHVibGljIHVwZGF0ZShcbiAgICBkdDogbnVtYmVyLFxuICAgIGlucHV0OiBGaWdodGVySW5wdXQsXG4gICAgb3Bwb25lbnQ6IEZpZ2h0ZXIsXG4gICAgY2FuQWN0OiBib29sZWFuLFxuICAgIG9uQXR0YWNrQWN0aXZlOiAoZXY6IEhpdGJveEV2ZW50KSA9PiB2b2lkLFxuICAgIG9uU3BlY2lhbEV4ZWN1dGU6IChzcGVjOiBTcGVjaWFsTW92ZURlZikgPT4gdm9pZCxcbiAgICBvbkp1bXBTZng6ICgpID0+IHZvaWQsXG4gICk6IHZvaWQge1xuICAgIC8vIFBhc3NpdmUgc2xpZ2h0IG1ldGVyIHRyaWNrbGVcbiAgICBpZiAoY2FuQWN0ICYmIHRoaXMuc3RhdGUgIT09ICdrbm9ja2Rvd24nICYmIHRoaXMuc3RhdGUgIT09ICdkaXp6eScgJiYgdGhpcy5zdGF0ZSAhPT0gJ2ZpbmlzaGVkJykge1xuICAgICAgdGhpcy5tZXRlciA9IE1hdGgubWluKDEwMCwgdGhpcy5tZXRlciArIGR0ICogMi40KTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5jb21ib1Jlc2V0VGltZXIgPiAwKSB7XG4gICAgICB0aGlzLmNvbWJvUmVzZXRUaW1lciAtPSBkdDtcbiAgICAgIGlmICh0aGlzLmNvbWJvUmVzZXRUaW1lciA8PSAwICYmIHRoaXMuc3RhdGUgIT09ICdoaXRzdHVuJykge1xuICAgICAgICB0aGlzLmNvbWJvQ291bnQgPSAwO1xuICAgICAgfVxuICAgIH1cblxuICAgIGlmICh0aGlzLmZsYXNoVGltZXIgPiAwKSB7XG4gICAgICB0aGlzLmZsYXNoVGltZXIgLT0gZHQ7XG4gICAgICBpZiAodGhpcy5mbGFzaFRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5zcHJpdGUuY2xlYXJUaW50KCkuc2V0VGludE1vZGUoUGhhc2VyLlRpbnRNb2Rlcy5NVUxUSVBMWSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gRmFjZSBvcHBvbmVudCBhdXRvbWF0aWNhbGx5IHdoZW4gaWRsZS93YWxraW5nL2Nyb3VjaGluZy9ibG9ja2luZyBvbiBncm91bmRcbiAgICBpZiAoXG4gICAgICB0aGlzLmdyb3VuZGVkICYmXG4gICAgICAodGhpcy5zdGF0ZSA9PT0gJ2lkbGUnIHx8IHRoaXMuc3RhdGUgPT09ICd3YWxrJyB8fCB0aGlzLnN0YXRlID09PSAnY3JvdWNoJyB8fCB0aGlzLnN0YXRlID09PSAnYmxvY2snKVxuICAgICkge1xuICAgICAgaWYgKE1hdGguYWJzKG9wcG9uZW50LnggLSB0aGlzLngpID4gOCkge1xuICAgICAgICB0aGlzLmZhY2luZyA9IG9wcG9uZW50LnggPj0gdGhpcy54ID8gMSA6IC0xO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEhhbmRsZSBhY3RpdmUgc3RhdGVzXG4gICAgaWYgKHRoaXMuc3RhdGUgPT09ICdoaXRzdHVuJykge1xuICAgICAgdGhpcy5zdHVuVGltZXIgLT0gZHQ7XG4gICAgICB0aGlzLnZ4ICo9IE1hdGgucG93KDAuMDgsIGR0KTtcbiAgICAgIGlmICh0aGlzLnN0dW5UaW1lciA8PSAwICYmIHRoaXMuZ3JvdW5kZWQpIHtcbiAgICAgICAgdGhpcy5zdGF0ZSA9ICdpZGxlJztcbiAgICAgICAgdGhpcy5jb21ib0NvdW50ID0gMDtcbiAgICAgICAgdGhpcy5zcHJpdGUucGxheShgJHt0aGlzLmRlZi5pZH1faWRsZWAsIHRydWUpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAodGhpcy5zdGF0ZSA9PT0gJ2tub2NrZG93bicpIHtcbiAgICAgIHRoaXMudnggKj0gTWF0aC5wb3coMC4xNSwgZHQpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5zdGF0ZSA9PT0gJ2Rpenp5Jykge1xuICAgICAgdGhpcy52eCA9IDA7XG4gICAgICB0aGlzLnNwcml0ZS5zZXRBbmdsZShNYXRoLnNpbihwZXJmb3JtYW5jZS5ub3coKSAqIDAuMDEyKSAqIDcpO1xuICAgIH0gZWxzZSBpZiAodGhpcy5zdGF0ZSA9PT0gJ2ZpbmlzaGVkJyB8fCB0aGlzLnN0YXRlID09PSAndmljdG9yeScpIHtcbiAgICAgIHRoaXMudnggPSAwO1xuICAgIH0gZWxzZSBpZiAodGhpcy5zdGF0ZSA9PT0gJ3B1bmNoJyB8fCB0aGlzLnN0YXRlID09PSAna2ljaycpIHtcbiAgICAgIHRoaXMuc3RhdGVUaW1lciArPSBkdDtcbiAgICAgIHRoaXMudnggKj0gTWF0aC5wb3coMC4wNSwgZHQpO1xuXG4gICAgICBjb25zdCBpc1B1bmNoID0gdGhpcy5zdGF0ZSA9PT0gJ3B1bmNoJztcbiAgICAgIGNvbnN0IGFjdGl2ZVRpbWUgPSBpc1B1bmNoID8gMC4wOCA6IDAuMTI7XG4gICAgICBjb25zdCBjYW5jZWxUaW1lID0gaXNQdW5jaCA/IDAuMTMgOiAwLjE4O1xuICAgICAgY29uc3QgdG90YWxUaW1lID0gaXNQdW5jaCA/IDAuMjcgOiAwLjM2O1xuXG4gICAgICBpZiAoIXRoaXMuYXR0YWNrSGFzSGl0ICYmIHRoaXMuc3RhdGVUaW1lciA+PSBhY3RpdmVUaW1lKSB7XG4gICAgICAgIHRoaXMuYXR0YWNrSGFzSGl0ID0gdHJ1ZTtcbiAgICAgICAgb25BdHRhY2tBY3RpdmUoe1xuICAgICAgICAgIGF0dGFja2VyU2xvdDogdGhpcy5zbG90LFxuICAgICAgICAgIGRhbWFnZTogaXNQdW5jaCA/IHRoaXMuZGVmLnB1bmNoRGFtYWdlIDogdGhpcy5kZWYua2lja0RhbWFnZSxcbiAgICAgICAgICBrbm9ja2JhY2tYOiBpc1B1bmNoID8gMTY1IDogMjcwLFxuICAgICAgICAgIGtub2NrYmFja1k6IGlzUHVuY2ggPyAwIDogLTE1MCxcbiAgICAgICAgICBoaXRzdHVuTXM6IGlzUHVuY2ggPyAyNDAgOiAzMjAsXG4gICAgICAgICAgcmFuZ2U6IGlzUHVuY2ggPyB0aGlzLmRlZi5wdW5jaFJhbmdlIDogdGhpcy5kZWYua2lja1JhbmdlLFxuICAgICAgICAgIGlzSGVhdnk6ICFpc1B1bmNoLFxuICAgICAgICAgIGlzU3BlY2lhbDogZmFsc2UsXG4gICAgICAgICAgY29sb3I6IHRoaXMuZGVmLmFjY2VudENvbG9yLFxuICAgICAgICAgIGxhYmVsOiBpc1B1bmNoID8gJ0pBQiEnIDogJ0tJQ0shJyxcbiAgICAgICAgfSk7XG4gICAgICB9XG5cbiAgICAgIGlmICh0aGlzLnN0YXRlVGltZXIgPj0gY2FuY2VsVGltZSkge1xuICAgICAgICB0aGlzLmF0dGFja0NhbkNhbmNlbCA9IHRydWU7XG4gICAgICB9XG5cbiAgICAgIC8vIFF1ZXVlIGZvbGxvd3VwcyBkdXJpbmcgcHVuY2gva2ljayBmb3IgZmx1aWQgY29tYm8gZXhlY3V0aW9uXG4gICAgICBpZiAoY2FuQWN0KSB7XG4gICAgICAgIGlmIChpc1B1bmNoICYmIGlucHV0LmtpY2tKdXN0UHJlc3NlZCkge1xuICAgICAgICAgIHRoaXMucXVldWVkRm9sbG93dXAgPSAna2ljayc7XG4gICAgICAgIH0gZWxzZSBpZiAoaW5wdXQuc3BlY2lhbDFKdXN0UHJlc3NlZCAmJiB0aGlzLm1ldGVyID49IHRoaXMuZGVmLnNwZWNpYWxzWzBdLmNvc3QpIHtcbiAgICAgICAgICB0aGlzLnF1ZXVlZEZvbGxvd3VwID0gMDtcbiAgICAgICAgfSBlbHNlIGlmIChpbnB1dC5zcGVjaWFsMkp1c3RQcmVzc2VkICYmIHRoaXMubWV0ZXIgPj0gdGhpcy5kZWYuc3BlY2lhbHNbMV0uY29zdCkge1xuICAgICAgICAgIHRoaXMucXVldWVkRm9sbG93dXAgPSAxO1xuICAgICAgICB9IGVsc2UgaWYgKGlucHV0LnNwZWNpYWwzSnVzdFByZXNzZWQgJiYgdGhpcy5tZXRlciA+PSB0aGlzLmRlZi5zcGVjaWFsc1syXS5jb3N0KSB7XG4gICAgICAgICAgdGhpcy5xdWV1ZWRGb2xsb3d1cCA9IDI7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKHRoaXMuYXR0YWNrQ2FuQ2FuY2VsICYmIHRoaXMucXVldWVkRm9sbG93dXAgIT09IG51bGwpIHtcbiAgICAgICAgY29uc3QgbmV4dCA9IHRoaXMucXVldWVkRm9sbG93dXA7XG4gICAgICAgIHRoaXMucXVldWVkRm9sbG93dXAgPSBudWxsO1xuICAgICAgICBpZiAobmV4dCA9PT0gJ2tpY2snKSB7XG4gICAgICAgICAgdGhpcy5zdGFydEtpY2soKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdGhpcy5zdGFydFNwZWNpYWwobmV4dCwgb25TcGVjaWFsRXhlY3V0ZSk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGlmICh0aGlzLnN0YXRlVGltZXIgPj0gdG90YWxUaW1lKSB7XG4gICAgICAgIHRoaXMuc3RhdGUgPSB0aGlzLmdyb3VuZGVkID8gJ2lkbGUnIDogJ2p1bXAnO1xuICAgICAgICB0aGlzLnNwcml0ZS5wbGF5KGAke3RoaXMuZGVmLmlkfV9pZGxlYCwgdHJ1ZSk7XG4gICAgICB9XG4gICAgfSBlbHNlIGlmICh0aGlzLnN0YXRlID09PSAnc3BlY2lhbCcgJiYgdGhpcy5jdXJyZW50U3BlY2lhbCkge1xuICAgICAgdGhpcy5zdGF0ZVRpbWVyICs9IGR0O1xuICAgICAgdGhpcy51cGRhdGVTcGVjaWFsTW90aW9uKGR0LCBvcHBvbmVudCwgb25BdHRhY2tBY3RpdmUpO1xuICAgIH0gZWxzZSBpZiAoY2FuQWN0KSB7XG4gICAgICAvLyBOZXV0cmFsIC8gTW92ZW1lbnQgLyBCbG9jayAvIEF0dGFjayBpbml0aWF0aW9uXG4gICAgICBjb25zdCBob2xkaW5nQmFjayA9XG4gICAgICAgICh0aGlzLmZhY2luZyA9PT0gMSAmJiBpbnB1dC5sZWZ0KSB8fCAodGhpcy5mYWNpbmcgPT09IC0xICYmIGlucHV0LnJpZ2h0KTtcbiAgICAgIGNvbnN0IG9wcG9uZW50QXR0YWNraW5nID1cbiAgICAgICAgb3Bwb25lbnQuc3RhdGUgPT09ICdwdW5jaCcgfHwgb3Bwb25lbnQuc3RhdGUgPT09ICdraWNrJyB8fCBvcHBvbmVudC5zdGF0ZSA9PT0gJ3NwZWNpYWwnO1xuICAgICAgdGhpcy5ibG9ja0hlbGQgPSB0aGlzLmdyb3VuZGVkICYmIChpbnB1dC5ibG9jayB8fCAoaG9sZGluZ0JhY2sgJiYgb3Bwb25lbnRBdHRhY2tpbmcpKTtcbiAgICAgIHRoaXMuYmxvY2tpbmcgPSB0aGlzLmJsb2NrSGVsZDtcblxuICAgICAgLy8gUHJpb3JpdHk6IFNwZWNpYWxzIC0+IEF0dGFja3MgLT4gQmxvY2sgLT4gQ3JvdWNoIC0+IEp1bXAgLT4gV2FsayAtPiBJZGxlXG4gICAgICBpZiAoaW5wdXQuc3BlY2lhbDNKdXN0UHJlc3NlZCAmJiB0aGlzLm1ldGVyID49IHRoaXMuZGVmLnNwZWNpYWxzWzJdLmNvc3QpIHtcbiAgICAgICAgdGhpcy5zdGFydFNwZWNpYWwoMiwgb25TcGVjaWFsRXhlY3V0ZSk7XG4gICAgICB9IGVsc2UgaWYgKGlucHV0LnNwZWNpYWwySnVzdFByZXNzZWQgJiYgdGhpcy5tZXRlciA+PSB0aGlzLmRlZi5zcGVjaWFsc1sxXS5jb3N0KSB7XG4gICAgICAgIHRoaXMuc3RhcnRTcGVjaWFsKDEsIG9uU3BlY2lhbEV4ZWN1dGUpO1xuICAgICAgfSBlbHNlIGlmIChpbnB1dC5zcGVjaWFsMUp1c3RQcmVzc2VkICYmIHRoaXMubWV0ZXIgPj0gdGhpcy5kZWYuc3BlY2lhbHNbMF0uY29zdCkge1xuICAgICAgICB0aGlzLnN0YXJ0U3BlY2lhbCgwLCBvblNwZWNpYWxFeGVjdXRlKTtcbiAgICAgIH0gZWxzZSBpZiAoaW5wdXQucHVuY2hKdXN0UHJlc3NlZCkge1xuICAgICAgICB0aGlzLnN0YXJ0UHVuY2goKTtcbiAgICAgIH0gZWxzZSBpZiAoaW5wdXQua2lja0p1c3RQcmVzc2VkKSB7XG4gICAgICAgIHRoaXMuc3RhcnRLaWNrKCk7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMuYmxvY2tIZWxkKSB7XG4gICAgICAgIHRoaXMuc3RhdGUgPSAnYmxvY2snO1xuICAgICAgICB0aGlzLnZ4ID0gMDtcbiAgICAgICAgdGhpcy5zcHJpdGUucGxheShgJHt0aGlzLmRlZi5pZH1faWRsZWAsIHRydWUpO1xuICAgICAgfSBlbHNlIGlmICh0aGlzLmdyb3VuZGVkICYmIGlucHV0LmRvd24pIHtcbiAgICAgICAgdGhpcy5zdGF0ZSA9ICdjcm91Y2gnO1xuICAgICAgICB0aGlzLnZ4ID0gMDtcbiAgICAgICAgdGhpcy5zcHJpdGUucGxheShgJHt0aGlzLmRlZi5pZH1faWRsZWAsIHRydWUpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgbGV0IG1vdmVEaXIgPSAwO1xuICAgICAgICBpZiAoaW5wdXQubGVmdCkgbW92ZURpciAtPSAxO1xuICAgICAgICBpZiAoaW5wdXQucmlnaHQpIG1vdmVEaXIgKz0gMTtcblxuICAgICAgICB0aGlzLnZ4ID0gbW92ZURpciAqIHRoaXMuZGVmLndhbGtTcGVlZDtcblxuICAgICAgICBpZiAodGhpcy5ncm91bmRlZCAmJiBpbnB1dC51cCkge1xuICAgICAgICAgIHRoaXMudnkgPSB0aGlzLmRlZi5qdW1wVmVsb2NpdHk7XG4gICAgICAgICAgdGhpcy5ncm91bmRlZCA9IGZhbHNlO1xuICAgICAgICAgIHRoaXMuc3RhdGUgPSAnanVtcCc7XG4gICAgICAgICAgb25KdW1wU2Z4KCk7XG4gICAgICAgICAgdGhpcy5zcHJpdGUucGxheShgJHt0aGlzLmRlZi5pZH1faWRsZWAsIHRydWUpO1xuICAgICAgICB9IGVsc2UgaWYgKHRoaXMuZ3JvdW5kZWQpIHtcbiAgICAgICAgICBpZiAobW92ZURpciAhPT0gMCkge1xuICAgICAgICAgICAgdGhpcy5zdGF0ZSA9ICd3YWxrJztcbiAgICAgICAgICAgIGlmICh0aGlzLnNwcml0ZS5hbmltcy5jdXJyZW50QW5pbT8ua2V5ICE9PSBgJHt0aGlzLmRlZi5pZH1fd2Fsa2ApIHtcbiAgICAgICAgICAgICAgdGhpcy5zcHJpdGUucGxheShgJHt0aGlzLmRlZi5pZH1fd2Fsa2AsIHRydWUpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB0aGlzLnN0YXRlID0gJ2lkbGUnO1xuICAgICAgICAgICAgaWYgKHRoaXMuc3ByaXRlLmFuaW1zLmN1cnJlbnRBbmltPy5rZXkgIT09IGAke3RoaXMuZGVmLmlkfV9pZGxlYCkge1xuICAgICAgICAgICAgICB0aGlzLnNwcml0ZS5wbGF5KGAke3RoaXMuZGVmLmlkfV9pZGxlYCwgdHJ1ZSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMuc3RhdGUgPSAnanVtcCc7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy52eCA9IDA7XG4gICAgICB0aGlzLmJsb2NraW5nID0gZmFsc2U7XG4gICAgfVxuXG4gICAgLy8gUGh5c2ljcyBpbnRlZ3JhdGlvblxuICAgIGlmICghdGhpcy5ncm91bmRlZCkge1xuICAgICAgdGhpcy52eSArPSBHUkFWSVRZICogZHQ7XG4gICAgfVxuICAgIHRoaXMueCArPSB0aGlzLnZ4ICogZHQ7XG4gICAgdGhpcy55ICs9IHRoaXMudnkgKiBkdDtcblxuICAgIGlmICh0aGlzLnkgPj0gRkxPT1JfWSkge1xuICAgICAgdGhpcy55ID0gRkxPT1JfWTtcbiAgICAgIHRoaXMudnkgPSAwO1xuICAgICAgaWYgKCF0aGlzLmdyb3VuZGVkKSB7XG4gICAgICAgIHRoaXMuZ3JvdW5kZWQgPSB0cnVlO1xuICAgICAgICBpZiAodGhpcy5zdGF0ZSA9PT0gJ2p1bXAnKSB7XG4gICAgICAgICAgdGhpcy5zdGF0ZSA9ICdpZGxlJztcbiAgICAgICAgICB0aGlzLnNwcml0ZS5wbGF5KGAke3RoaXMuZGVmLmlkfV9pZGxlYCwgdHJ1ZSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICB0aGlzLnggPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLngsIEFSRU5BX0xFRlQsIEFSRU5BX1JJR0hUKTtcbiAgICB0aGlzLnN5bmNWaXN1YWxzKCk7XG4gIH1cblxuICBwcml2YXRlIHN0YXJ0UHVuY2goKTogdm9pZCB7XG4gICAgdGhpcy5ibG9ja2luZyA9IGZhbHNlO1xuICAgIHRoaXMuc3RhdGUgPSAncHVuY2gnO1xuICAgIHRoaXMuc3RhdGVUaW1lciA9IDA7XG4gICAgdGhpcy5hdHRhY2tIYXNIaXQgPSBmYWxzZTtcbiAgICB0aGlzLmF0dGFja0NhbkNhbmNlbCA9IGZhbHNlO1xuICAgIHRoaXMucXVldWVkRm9sbG93dXAgPSBudWxsO1xuICAgIHRoaXMudnggPSB0aGlzLmZhY2luZyAqIDk1O1xuICAgIHRoaXMuc3ByaXRlLnBsYXkoYCR7dGhpcy5kZWYuaWR9X3B1bmNoYCwgdHJ1ZSk7XG4gIH1cblxuICBwcml2YXRlIHN0YXJ0S2ljaygpOiB2b2lkIHtcbiAgICB0aGlzLmJsb2NraW5nID0gZmFsc2U7XG4gICAgdGhpcy5zdGF0ZSA9ICdraWNrJztcbiAgICB0aGlzLnN0YXRlVGltZXIgPSAwO1xuICAgIHRoaXMuYXR0YWNrSGFzSGl0ID0gZmFsc2U7XG4gICAgdGhpcy5hdHRhY2tDYW5DYW5jZWwgPSBmYWxzZTtcbiAgICB0aGlzLnF1ZXVlZEZvbGxvd3VwID0gbnVsbDtcbiAgICB0aGlzLnZ4ID0gdGhpcy5mYWNpbmcgKiAxMzU7XG4gICAgdGhpcy5zcHJpdGUucGxheShgJHt0aGlzLmRlZi5pZH1fa2lja2AsIHRydWUpO1xuICB9XG5cbiAgcHJpdmF0ZSBzdGFydFNwZWNpYWwoaW5kZXg6IDAgfCAxIHwgMiwgb25TcGVjaWFsRXhlY3V0ZTogKHNwZWM6IFNwZWNpYWxNb3ZlRGVmKSA9PiB2b2lkKTogdm9pZCB7XG4gICAgY29uc3Qgc3BlYyA9IHRoaXMuZGVmLnNwZWNpYWxzW2luZGV4XTtcbiAgICBpZiAodGhpcy5tZXRlciA8IHNwZWMuY29zdCkgcmV0dXJuO1xuXG4gICAgdGhpcy5tZXRlciAtPSBzcGVjLmNvc3Q7XG4gICAgdGhpcy5ibG9ja2luZyA9IGZhbHNlO1xuICAgIHRoaXMuc3RhdGUgPSAnc3BlY2lhbCc7XG4gICAgdGhpcy5jdXJyZW50U3BlY2lhbCA9IHNwZWM7XG4gICAgdGhpcy5zdGF0ZVRpbWVyID0gMDtcbiAgICB0aGlzLmF0dGFja0hhc0hpdCA9IGZhbHNlO1xuICAgIHRoaXMuYXR0YWNrQ2FuQ2FuY2VsID0gZmFsc2U7XG4gICAgdGhpcy5xdWV1ZWRGb2xsb3d1cCA9IG51bGw7XG4gICAgdGhpcy5tdWx0aUhpdFN0YWdlID0gMDtcbiAgICB0aGlzLmFybW9yZWQgPSBzcGVjLmtpbmQgPT09ICdzaGllbGRfYmFzaCcgfHwgc3BlYy5raW5kID09PSAnbHVuZ2Vfc3RyaWtlJztcblxuICAgIGlmIChzcGVjLmtpbmQgPT09ICdyaXNpbmdfdXBwZXJjdXQnIHx8IHNwZWMua2luZCA9PT0gJ3RlbGVraW5ldGljX3NsYW0nKSB7XG4gICAgICB0aGlzLnZ5ID0gLTUyMDtcbiAgICAgIHRoaXMuZ3JvdW5kZWQgPSBmYWxzZTtcbiAgICAgIHRoaXMudnggPSB0aGlzLmZhY2luZyAqIDI0MDtcbiAgICB9IGVsc2UgaWYgKHNwZWMua2luZCA9PT0gJ2x1bmdlX3N0cmlrZScgfHwgc3BlYy5raW5kID09PSAnZGFzaF9zbGFzaCcgfHwgc3BlYy5raW5kID09PSAnc2hpZWxkX2Jhc2gnKSB7XG4gICAgICB0aGlzLnZ4ID0gdGhpcy5mYWNpbmcgKiA1NjA7XG4gICAgfSBlbHNlIGlmIChzcGVjLmtpbmQgPT09ICdzcGluX2N5Y2xvbmUnIHx8IHNwZWMua2luZCA9PT0gJ3JhcGlkX2ZsdXJyeScpIHtcbiAgICAgIHRoaXMudnggPSB0aGlzLmZhY2luZyAqIDMyMDtcbiAgICB9IGVsc2UgaWYgKHNwZWMua2luZCA9PT0gJ2dyYWJfdG9zcycpIHtcbiAgICAgIHRoaXMudnggPSB0aGlzLmZhY2luZyAqIDQ5MDtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy52eCA9IDA7XG4gICAgfVxuXG4gICAgdGhpcy5zcHJpdGUucGxheShzcGVjLmtpbmQgPT09ICdyaXNpbmdfdXBwZXJjdXQnIHx8IHNwZWMua2luZCA9PT0gJ3NwaW5fY3ljbG9uZScgPyBgJHt0aGlzLmRlZi5pZH1fa2lja2AgOiBgJHt0aGlzLmRlZi5pZH1fcHVuY2hgLCB0cnVlKTtcbiAgICBvblNwZWNpYWxFeGVjdXRlKHNwZWMpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVTcGVjaWFsTW90aW9uKFxuICAgIGR0OiBudW1iZXIsXG4gICAgb3Bwb25lbnQ6IEZpZ2h0ZXIsXG4gICAgb25BdHRhY2tBY3RpdmU6IChldjogSGl0Ym94RXZlbnQpID0+IHZvaWQsXG4gICk6IHZvaWQge1xuICAgIGNvbnN0IHNwZWMgPSB0aGlzLmN1cnJlbnRTcGVjaWFsITtcbiAgICBjb25zdCBraW5kID0gc3BlYy5raW5kO1xuXG4gICAgaWYgKGtpbmQgPT09ICdyYXBpZF9mbHVycnknIHx8IGtpbmQgPT09ICdzcGluX2N5Y2xvbmUnKSB7XG4gICAgICAvLyBNdWx0aS1oaXQgcnVzaCAoMyBidXJzdHMpXG4gICAgICB0aGlzLnZ4ID0gdGhpcy5mYWNpbmcgKiAyOTA7XG4gICAgICBjb25zdCBoaXRUaHJlc2hvbGRzID0gWzAuMDksIDAuMjEsIDAuMzRdO1xuICAgICAgaWYgKHRoaXMubXVsdGlIaXRTdGFnZSA8IGhpdFRocmVzaG9sZHMubGVuZ3RoICYmIHRoaXMuc3RhdGVUaW1lciA+PSBoaXRUaHJlc2hvbGRzW3RoaXMubXVsdGlIaXRTdGFnZV0pIHtcbiAgICAgICAgY29uc3QgZmluYWxIaXQgPSB0aGlzLm11bHRpSGl0U3RhZ2UgPT09IGhpdFRocmVzaG9sZHMubGVuZ3RoIC0gMTtcbiAgICAgICAgdGhpcy5tdWx0aUhpdFN0YWdlKys7XG4gICAgICAgIG9uQXR0YWNrQWN0aXZlKHtcbiAgICAgICAgICBhdHRhY2tlclNsb3Q6IHRoaXMuc2xvdCxcbiAgICAgICAgICBkYW1hZ2U6IE1hdGgucm91bmQoc3BlYy5kYW1hZ2UgLyAzKSxcbiAgICAgICAgICBrbm9ja2JhY2tYOiBmaW5hbEhpdCA/IHNwZWMua25vY2tiYWNrWCA6IDk1LFxuICAgICAgICAgIGtub2NrYmFja1k6IGZpbmFsSGl0ID8gc3BlYy5rbm9ja2JhY2tZIDogLTgwLFxuICAgICAgICAgIGhpdHN0dW5NczogMjgwLFxuICAgICAgICAgIHJhbmdlOiB0aGlzLmRlZi5raWNrUmFuZ2UgKyAzMCxcbiAgICAgICAgICBpc0hlYXZ5OiBmaW5hbEhpdCxcbiAgICAgICAgICBpc1NwZWNpYWw6IHRydWUsXG4gICAgICAgICAgY29sb3I6IHNwZWMuY29sb3IsXG4gICAgICAgICAgbGFiZWw6IGZpbmFsSGl0ID8gc3BlYy5uYW1lLnRvVXBwZXJDYXNlKCkgKyAnIScgOiAnSElUIScsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuc3RhdGVUaW1lciA+PSAwLjQ4KSB7XG4gICAgICAgIHRoaXMuZmluaXNoU3BlY2lhbCgpO1xuICAgICAgfVxuICAgIH0gZWxzZSBpZiAoXG4gICAgICBraW5kID09PSAnbHVuZ2Vfc3RyaWtlJyB8fFxuICAgICAga2luZCA9PT0gJ2Rhc2hfc2xhc2gnIHx8XG4gICAgICBraW5kID09PSAnc2hpZWxkX2Jhc2gnIHx8XG4gICAgICBraW5kID09PSAnb3ZlcmhlYWRfY2xlYXZlJyB8fFxuICAgICAga2luZCA9PT0gJ3Jpc2luZ191cHBlcmN1dCcgfHxcbiAgICAgIGtpbmQgPT09ICd0ZWxla2luZXRpY19zbGFtJyB8fFxuICAgICAga2luZCA9PT0gJ2dyYWJfdG9zcydcbiAgICApIHtcbiAgICAgIGlmIChraW5kID09PSAnb3ZlcmhlYWRfY2xlYXZlJyB8fCBraW5kID09PSAndGVsZWtpbmV0aWNfc2xhbScpIHtcbiAgICAgICAgdGhpcy52eCAqPSBNYXRoLnBvdygwLjIsIGR0KTtcbiAgICAgIH1cbiAgICAgIGNvbnN0IGFjdGl2ZUF0ID0ga2luZCA9PT0gJ292ZXJoZWFkX2NsZWF2ZScgPyAwLjE2IDogMC4xO1xuICAgICAgaWYgKCF0aGlzLmF0dGFja0hhc0hpdCAmJiB0aGlzLnN0YXRlVGltZXIgPj0gYWN0aXZlQXQpIHtcbiAgICAgICAgdGhpcy5hdHRhY2tIYXNIaXQgPSB0cnVlO1xuICAgICAgICBjb25zdCByYW5nZUJvb3N0ID0ga2luZCA9PT0gJ292ZXJoZWFkX2NsZWF2ZScgfHwga2luZCA9PT0gJ2dyYWJfdG9zcycgPyA1MCA6IDQyO1xuICAgICAgICBvbkF0dGFja0FjdGl2ZSh7XG4gICAgICAgICAgYXR0YWNrZXJTbG90OiB0aGlzLnNsb3QsXG4gICAgICAgICAgZGFtYWdlOiBzcGVjLmRhbWFnZSxcbiAgICAgICAgICBrbm9ja2JhY2tYOiBzcGVjLmtub2NrYmFja1gsXG4gICAgICAgICAga25vY2tiYWNrWTogc3BlYy5rbm9ja2JhY2tZLFxuICAgICAgICAgIGhpdHN0dW5NczogNDIwLFxuICAgICAgICAgIHJhbmdlOiB0aGlzLmRlZi5raWNrUmFuZ2UgKyByYW5nZUJvb3N0LFxuICAgICAgICAgIGlzSGVhdnk6IHRydWUsXG4gICAgICAgICAgaXNTcGVjaWFsOiB0cnVlLFxuICAgICAgICAgIGNvbG9yOiBzcGVjLmNvbG9yLFxuICAgICAgICAgIGxhYmVsOiBzcGVjLm5hbWUudG9VcHBlckNhc2UoKSArICchJyxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgICAvLyBTdWJ0bGUgc3BpbiBmbGFpciBmb3IgY3ljbG9uZS91cHBlcmN1dFxuICAgICAgaWYgKGtpbmQgPT09ICd0ZWxla2luZXRpY19zbGFtJyAmJiAhdGhpcy5ncm91bmRlZCAmJiB0aGlzLnN0YXRlVGltZXIgPiAwLjIpIHtcbiAgICAgICAgdGhpcy52eSArPSAxMjAwICogZHQ7XG4gICAgICB9XG4gICAgICBpZiAodGhpcy5zdGF0ZVRpbWVyID49IDAuNDUgJiYgKHRoaXMuZ3JvdW5kZWQgfHwgdGhpcy5zdGF0ZVRpbWVyID49IDAuNzIpKSB7XG4gICAgICAgIHRoaXMuZmluaXNoU3BlY2lhbCgpO1xuICAgICAgfVxuICAgIH0gZWxzZSB7XG4gICAgICAvLyBQcm9qZWN0aWxlIC8gR2V5c2VyIC8gU3RlYW0gQnVyc3QgKGhhbmRsZWQgYnkgQmF0dGxlU2NlbmUgc3Bhd24gYXQgc3RhcnQpXG4gICAgICB0aGlzLnZ4ICo9IE1hdGgucG93KDAuMDgsIGR0KTtcbiAgICAgIGlmIChraW5kID09PSAnc3RlYW1fYnVyc3QnICYmICF0aGlzLmF0dGFja0hhc0hpdCAmJiB0aGlzLnN0YXRlVGltZXIgPj0gMC4wOSkge1xuICAgICAgICB0aGlzLmF0dGFja0hhc0hpdCA9IHRydWU7XG4gICAgICAgIG9uQXR0YWNrQWN0aXZlKHtcbiAgICAgICAgICBhdHRhY2tlclNsb3Q6IHRoaXMuc2xvdCxcbiAgICAgICAgICBkYW1hZ2U6IHNwZWMuZGFtYWdlLFxuICAgICAgICAgIGtub2NrYmFja1g6IHNwZWMua25vY2tiYWNrWCxcbiAgICAgICAgICBrbm9ja2JhY2tZOiBzcGVjLmtub2NrYmFja1ksXG4gICAgICAgICAgaGl0c3R1bk1zOiAzODAsXG4gICAgICAgICAgcmFuZ2U6IDE3NSxcbiAgICAgICAgICBpc0hlYXZ5OiB0cnVlLFxuICAgICAgICAgIGlzU3BlY2lhbDogdHJ1ZSxcbiAgICAgICAgICBjb2xvcjogc3BlYy5jb2xvcixcbiAgICAgICAgICBsYWJlbDogJ1NURUFNIEJVUlNUIScsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgICAgaWYgKHRoaXMuc3RhdGVUaW1lciA+PSAwLjM2KSB7XG4gICAgICAgIHRoaXMuZmluaXNoU3BlY2lhbCgpO1xuICAgICAgfVxuICAgIH1cbiAgICB2b2lkIG9wcG9uZW50O1xuICB9XG5cbiAgcHJpdmF0ZSBmaW5pc2hTcGVjaWFsKCk6IHZvaWQge1xuICAgIHRoaXMuYXJtb3JlZCA9IGZhbHNlO1xuICAgIHRoaXMuY3VycmVudFNwZWNpYWwgPSBudWxsO1xuICAgIHRoaXMuc3RhdGUgPSB0aGlzLmdyb3VuZGVkID8gJ2lkbGUnIDogJ2p1bXAnO1xuICAgIHRoaXMuc3ByaXRlLnBsYXkoYCR7dGhpcy5kZWYuaWR9X2lkbGVgLCB0cnVlKTtcbiAgfVxuXG4gIHB1YmxpYyByZWNlaXZlSGl0KFxuICAgIGRhbWFnZTogbnVtYmVyLFxuICAgIGtub2NrYmFja1g6IG51bWJlcixcbiAgICBrbm9ja2JhY2tZOiBudW1iZXIsXG4gICAgaGl0c3R1bk1zOiBudW1iZXIsXG4gICAgYXR0YWNrZXJEaXI6IDEgfCAtMSxcbiAgKTogeyBibG9ja2VkOiBib29sZWFuOyBhY3R1YWxEYW1hZ2U6IG51bWJlciB9IHtcbiAgICBpZiAodGhpcy5zdGF0ZSA9PT0gJ2ZpbmlzaGVkJyB8fCB0aGlzLnN0YXRlID09PSAna25vY2tkb3duJykge1xuICAgICAgcmV0dXJuIHsgYmxvY2tlZDogZmFsc2UsIGFjdHVhbERhbWFnZTogMCB9O1xuICAgIH1cblxuICAgIGlmICh0aGlzLmJsb2NraW5nKSB7XG4gICAgICBjb25zdCBjaGlwID0gTWF0aC5tYXgoMSwgTWF0aC5yb3VuZChkYW1hZ2UgKiAwLjIpKTtcbiAgICAgIHRoaXMuaHAgPSBNYXRoLm1heCgwLCB0aGlzLmhwIC0gY2hpcCk7XG4gICAgICB0aGlzLm1ldGVyID0gTWF0aC5taW4oMTAwLCB0aGlzLm1ldGVyICsgNSk7XG4gICAgICB0aGlzLnZ4ID0gYXR0YWNrZXJEaXIgKiAoa25vY2tiYWNrWCAqIDAuMzUpO1xuICAgICAgdGhpcy5mbGFzaFRpbWVyID0gMC4wODtcbiAgICAgIHRoaXMuc3ByaXRlLnNldFRpbnQoMHg5YmY2ZmYpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuRklMTCk7XG4gICAgICByZXR1cm4geyBibG9ja2VkOiB0cnVlLCBhY3R1YWxEYW1hZ2U6IGNoaXAgfTtcbiAgICB9XG5cbiAgICB0aGlzLmhwID0gTWF0aC5tYXgoMCwgdGhpcy5ocCAtIGRhbWFnZSk7XG4gICAgdGhpcy5tZXRlciA9IE1hdGgubWluKDEwMCwgdGhpcy5tZXRlciArIDYpO1xuICAgIHRoaXMuY29tYm9Db3VudCArPSAxO1xuICAgIHRoaXMuY29tYm9SZXNldFRpbWVyID0gMS4yNTtcblxuICAgIGlmICghdGhpcy5hcm1vcmVkKSB7XG4gICAgICB0aGlzLnN0YXRlID0gJ2hpdHN0dW4nO1xuICAgICAgdGhpcy5zdHVuVGltZXIgPSBoaXRzdHVuTXMgLyAxMDAwO1xuICAgICAgdGhpcy5jdXJyZW50U3BlY2lhbCA9IG51bGw7XG4gICAgICB0aGlzLnZ4ID0gYXR0YWNrZXJEaXIgKiBrbm9ja2JhY2tYO1xuICAgICAgaWYgKGtub2NrYmFja1kgPCAwKSB7XG4gICAgICAgIHRoaXMudnkgPSBrbm9ja2JhY2tZO1xuICAgICAgICB0aGlzLmdyb3VuZGVkID0gZmFsc2U7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIC8vIEFybW9yIGFic29yYnMgc3R1biwgc3RpbGwgdGFrZXMgcmVkdWNlZCBrbm9ja2JhY2tcbiAgICAgIHRoaXMudnggPSBhdHRhY2tlckRpciAqIChrbm9ja2JhY2tYICogMC4yNSk7XG4gICAgfVxuXG4gICAgdGhpcy5mbGFzaFRpbWVyID0gMC4xMTtcbiAgICB0aGlzLnNwcml0ZS5zZXRUaW50KDB4ZmZmZmZmKS5zZXRUaW50TW9kZShQaGFzZXIuVGludE1vZGVzLkZJTEwpO1xuICAgIHJldHVybiB7IGJsb2NrZWQ6IGZhbHNlLCBhY3R1YWxEYW1hZ2U6IGRhbWFnZSB9O1xuICB9XG5cbiAgcHVibGljIGVudGVyRGl6enkoKTogdm9pZCB7XG4gICAgdGhpcy5zdGF0ZSA9ICdkaXp6eSc7XG4gICAgdGhpcy52eCA9IDA7XG4gICAgdGhpcy52eSA9IDA7XG4gICAgdGhpcy55ID0gRkxPT1JfWTtcbiAgICB0aGlzLmdyb3VuZGVkID0gdHJ1ZTtcbiAgICB0aGlzLmJsb2NraW5nID0gZmFsc2U7XG4gICAgdGhpcy5jdXJyZW50U3BlY2lhbCA9IG51bGw7XG4gICAgdGhpcy5zcHJpdGUucGxheShgJHt0aGlzLmRlZi5pZH1faWRsZWAsIHRydWUpO1xuICB9XG5cbiAgcHVibGljIGVudGVyS25vY2tkb3duKCk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUgPSAna25vY2tkb3duJztcbiAgICB0aGlzLmJsb2NraW5nID0gZmFsc2U7XG4gICAgdGhpcy5jdXJyZW50U3BlY2lhbCA9IG51bGw7XG4gICAgdGhpcy5zcHJpdGUuc2V0QW5nbGUodGhpcy5mYWNpbmcgPT09IDEgPyAtNzggOiA3OCk7XG4gIH1cblxuICBwdWJsaWMgZW50ZXJWaWN0b3J5KCk6IHZvaWQge1xuICAgIHRoaXMuc3RhdGUgPSAndmljdG9yeSc7XG4gICAgdGhpcy52eCA9IDA7XG4gICAgdGhpcy5ibG9ja2luZyA9IGZhbHNlO1xuICAgIHRoaXMuc3ByaXRlLnNldEFuZ2xlKDApO1xuICAgIHRoaXMuc3ByaXRlLnBsYXkoYCR7dGhpcy5kZWYuaWR9X2lkbGVgLCB0cnVlKTtcbiAgfVxuXG4gIHB1YmxpYyBzeW5jVmlzdWFscygpOiB2b2lkIHtcbiAgICBjb25zdCBjcm91Y2hTY2FsZVkgPSB0aGlzLnN0YXRlID09PSAnY3JvdWNoJyA/IDAuNzQgOiAxLjA7XG4gICAgY29uc3QgY3JvdWNoU2NhbGVYID0gdGhpcy5zdGF0ZSA9PT0gJ2Nyb3VjaCcgPyAxLjEyIDogMS4wO1xuICAgIGNvbnN0IGJsb2NrVGludCA9IHRoaXMuc3RhdGUgPT09ICdibG9jaycgJiYgdGhpcy5mbGFzaFRpbWVyIDw9IDA7XG5cbiAgICBpZiAoYmxvY2tUaW50KSB7XG4gICAgICB0aGlzLnNwcml0ZS5zZXRUaW50KDB4OTBlMGVmKTtcbiAgICB9IGVsc2UgaWYgKHRoaXMuZmxhc2hUaW1lciA8PSAwKSB7XG4gICAgICB0aGlzLnNwcml0ZS5jbGVhclRpbnQoKS5zZXRUaW50TW9kZShQaGFzZXIuVGludE1vZGVzLk1VTFRJUExZKTtcbiAgICB9XG5cbiAgICB0aGlzLnNwcml0ZS5zZXRQb3NpdGlvbih0aGlzLngsIHRoaXMueSArIHRoaXMueVZpc3VhbE9mZnNldCk7XG4gICAgdGhpcy5zcHJpdGUuc2V0U2NhbGUodGhpcy5iYXNlU2NhbGUgKiBjcm91Y2hTY2FsZVgsIHRoaXMuYmFzZVNjYWxlICogY3JvdWNoU2NhbGVZKTtcbiAgICB0aGlzLnNwcml0ZS5zZXRGbGlwWCh0aGlzLmZhY2luZyA9PT0gLTEpO1xuXG4gICAgY29uc3QgYWlyRmFjdG9yID0gUGhhc2VyLk1hdGguQ2xhbXAoMSAtIChGTE9PUl9ZIC0gdGhpcy55KSAvIDM2MCwgMC40NSwgMSk7XG4gICAgdGhpcy5zaGFkb3cuc2V0UG9zaXRpb24odGhpcy54LCBGTE9PUl9ZICsgNCk7XG4gICAgdGhpcy5zaGFkb3cuc2V0U2NhbGUoYWlyRmFjdG9yKTtcbiAgfVxuXG4gIHB1YmxpYyB0b0RlYnVnU3RhdGUoKTogRmlnaHRlckRlYnVnU3RhdGUge1xuICAgIHJldHVybiB7XG4gICAgICBpZDogdGhpcy5kZWYuaWQsXG4gICAgICBuYW1lOiB0aGlzLmRlZi5uYW1lLFxuICAgICAgeDogTWF0aC5yb3VuZCh0aGlzLngpLFxuICAgICAgeTogTWF0aC5yb3VuZCh0aGlzLnkpLFxuICAgICAgdng6IE1hdGgucm91bmQodGhpcy52eCksXG4gICAgICB2eTogTWF0aC5yb3VuZCh0aGlzLnZ5KSxcbiAgICAgIGhwOiB0aGlzLmhwLFxuICAgICAgbWF4SHA6IHRoaXMubWF4SHAsXG4gICAgICBtZXRlcjogTWF0aC5yb3VuZCh0aGlzLm1ldGVyKSxcbiAgICAgIGZhY2luZzogdGhpcy5mYWNpbmcsXG4gICAgICBzdGF0ZTogdGhpcy5zdGF0ZSxcbiAgICAgIGNvbWJvQ291bnQ6IHRoaXMuY29tYm9Db3VudCxcbiAgICAgIGJsb2NraW5nOiB0aGlzLmJsb2NraW5nLFxuICAgICAgZ3JvdW5kZWQ6IHRoaXMuZ3JvdW5kZWQsXG4gICAgICByb3VuZHNXb246IHRoaXMucm91bmRzV29uLFxuICAgIH07XG4gIH1cbn1cbiJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQTtBQUFBLGFBQU8sVUFBVSxXQUFXO0FBQUE7QUFBQTs7O0FDQTVCLE1BQUFBLGlCQUFtQjs7O0FDQW5CLHNCQUFtQjs7O0FDRVosTUFBTSxXQUF5QjtBQUFBLElBQ3BDO0FBQUEsTUFDRSxJQUFJO0FBQUEsTUFDSixNQUFNO0FBQUEsTUFDTixPQUFPO0FBQUEsTUFDUCxXQUFXO0FBQUEsTUFDWCxhQUFhO0FBQUEsTUFDYixXQUFXO0FBQUEsTUFDWCxPQUFPO0FBQUEsTUFDUCxXQUFXO0FBQUEsTUFDWCxjQUFjO0FBQUEsTUFDZCxhQUFhO0FBQUEsTUFDYixZQUFZO0FBQUEsTUFDWixZQUFZO0FBQUEsTUFDWixXQUFXO0FBQUEsTUFDWCxnQkFBZ0I7QUFBQSxNQUNoQixrQkFBa0I7QUFBQSxNQUNsQixXQUFXO0FBQUEsTUFDWCxXQUFXO0FBQUEsTUFDWCxtQkFBbUI7QUFBQSxNQUNuQixlQUFlO0FBQUEsTUFDZixnQkFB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QUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLENBQUM7QUFBQSxRQUM3QyxHQUFHLEdBQUcsT0FBTyxlQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLENBQUM7QUFBQSxRQUM3QyxHQUFHLEdBQUcsT0FBTyxlQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLENBQUM7QUFBQSxRQUM3QyxHQUFHLEdBQUcsT0FBTyxlQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLENBQUM7QUFBQSxRQUM3QyxHQUFHLEdBQUcsT0FBTyxlQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLENBQUM7QUFBQSxRQUM3QyxPQUFPLEdBQUcsT0FBTyxlQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLEtBQUs7QUFBQSxRQUVyRCxNQUFNLEdBQUcsT0FBTyxlQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLElBQUk7QUFBQSxRQUNuRCxPQUFPLEdBQUcsT0FBTyxlQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLEtBQUs7QUFBQSxRQUNyRCxJQUFJLEdBQUcsT0FBTyxlQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLEVBQUU7QUFBQSxRQUMvQyxNQUFNLEdBQUcsT0FBTyxlQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLElBQUk7QUFBQSxRQUNuRCxHQUFHLEdBQUcsT0FBTyxlQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLENBQUM7QUFBQSxRQUM3QyxPQUFPLEdBQUcsT0FBTyxlQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLEtBQUs7QUFBQSxRQUNyRCxRQUFRLEdBQUcsT0FBTyxlQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLE1BQU07QUFBQSxRQUN2RCxHQUFHLEdBQUcsT0FBTyxlQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLENBQUM7QUFBQSxRQUM3QyxPQUFPLEdBQUcsT0FBTyxlQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLGFBQWE7QUFBQSxRQUM3RCxPQUFPLEdBQUcsT0FBTyxlQUFBQSxRQUFPLE1BQU0sU0FBUyxTQUFTLEtBQUs7QUFBQSxNQUN2RDtBQUdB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TSxJQUFJLFFBQVEsT0FBTyxLQUFLLEtBQUssS0FBSztBQUN4QyxZQUFFLEtBQUssZUFBQUEsUUFBTyxLQUFLLE1BQU0sSUFBSSxHQUFHLEVBQUUsS0FBSztBQUFBLFFBQ3pDO0FBQUEsUUFDQSxnQkFBZ0IsQ0FBQyxLQUFrQixVQUFrQjtBQUNuRCxnQkFBTSxJQUFJLFFBQVEsT0FBTyxLQUFLLEtBQUssS0FBSztBQUN4QyxZQUFFLFFBQVEsZUFBQUEsUUFBTyxLQUFLLE1BQU0sT0FBTyxHQUFHLEdBQUc7QUFBQSxRQUMzQztBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsRUFDRjs7O0FSNzdDQSxNQUFNLFNBQXVDO0FBQUEsSUFDM0MsTUFBTSxlQUFBQyxRQUFPO0FBQUEsSUFDYixRQUFRO0FBQUEsSUFDUixPQUFPLE9BQU87QUFBQSxJQUNkLFFBQVEsT0FBTztBQUFBLElBQ2YsaUJBQWlCO0FBQUEsSUFDakIsT0FBTztBQUFBLE1BQ0wsTUFBTSxlQUFBQSxRQUFPLE1BQU07QUFBQSxNQUNuQixZQUFZLGVBQUFBLFFBQU8sTUFBTTtBQUFBLElBQzNCO0FBQUEsSUFDQSxRQUFRO0FBQUEsTUFDTixXQUFXO0FBQUEsTUFDWCxjQUFjO0FBQUEsSUFDaEI7QUFBQSxJQUNBLE9BQU8sQ0FBQyxXQUFXLFlBQVksYUFBYSxXQUFXO0FBQUEsRUFDekQ7QUFFQSxNQUFNLE9BQU8sSUFBSSxlQUFBQSxRQUFPLEtBQUssTUFBTTtBQUVuQyxTQUFPLGlCQUFpQixvQkFBb0IsQ0FBQyxNQUFNO0FBQ2pELE1BQUUsZUFBZTtBQUFBLEVBQ25CLENBQUM7QUFFRCxNQUFPLGVBQVE7IiwKICAibmFtZXMiOiBbImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgImltcG9ydF9waGFzZXIiLCAiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiUGhhc2VyIiwgImltcG9ydF9waGFzZXIiLCAiUGhhc2VyIiwgImltcG9ydF9waGFzZXIiLCAiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiUGhhc2VyIiwgIlBoYXNlciJdCn0K
