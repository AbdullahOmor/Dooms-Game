import { getFighterDef } from '../data/characters';
import {
  DOOM_ANIMATION_FRAME_COUNTS,
  DOOM_SPRITE_WORLD_SCALE,
  doomSpriteSheet,
  selectDoomAnimationSpec,
} from './DoomSpriteSheet';
import {
  WANDA_ANIMATION_FRAME_COUNTS,
  WANDA_SPRITE_WORLD_SCALE,
  wandaSpriteSheet,
  selectWandaAnimationSpec,
} from './WandaSpriteSheet';
import {
  STRANGE_ANIMATION_FRAME_COUNTS,
  STRANGE_SPRITE_WORLD_SCALE,
  strangeSpriteSheet,
  selectStrangeAnimationSpec,
} from './StrangeSpriteSheet';
import {
  ANTMAN_ANIMATION_FRAME_COUNTS,
  ANTMAN_SPRITE_WORLD_SCALE,
  antManSpriteSheet,
  selectAntManAnimationSpec,
} from './AntManSpriteSheet';
import {
  THOR_ANIMATION_FRAME_COUNTS,
  THOR_SPRITE_WORLD_SCALE,
  thorSpriteSheet,
  selectThorAnimationSpec,
} from './ThorSpriteSheet';
import {
  SHANGCHI_ANIMATION_FRAME_COUNTS,
  SHANGCHI_SPRITE_WORLD_SCALE,
  shangChiSpriteSheet,
  selectShangChiAnimationSpec,
} from './ShangChiSpriteSheet';
import {
  YELENA_ANIMATION_FRAME_COUNTS,
  YELENA_SPRITE_WORLD_SCALE,
  yelenaSpriteSheet,
  selectYelenaAnimationSpec,
} from './YelenaSpriteSheet';
import {
  HULK_ANIMATION_FRAME_COUNTS,
  HULK_SPRITE_WORLD_SCALE,
  hulkSpriteSheet,
  selectHulkAnimationSpec,
} from './HulkSpriteSheet';
import {
  CAP_ANIMATION_FRAME_COUNTS,
  CAP_SPRITE_WORLD_SCALE,
  capSpriteSheet,
  selectCapAnimationSpec,
} from './CapSpriteSheet';
import {
  SENTRY_ANIMATION_FRAME_COUNTS,
  SENTRY_SPRITE_WORLD_SCALE,
  sentrySpriteSheet,
  selectSentryAnimationSpec,
} from './SentrySpriteSheet';
import {
  CYCLOPS_ANIMATION_FRAME_COUNTS,
  CYCLOPS_SPRITE_WORLD_SCALE,
  cyclopsSpriteSheet,
  selectCyclopsAnimationSpec,
} from './CyclopsSpriteSheet';
import {
  REED_ANIMATION_FRAME_COUNTS,
  REED_SPRITE_WORLD_SCALE,
  reedSpriteSheet,
  selectReedAnimationSpec,
} from './ReedSpriteSheet';
import {
  GAMBLER_ANIMATION_FRAME_COUNTS,
  GAMBLER_SPRITE_WORLD_SCALE,
  gamblerSpriteSheet,
  selectGamblerAnimationSpec,
} from './GamblerSpriteSheet';
import {
  INVISIBLE_WOMAN_ANIMATION_FRAME_COUNTS,
  INVISIBLE_WOMAN_SPRITE_WORLD_SCALE,
  invisibleWomanSpriteSheet,
  selectInvisibleWomanAnimationSpec,
} from './InvisibleWomanSpriteSheet';
import {
  MAGNETO_ANIMATION_FRAME_COUNTS,
  MAGNETO_SPRITE_WORLD_SCALE,
  magnetoSpriteSheet,
  selectMagnetoAnimationSpec,
} from './MagnetoSpriteSheet';
import { ARENA_LEFT, ARENA_RIGHT } from './PhysicsSystem';
import {
  ActiveFighterBody,
  AreaEffectEntity,
  ArenaTheme,
  FighterBattleState,
  FighterId,
  FloatingDamageCue,
  PooledParticle,
  ProjectileEntity,
} from './types';

interface ThemePalette {
  skyTop: string;
  skyBottom: string;
  distantColor: string;
  midColor: string;
  floorTop: string;
  floorBottom: string;
  floorLine: string;
  accentGlow: string;
}

const ARENA_THEMES: Record<ArenaTheme, ThemePalette> = {
  latveria: {
    skyTop: '#080c10',
    skyBottom: '#13201b',
    distantColor: '#0e1714',
    midColor: '#15241f',
    floorTop: '#1a2026',
    floorBottom: '#0a0d11',
    floorLine: '#10b981',
    accentGlow: 'rgba(16, 185, 129, 0.16)',
  },
  bifrost: {
    skyTop: '#060c18',
    skyBottom: '#10263f',
    distantColor: '#0c1d33',
    midColor: '#132c4a',
    floorTop: '#1c2a3a',
    floorBottom: '#09111a',
    floorLine: '#38bdf8',
    accentGlow: 'rgba(56, 189, 248, 0.2)',
  },
  sokovia: {
    skyTop: '#12080d',
    skyBottom: '#2a111a',
    distantColor: '#1c0d14',
    midColor: '#29141d',
    floorTop: '#231b20',
    floorBottom: '#0e0a0c',
    floorLine: '#f43f5e',
    accentGlow: 'rgba(244, 63, 94, 0.18)',
  },
  sanctum: {
    skyTop: '#0d0914',
    skyBottom: '#241812',
    distantColor: '#19121a',
    midColor: '#261b18',
    floorTop: '#211c18',
    floorBottom: '#0c0908',
    floorLine: '#f59e0b',
    accentGlow: 'rgba(245, 158, 11, 0.18)',
  },
  helicarrier: {
    skyTop: '#09111b',
    skyBottom: '#192a3d',
    distantColor: '#122030',
    midColor: '#1b2d42',
    floorTop: '#242c37',
    floorBottom: '#0d1117',
    floorLine: '#22c55e',
    accentGlow: 'rgba(34, 197, 94, 0.16)',
  },
  battleworld: {
    skyTop: '#0a0612',
    skyBottom: '#261036',
    distantColor: '#190b26',
    midColor: '#251138',
    floorTop: '#1f182a',
    floorBottom: '#09060d',
    floorLine: '#a855f7',
    accentGlow: 'rgba(168, 85, 247, 0.22)',
  },
};

export interface RenderSceneData {
  theme: ArenaTheme;
  timeSec: number;
  cameraX: number;
  shakeX: number;
  shakeY: number;
  playerBody: ActiveFighterBody;
  playerState: FighterBattleState;
  enemyBody: ActiveFighterBody | null;
  enemyState: FighterBattleState | null;
  projectiles: ProjectileEntity[];
  areas: AreaEffectEntity[];
  particles: PooledParticle[];
  floatingCues: FloatingDamageCue[];
  reducedVfx: boolean;
}

export class GameRenderer {
  private width = 1280;
  private height = 720;
  private dpr = 1;
  private cachedKey = '';
  private cachedSkyGrad: CanvasGradient | null = null;
  private cachedFloorGrad: CanvasGradient | null = null;
  private flashScratchCanvas: HTMLCanvasElement | null = null;

  constructor() {}

  public preloadFighters(fighterIds: FighterId[]): void {
    const seen = new Set<FighterId>();
    for (const id of fighterIds) {
      if (seen.has(id)) continue;
      seen.add(id);
      switch (id) {
        case 'doctor-doom':
          doomSpriteSheet.ensureLoaded();
          break;
        case 'wanda':
          wandaSpriteSheet.ensureLoaded();
          break;
        case 'doctor-strange':
          strangeSpriteSheet.ensureLoaded();
          break;
        case 'ant-man':
          antManSpriteSheet.ensureLoaded();
          break;
        case 'thor':
          thorSpriteSheet.ensureLoaded();
          break;
        case 'shang-chi':
          shangChiSpriteSheet.ensureLoaded();
          break;
        case 'yelena':
          yelenaSpriteSheet.ensureLoaded();
          break;
        case 'hulk':
          hulkSpriteSheet.ensureLoaded();
          break;
        case 'captain-america':
          capSpriteSheet.ensureLoaded();
          break;
        case 'sentry':
          sentrySpriteSheet.ensureLoaded();
          break;
        case 'cyclops':
          cyclopsSpriteSheet.ensureLoaded();
          break;
        case 'reed-richards':
          reedSpriteSheet.ensureLoaded();
          break;
        case 'gambler':
          gamblerSpriteSheet.ensureLoaded();
          break;
        case 'invisible-woman':
          invisibleWomanSpriteSheet.ensureLoaded();
          break;
        case 'magneto':
          magnetoSpriteSheet.ensureLoaded();
          break;
      }
    }
  }

  public resize(canvas: HTMLCanvasElement, cssWidth: number, cssHeight: number): void {
    this.dpr = Math.min(1.5, window.devicePixelRatio || 1);
    this.width = Math.max(320, Math.floor(cssWidth));
    this.height = Math.max(240, Math.floor(cssHeight));
    canvas.width = Math.floor(this.width * this.dpr);
    canvas.height = Math.floor(this.height * this.dpr);
    this.cachedKey = '';
  }

  public render(ctx: CanvasRenderingContext2D, scene: RenderSceneData): void {
    ctx.save();
    ctx.scale(this.dpr, this.dpr);

    const palette = ARENA_THEMES[scene.theme] ?? ARENA_THEMES.latveria;
    const zoomBoost = scene.cameraX === -150 ? 1.28 : 1.0;
    const worldScale = Math.min(1.25, Math.max(0.68, this.width / 1220)) * zoomBoost;
    const floorScreenY = this.height * 0.78;

    const gradKey = `${this.width}x${this.height}:${scene.theme}`;
    if (this.cachedKey !== gradKey || !this.cachedSkyGrad || !this.cachedFloorGrad) {
      const skyGrad = ctx.createLinearGradient(0, 0, 0, floorScreenY);
      skyGrad.addColorStop(0, palette.skyTop);
      skyGrad.addColorStop(1, palette.skyBottom);
      this.cachedSkyGrad = skyGrad;

      const floorGrad = ctx.createLinearGradient(0, floorScreenY, 0, this.height);
      floorGrad.addColorStop(0, palette.floorTop);
      floorGrad.addColorStop(1, palette.floorBottom);
      this.cachedFloorGrad = floorGrad;
      this.cachedKey = gradKey;
    }

    // 1. Sky backdrop
    ctx.fillStyle = this.cachedSkyGrad;
    ctx.fillRect(0, 0, this.width, floorScreenY);

    // Subtle atmospheric horizon band
    ctx.fillStyle = palette.accentGlow;
    ctx.fillRect(0, floorScreenY - 90, this.width, 90);

    // 2. Parallax architectural skyline / spires
    this.drawParallaxArchitecture(ctx, palette, scene.cameraX, floorScreenY, scene.theme);

    // 3. Floor plane & crisp floor horizon line
    ctx.fillStyle = this.cachedFloorGrad;
    ctx.fillRect(0, floorScreenY, this.width, this.height - floorScreenY);

    // World space transform
    ctx.save();
    ctx.translate(
      this.width * 0.5 + scene.shakeX,
      floorScreenY + scene.shakeY
    );
    ctx.scale(worldScale, worldScale);
    ctx.translate(-scene.cameraX, 0);

    // Floor perspective markers & arena boundary pillars
    this.drawArenaFloorAndBounds(ctx, palette);

    // 4. Area effect telegraphs and shockwaves
    for (const area of scene.areas) {
      this.drawAreaEffect(ctx, area);
    }

    // 5. Fighters (draw non-attacking behind attacking, or enemy then player)
    if (scene.enemyBody && scene.enemyState) {
      this.drawFighter(ctx, scene.enemyBody, scene.enemyState, scene.timeSec);
    }
    this.drawFighter(ctx, scene.playerBody, scene.playerState, scene.timeSec);

    // 6. Projectiles with energy trails
    for (const proj of scene.projectiles) {
      this.drawProjectile(ctx, proj);
    }

    // 7. Pooled particles
    if (!scene.reducedVfx) {
      for (let i = 0; i < scene.particles.length; i++) {
        const pt = scene.particles[i];
        if (!pt.active) continue;
        const t = Math.max(0, 1 - pt.lifeMs / pt.maxLifeMs);
        ctx.globalAlpha = pt.alpha * t;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size * (0.4 + 0.6 * t), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    // 8. Floating damage / block / status cues
    for (const cue of scene.floatingCues) {
      const progress = cue.lifeMs / cue.maxLifeMs;
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - Math.pow(progress, 1.8));
      ctx.font = cue.isCrit ? '700 22px Oswald, sans-serif' : '700 17px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#05070a';
      ctx.strokeText(cue.text, cue.x, cue.y);
      ctx.fillStyle = cue.color;
      ctx.fillText(cue.text, cue.x, cue.y);
      ctx.restore();
    }

    ctx.restore();
    ctx.restore();
  }

  private drawParallaxArchitecture(
    ctx: CanvasRenderingContext2D,
    palette: ThemePalette,
    cameraX: number,
    floorY: number,
    theme: ArenaTheme
  ): void {
    // Distant layer (0.18x parallax)
    ctx.fillStyle = palette.distantColor;
    const farOffset = -(cameraX * 0.18) % 260;
    for (let x = farOffset - 260; x < this.width + 260; x += 260) {
      if (theme === 'bifrost') {
        ctx.beginPath();
        ctx.moveTo(x + 20, floorY);
        ctx.lineTo(x + 95, floorY - 250);
        ctx.lineTo(x + 170, floorY);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.fillRect(x + 18, floorY - 210, 74, 210);
        ctx.fillRect(x + 115, floorY - 155, 92, 155);
      }
    }

    // Midground pillars / ruins (0.42x parallax)
    ctx.fillStyle = palette.midColor;
    const midOffset = -(cameraX * 0.42) % 340;
    for (let x = midOffset - 340; x < this.width + 340; x += 340) {
      ctx.fillRect(x + 40, floorY - 125, 36, 125);
      ctx.fillRect(x + 32, floorY - 135, 52, 12);
      if (theme === 'sanctum') {
        ctx.strokeStyle = 'rgba(245, 158, 11, 0.14)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x + 190, floorY - 160, 48, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }

  private drawArenaFloorAndBounds(
    ctx: CanvasRenderingContext2D,
    palette: ThemePalette
  ): void {
    // Ground floor horizon line
    ctx.strokeStyle = palette.floorLine;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(ARENA_LEFT - 120, 0);
    ctx.lineTo(ARENA_RIGHT + 120, 0);
    ctx.stroke();

    // Perspective stone/metal grid lines on floor
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.lineWidth = 1.5;
    for (let gx = -600; gx <= 600; gx += 120) {
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx * 1.24, 180);
      ctx.stroke();
    }

    // Boundary energy pylons at ARENA_LEFT and ARENA_RIGHT
    for (const bx of [ARENA_LEFT - 16, ARENA_RIGHT + 16]) {
      ctx.fillStyle = '#11161d';
      ctx.fillRect(bx - 10, -190, 20, 190);
      ctx.fillStyle = palette.floorLine;
      ctx.globalAlpha = 0.55;
      ctx.fillRect(bx - 2, -180, 4, 175);
      ctx.globalAlpha = 1;
    }
  }

  private drawAreaEffect(ctx: CanvasRenderingContext2D, area: AreaEffectEntity): void {
    const progress = Math.min(1, area.elapsedMs / area.durationMs);
    ctx.save();
    if (!area.triggered) {
      // Warning telegraph ring before detonation
      const tRatio = Math.min(1, area.elapsedMs / Math.max(1, area.telegraphMs));
      ctx.strokeStyle = area.color;
      ctx.lineWidth = 2.5;
      ctx.globalAlpha = 0.45 + 0.4 * tRatio;
      ctx.beginPath();
      ctx.ellipse(area.x, -4, area.radius * tRatio, 16 * tRatio, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      const burstAlpha = Math.max(0, 1 - progress);
      ctx.globalAlpha = burstAlpha * 0.65;
      ctx.fillStyle = area.color;
      ctx.beginPath();
      ctx.ellipse(area.x, -6, area.radius * (0.7 + 0.35 * progress), 26, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.globalAlpha = burstAlpha * 0.75;
      ctx.beginPath();
      ctx.arc(area.x, -12, area.radius * (0.5 + 0.5 * progress), Math.PI, 0);
      ctx.stroke();
    }
    ctx.restore();
  }

  private drawProjectile(ctx: CanvasRenderingContext2D, p: ProjectileEntity): void {
    ctx.save();
    const dir = p.vx >= 0 ? 1 : -1;

    if (p.ownerId === 'doctor-doom' && p.inflictStatus !== 'telekinesis') {
      const vfx = doomSpriteSheet.getVfxSprite(p.isUltimate ? 'energyWaveVfx' : 'energyBlastVfx');
      if (vfx) {
        const sc = p.isUltimate ? 0.65 : 0.42;
        const dw = vfx.canvas.width * sc;
        const dh = vfx.canvas.height * sc;
        ctx.translate(p.x, p.y);
        ctx.scale(dir, 1);
        ctx.drawImage(vfx.canvas, -dw * 0.62, -dh * 0.5, dw, dh);
        ctx.restore();
        return;
      }
    }

    if (p.ownerId === 'wanda' && p.inflictStatus !== 'telekinesis') {
      const vfx = wandaSpriteSheet.getVfxSprite('chaosBlastVfx');
      if (vfx) {
        const sc = p.isUltimate ? 0.85 : p.radius >= 18 ? 0.55 : 0.36;
        const dw = vfx.canvas.width * sc;
        const dh = vfx.canvas.height * sc;
        ctx.translate(p.x, p.y);
        ctx.scale(dir, 1);
        ctx.drawImage(vfx.canvas, -dw * 0.78, -dh * 0.5, dw, dh);
        ctx.restore();
        return;
      }
    }

    if (p.ownerId === 'ant-man' && p.inflictStatus !== 'telekinesis') {
      const vfx = antManSpriteSheet.getVfxSprite('shrinkDiscVfx');
      if (vfx) {
        const sc = p.isUltimate ? 0.72 : 0.52;
        const dw = vfx.canvas.width * sc;
        const dh = vfx.canvas.height * sc;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.lifeMs * 0.016 * dir);
        ctx.drawImage(vfx.canvas, -dw * 0.5, -dh * 0.5, dw, dh);
        ctx.restore();
        return;
      }
    }

    if (p.ownerId === 'thor' && p.inflictStatus !== 'telekinesis') {
      const vfx = thorSpriteSheet.getVfxSprite('axeThrowVfx');
      if (vfx) {
        const sc = p.isUltimate ? 0.72 : 0.52;
        const dw = vfx.canvas.width * sc;
        const dh = vfx.canvas.height * sc;
        ctx.translate(p.x, p.y);
        ctx.scale(dir, 1);
        ctx.drawImage(vfx.canvas, -dw * 0.72, -dh * 0.5, dw, dh);
        ctx.restore();
        return;
      }
    }

    if (p.ownerId === 'shang-chi' && p.inflictStatus !== 'telekinesis') {
      const vfx = shangChiSpriteSheet.getVfxSprite('tenRingsVfx');
      if (vfx) {
        const sc = p.isUltimate ? 0.8 : 0.6;
        const dw = vfx.canvas.width * sc;
        const dh = vfx.canvas.height * sc;
        ctx.translate(p.x, p.y);
        ctx.scale(dir, 1);
        ctx.drawImage(vfx.canvas, -dw * 0.76, -dh * 0.5, dw, dh);
        ctx.restore();
        return;
      }
    }

    if (p.ownerId === 'yelena' && p.inflictStatus !== 'telekinesis') {
      const vfx = yelenaSpriteSheet.getVfxSprite('widowDaggerVfx');
      if (vfx) {
        const sc = p.isUltimate ? 0.7 : 0.52;
        const dw = vfx.canvas.width * sc;
        const dh = vfx.canvas.height * sc;
        ctx.translate(p.x, p.y);
        ctx.scale(dir, 1);
        ctx.drawImage(vfx.canvas, -dw * 0.75, -dh * 0.5, dw, dh);
        ctx.restore();
        return;
      }
    }

    if (p.ownerId === 'captain-america' && p.inflictStatus !== 'telekinesis') {
      const vfx = capSpriteSheet.getVfxSprite('shieldThrowVfx');
      if (vfx) {
        const sc = p.isUltimate ? 0.78 : 0.62;
        const dw = vfx.canvas.width * sc;
        const dh = vfx.canvas.height * sc;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.lifeMs * 0.018 * dir);
        ctx.drawImage(vfx.canvas, -dw * 0.5, -dh * 0.5, dw, dh);
        ctx.restore();
        return;
      }
    }

    if (p.ownerId === 'sentry' && p.inflictStatus !== 'telekinesis') {
      const len = p.isUltimate ? 118 : 74;
      const tailGrad = ctx.createLinearGradient(p.x - dir * len, p.y, p.x, p.y);
      tailGrad.addColorStop(0, 'rgba(245, 158, 11, 0)');
      tailGrad.addColorStop(0.55, 'rgba(251, 191, 36, 0.55)');
      tailGrad.addColorStop(1, '#fef08a');
      ctx.strokeStyle = tailGrad;
      ctx.lineWidth = p.radius * 1.1;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(p.x - dir * len, p.y);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.lifeMs * 0.012 * dir);
      ctx.fillStyle = '#fde047';
      ctx.globalAlpha = 0.72;
      for (let i = 0; i < 6; i++) {
        ctx.rotate(Math.PI / 3);
        ctx.beginPath();
        ctx.moveTo(0, -p.radius * 0.35);
        ctx.lineTo(p.radius * 1.55, 0);
        ctx.lineTo(0, p.radius * 0.35);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      const orbGrad = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.radius * 1.35);
      orbGrad.addColorStop(0, '#ffffff');
      orbGrad.addColorStop(0.45, '#fef08a');
      orbGrad.addColorStop(0.8, '#f59e0b');
      orbGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = orbGrad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius * 1.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }

    if (p.ownerId === 'cyclops' && p.inflictStatus !== 'telekinesis') {
      const targetLen = p.isUltimate ? 112 : p.radius >= 16 ? 54 : 38;
      const elapsedSec = Math.max(0, (p.maxLifeMs - p.lifeMs) / 1000);
      const beamLen = Math.min(targetLen, Math.max(12, Math.abs(p.vx) * elapsedSec * 0.45));
      const py = p.y - 12;
      const beamHalfW = p.isUltimate ? p.radius * 0.82 : p.radius * 0.6;
      const outerGrad = ctx.createLinearGradient(p.x - dir * beamLen, py, p.x + dir * 12, py);
      outerGrad.addColorStop(0, 'rgba(220, 38, 38, 0)');
      outerGrad.addColorStop(0.25, 'rgba(239, 68, 68, 0.72)');
      outerGrad.addColorStop(0.85, '#f87171');
      outerGrad.addColorStop(1, '#fecaca');

      ctx.strokeStyle = outerGrad;
      ctx.lineWidth = beamHalfW * 2.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(p.x - dir * beamLen, py);
      ctx.lineTo(p.x, py);
      ctx.stroke();

      // White-hot inner optic core
      ctx.strokeStyle = '#fff1f2';
      ctx.lineWidth = Math.max(3, beamHalfW * 0.82);
      ctx.beginPath();
      ctx.moveTo(p.x - dir * beamLen * 0.82, py);
      ctx.lineTo(p.x, py);
      ctx.stroke();

      // Concussive shock rings around beam head
      ctx.strokeStyle = '#fca5a5';
      ctx.lineWidth = p.isUltimate ? 2.6 : 1.8;
      ctx.globalAlpha = 0.78;
      for (let r = 0; r < (p.isUltimate ? 3 : 2); r++) {
        const ringOffset = r * (p.isUltimate ? 44 : 30);
        if (ringOffset > beamLen * 0.8) continue;
        const ringX = p.x - dir * ringOffset;
        ctx.beginPath();
        ctx.ellipse(ringX, py, 4.5, beamHalfW * (1.28 - r * 0.16), 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Leading tip flare
      const tipGrad = ctx.createRadialGradient(p.x, py, 1, p.x, py, p.radius * 1.35);
      tipGrad.addColorStop(0, '#ffffff');
      tipGrad.addColorStop(0.45, '#fca5a5');
      tipGrad.addColorStop(0.8, '#ef4444');
      tipGrad.addColorStop(1, 'rgba(220, 38, 38, 0)');
      ctx.globalAlpha = 1;
      ctx.fillStyle = tipGrad;
      ctx.beginPath();
      ctx.arc(p.x, py, p.radius * 1.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }

    if (p.ownerId === 'reed-richards' && p.inflictStatus !== 'telekinesis') {
      const len = p.isUltimate ? 88 : 54;
      const tailGrad = ctx.createLinearGradient(p.x - dir * len, p.y, p.x, p.y);
      tailGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
      tailGrad.addColorStop(0.55, 'rgba(125, 211, 252, 0.55)');
      tailGrad.addColorStop(1, '#bae6fd');
      ctx.strokeStyle = tailGrad;
      ctx.lineWidth = p.radius * 0.9;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(p.x - dir * len, p.y);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();

      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, p.radius * 1.25, p.radius * 0.72, p.lifeMs * 0.015 * dir, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#e0f2fe';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, p.radius * 0.82, p.radius * 0.45, -p.lifeMs * 0.015 * dir, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      return;
    }

    if (p.ownerId === 'gambler' && p.inflictStatus !== 'telekinesis') {
      const tailLen = p.isUltimate ? 84 : 52;
      const tailGrad = ctx.createLinearGradient(p.x - dir * tailLen, p.y, p.x, p.y);
      tailGrad.addColorStop(0, 'rgba(168, 85, 247, 0)');
      tailGrad.addColorStop(0.55, 'rgba(217, 70, 239, 0.55)');
      tailGrad.addColorStop(1, '#f5d0fe');
      ctx.strokeStyle = tailGrad;
      ctx.lineWidth = p.radius * 0.85;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(p.x - dir * tailLen, p.y);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.lifeMs * 0.022 * dir);
      const cw = p.radius * 1.45;
      const ch = p.radius * 1.95;
      ctx.fillStyle = '#fdf4ff';
      ctx.strokeStyle = '#c026d3';
      ctx.lineWidth = 2.4;
      ctx.fillRect(-cw * 0.5, -ch * 0.5, cw, ch);
      ctx.strokeRect(-cw * 0.5, -ch * 0.5, cw, ch);

      ctx.fillStyle = '#a21caf';
      ctx.beginPath();
      ctx.moveTo(0, -ch * 0.28);
      ctx.lineTo(cw * 0.28, 0);
      ctx.lineTo(0, ch * 0.28);
      ctx.lineTo(-cw * 0.28, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      ctx.restore();
      return;
    }

    if (p.ownerId === 'invisible-woman' && p.inflictStatus !== 'telekinesis') {
      const isForceDisk = p.radius >= 15;
      const tailLen = isForceDisk ? 62 : 76;
      const tailGrad = ctx.createLinearGradient(p.x - dir * tailLen, p.y, p.x, p.y);
      tailGrad.addColorStop(0, 'rgba(34, 211, 238, 0)');
      tailGrad.addColorStop(0.55, 'rgba(103, 232, 249, 0.65)');
      tailGrad.addColorStop(1, '#cffafe');
      ctx.strokeStyle = tailGrad;
      ctx.lineWidth = isForceDisk ? p.radius * 0.78 : p.radius * 0.65;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(p.x - dir * tailLen, p.y);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();

      ctx.save();
      ctx.translate(p.x, p.y);
      if (isForceDisk) {
        const orbGrad = ctx.createRadialGradient(-p.radius * 0.3, -p.radius * 0.3, 2, 0, 0, p.radius * 1.15);
        orbGrad.addColorStop(0, 'rgba(236, 254, 255, 0.92)');
        orbGrad.addColorStop(0.55, 'rgba(34, 211, 238, 0.58)');
        orbGrad.addColorStop(1, 'rgba(8, 145, 178, 0.85)');
        ctx.fillStyle = orbGrad;
        ctx.strokeStyle = '#a5f3fc';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(0, 0, p.radius * 1.05, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.rotate(p.lifeMs * 0.014 * dir);
        ctx.strokeStyle = 'rgba(224, 242, 254, 0.85)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(0, 0, p.radius * 0.72, -0.5, 1.3);
        ctx.stroke();
      } else {
        ctx.fillStyle = '#cffafe';
        ctx.strokeStyle = '#06b6d4';
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(dir * p.radius * 1.9, 0);
        ctx.lineTo(-dir * p.radius * 0.8, -p.radius * 0.52);
        ctx.lineTo(-dir * p.radius * 0.35, 0);
        ctx.lineTo(-dir * p.radius * 0.8, p.radius * 0.52);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();
      ctx.restore();
      return;
    }

    if (p.ownerId === 'magneto' && p.inflictStatus !== 'telekinesis') {
      const tailLen = 68;
      const tailGrad = ctx.createLinearGradient(p.x - dir * tailLen, p.y, p.x, p.y);
      tailGrad.addColorStop(0, 'rgba(220, 38, 38, 0)');
      tailGrad.addColorStop(0.55, 'rgba(248, 113, 113, 0.58)');
      tailGrad.addColorStop(1, '#f8fafc');
      ctx.strokeStyle = tailGrad;
      ctx.lineWidth = p.radius * 0.72;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(p.x - dir * tailLen, p.y);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.lifeMs * 0.025 * dir);
      const pw = p.radius * 1.45;
      const ph = p.radius * 0.72;
      ctx.fillStyle = '#cbd5e1';
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2;
      ctx.fillRect(-pw * 0.6, -ph - 2, pw, ph);
      ctx.strokeRect(-pw * 0.6, -ph - 2, pw, ph);
      ctx.rotate(Math.PI * 0.38);
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(-pw * 0.45, 2, pw * 0.95, ph * 0.9);
      ctx.strokeRect(-pw * 0.45, 2, pw * 0.95, ph * 0.9);
      ctx.restore();
      ctx.restore();
      return;
    }

    // Motion trail
    const trailGrad = ctx.createLinearGradient(p.x - dir * 68, p.y, p.x, p.y);
    trailGrad.addColorStop(0, 'rgba(0,0,0,0)');
    trailGrad.addColorStop(1, p.color);
    ctx.strokeStyle = trailGrad;
    ctx.lineWidth = p.radius * 1.15;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(p.x - dir * (p.isUltimate ? 110 : 54), p.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();

    // Outer energy glow
    ctx.fillStyle = p.color;
    ctx.globalAlpha = 0.42;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius * 1.45, 0, Math.PI * 2);
    ctx.fill();

    // Core orb
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius * 0.62, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  private drawFighter(
    ctx: CanvasRenderingContext2D,
    body: ActiveFighterBody,
    state: FighterBattleState,
    timeSec: number
  ): void {
    const def = getFighterDef(body.fighterId);
    const vis = def.visual;
    const sc = vis.scale;

    ctx.save();

    const isEntering = body.entranceTimerMs > 0 && body.entranceDurationMs > 0;
    const entP = isEntering
      ? Math.max(0, Math.min(1, 1 - body.entranceTimerMs / body.entranceDurationMs))
      : 1;

    let entOffsetX = 0;
    let entOffsetY = 0;
    let entAlpha = 1;
    let entScaleX = 1;
    let entScaleY = 1;

    if (isEntering) {
      const style = body.entranceStyle;
      if (style === 'emerald-portal' && body.fighterId === 'doctor-doom') {
        entOffsetX = 0;
        entAlpha = 1;
      } else if (style === 'sling-ring' && body.fighterId === 'doctor-strange' && strangeSpriteSheet.isSpritesReady()) {
        entOffsetX = 0;
        entAlpha = 1;
      } else if (style === 'emerald-portal' || style === 'sling-ring') {
        entOffsetX = -body.facing * 52 * (1 - entP);
        entAlpha = Math.min(1, entP * 2.2);
      } else if (style === 'meteor-slam') {
        if (body.fighterId === 'hulk' && hulkSpriteSheet.isSpritesReady()) {
          entOffsetY = 0;
        } else {
          const dropT = Math.min(1, entP / 0.48);
          entOffsetY = -420 * (1 - dropT * dropT);
          if (entP >= 0.48 && entP < 0.68) {
            entScaleX = 1.24;
            entScaleY = 0.78;
          }
        }
      } else if (style === 'chaos-levitate') {
        entOffsetY =
          body.fighterId === 'wanda' && wandaSpriteSheet.isSpritesReady()
            ? 0
            : -145 * Math.pow(1 - entP, 1.3);
      } else if (style === 'bifrost-thunder') {
        if (body.fighterId === 'thor' && thorSpriteSheet.isSpritesReady()) {
          entOffsetY = 0;
        } else {
          const dropT = Math.min(1, entP / 0.42);
          entOffsetY = -360 * (1 - dropT);
        }
      } else if (style === 'shield-drop') {
        if (body.fighterId === 'captain-america' && capSpriteSheet.isSpritesReady()) {
          entOffsetY = 0;
          if (entP < 0.18) {
            entOffsetX = -body.facing * 90 * (1 - entP / 0.18);
          }
        } else {
          const dropT = Math.min(1, entP / 0.46);
          entOffsetY = -280 * (1 - dropT * dropT);
          if (entP >= 0.46 && entP < 0.65) {
            entScaleX = 1.18;
            entScaleY = 0.84;
          }
        }
      } else if (style === 'grapnel-drop') {
        if (body.fighterId === 'yelena' && yelenaSpriteSheet.isSpritesReady()) {
          entOffsetY = 0;
        } else {
          const dropT = Math.min(1, entP / 0.6);
          entOffsetY = -280 * (1 - dropT);
        }
      } else if (style === 'solar-descent') {
        entOffsetY =
          body.fighterId === 'sentry' && sentrySpriteSheet.isSpritesReady()
            ? 0
            : -230 * Math.pow(1 - entP, 1.4);
      } else if (style === 'elastic-bounce') {
        if (body.fighterId === 'reed-richards' && reedSpriteSheet.isSpritesReady()) {
          entOffsetX = 0;
          entOffsetY = 0;
          entScaleX = 1;
          entScaleY = 1;
        } else {
          const snapT = Math.min(1, entP / 0.7);
          entOffsetX = -body.facing * 175 * Math.pow(1 - snapT, 2);
          if (entP < 0.7) {
            entScaleX = 1.35;
            entScaleY = 0.82;
          }
        }
      } else if (style === 'psionic-uncloak') {
        if (body.fighterId === 'invisible-woman' && invisibleWomanSpriteSheet.isSpritesReady()) {
          entOffsetX = 0;
          entAlpha = 1;
        } else {
          entAlpha = 0.08 + 0.92 * entP;
        }
      } else if (style === 'optic-flash') {
        entOffsetX =
          body.fighterId === 'cyclops' && cyclopsSpriteSheet.isSpritesReady()
            ? 0
            : -body.facing * 36 * (1 - entP);
      } else if (style === 'magnetic-levitation') {
        if (body.fighterId === 'magneto' && magnetoSpriteSheet.isSpritesReady()) {
          entOffsetX = 0;
          entOffsetY = 0;
          entAlpha = 1;
        } else {
          entOffsetY = -110 * Math.pow(1 - entP, 1.4);
          entAlpha = Math.min(1, entP * 2);
        }
      } else if (style === 'pym-grow') {
        if (body.fighterId === 'ant-man' && antManSpriteSheet.isSpritesReady()) {
          entScaleX = 1;
          entScaleY = 1;
        } else {
          const growT = Math.min(1, entP / 0.72);
          const s = 0.16 + 0.84 * (1 - Math.pow(1 - growT, 2));
          entScaleX = s;
          entScaleY = s;
        }
      } else if (style === 'ring-spiral') {
        if (body.fighterId === 'shang-chi' && shangChiSpriteSheet.isSpritesReady()) {
          entOffsetY = 0;
        } else {
          const dropT = Math.min(1, entP / 0.56);
          entOffsetY = -210 * (1 - dropT * dropT);
        }
      } else if (style === 'card-scatter') {
        if (body.fighterId === 'gambler' && gamblerSpriteSheet.isSpritesReady()) {
          entOffsetX = 0;
          entAlpha = 1;
        } else {
          entOffsetX = -body.facing * 42 * (1 - entP);
          entAlpha = Math.min(1, entP * 1.8);
        }
      }
    }

    // Ground contact shadow (always at y=0, scales down slightly when airborne)
    const effectiveY = body.y + entOffsetY;
    const effectiveX = body.x + entOffsetX;
    const heightRatio = Math.max(0.28, 1 + effectiveY / 320);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.46)';
    ctx.beginPath();
    ctx.ellipse(effectiveX, 2, 26 * sc * heightRatio, 6.5 * heightRatio, 0, 0, Math.PI * 2);
    ctx.fill();

    // Background arrival effects (portals, beams, craters, frost shards)
    if (isEntering) {
      this.drawArrivalEffects(ctx, body, entP, sc, timeSec, 'back');
    }

    // Apply fighter local transform with feet anchored at (effectiveX, effectiveY)
    ctx.globalAlpha = entAlpha;
    ctx.translate(effectiveX, effectiveY);
    ctx.scale(body.facing * body.squashX * sc * entScaleX, body.squashY * sc * entScaleY);

    // Defeated fallen silhouette (or Doom/Wanda hand-drawn defeated poses)
    if (body.animState === 'defeated' || state.isDefeated) {
      if (body.fighterId === 'doctor-doom') {
        const defFrame = doomSpriteSheet.getAnimationFrame(
          'defeated',
          Math.min(17, Math.floor((body.animTimerMs || 400) / 24))
        );
        if (defFrame) {
          const s = DOOM_SPRITE_WORLD_SCALE;
          ctx.drawImage(
            defFrame.canvas,
            -defFrame.anchorX * s,
            -defFrame.footY * s,
            defFrame.canvas.width * s,
            defFrame.canvas.height * s
          );
          ctx.restore();
          return;
        }
      }
      if (body.fighterId === 'wanda') {
        const defFrame = wandaSpriteSheet.getAnimationFrame(
          'defeated',
          Math.min(17, Math.floor((body.animTimerMs || 400) / 24))
        );
        if (defFrame) {
          const s = WANDA_SPRITE_WORLD_SCALE;
          ctx.drawImage(
            defFrame.canvas,
            -defFrame.anchorX * s,
            -defFrame.footY * s,
            defFrame.canvas.width * s,
            defFrame.canvas.height * s
          );
          ctx.restore();
          return;
        }
      }
      if (body.fighterId === 'doctor-strange') {
        const defFrame = strangeSpriteSheet.getAnimationFrame(
          'defeated',
          Math.min(17, Math.floor((body.animTimerMs || 400) / 24))
        );
        if (defFrame) {
          const s = STRANGE_SPRITE_WORLD_SCALE;
          ctx.drawImage(
            defFrame.canvas,
            -defFrame.anchorX * s,
            -defFrame.footY * s,
            defFrame.canvas.width * s,
            defFrame.canvas.height * s
          );
          ctx.restore();
          return;
        }
      }
      if (body.fighterId === 'ant-man') {
        const defFrame = antManSpriteSheet.getAnimationFrame(
          'defeated',
          Math.min(17, Math.floor((body.animTimerMs || 400) / 24))
        );
        if (defFrame) {
          const s = ANTMAN_SPRITE_WORLD_SCALE;
          ctx.drawImage(
            defFrame.canvas,
            -defFrame.anchorX * s,
            -defFrame.footY * s,
            defFrame.canvas.width * s,
            defFrame.canvas.height * s
          );
          ctx.restore();
          return;
        }
      }
      if (body.fighterId === 'thor') {
        const defFrame = thorSpriteSheet.getAnimationFrame(
          'defeated',
          Math.min(17, Math.floor((body.animTimerMs || 400) / 24))
        );
        if (defFrame) {
          const s = THOR_SPRITE_WORLD_SCALE;
          ctx.drawImage(
            defFrame.canvas,
            -defFrame.anchorX * s,
            -defFrame.footY * s,
            defFrame.canvas.width * s,
            defFrame.canvas.height * s
          );
          ctx.restore();
          return;
        }
      }
      if (body.fighterId === 'shang-chi') {
        const defFrame = shangChiSpriteSheet.getAnimationFrame(
          'defeated',
          Math.min(17, Math.floor((body.animTimerMs || 400) / 24))
        );
        if (defFrame) {
          const s = SHANGCHI_SPRITE_WORLD_SCALE;
          ctx.drawImage(
            defFrame.canvas,
            -defFrame.anchorX * s,
            -defFrame.footY * s,
            defFrame.canvas.width * s,
            defFrame.canvas.height * s
          );
          ctx.restore();
          return;
        }
      }
      if (body.fighterId === 'yelena') {
        const defFrame = yelenaSpriteSheet.getAnimationFrame(
          'defeated',
          Math.min(17, Math.floor((body.animTimerMs || 400) / 24))
        );
        if (defFrame) {
          const s = YELENA_SPRITE_WORLD_SCALE;
          ctx.drawImage(
            defFrame.canvas,
            -defFrame.anchorX * s,
            -defFrame.footY * s,
            defFrame.canvas.width * s,
            defFrame.canvas.height * s
          );
          ctx.restore();
          return;
        }
      }
      if (body.fighterId === 'hulk') {
        const defFrame = hulkSpriteSheet.getAnimationFrame(
          'defeated',
          Math.min(17, Math.floor((body.animTimerMs || 400) / 24))
        );
        if (defFrame) {
          const s = HULK_SPRITE_WORLD_SCALE;
          ctx.drawImage(
            defFrame.canvas,
            -defFrame.anchorX * s,
            -defFrame.footY * s,
            defFrame.canvas.width * s,
            defFrame.canvas.height * s
          );
          ctx.restore();
          return;
        }
      }
      if (body.fighterId === 'captain-america') {
        const defFrame = capSpriteSheet.getAnimationFrame(
          'defeated',
          Math.min(17, Math.floor((body.animTimerMs || 400) / 24))
        );
        if (defFrame) {
          const s = CAP_SPRITE_WORLD_SCALE;
          ctx.drawImage(
            defFrame.canvas,
            -defFrame.anchorX * s,
            -defFrame.footY * s,
            defFrame.canvas.width * s,
            defFrame.canvas.height * s
          );
          ctx.restore();
          return;
        }
      }
      if (body.fighterId === 'sentry') {
        const defFrame = sentrySpriteSheet.getAnimationFrame(
          'defeated',
          Math.min(17, Math.floor((body.animTimerMs || 400) / 24))
        );
        if (defFrame) {
          const s = SENTRY_SPRITE_WORLD_SCALE;
          ctx.drawImage(
            defFrame.canvas,
            -defFrame.anchorX * s,
            -defFrame.footY * s,
            defFrame.canvas.width * s,
            defFrame.canvas.height * s
          );
          ctx.restore();
          return;
        }
      }
      if (body.fighterId === 'cyclops') {
        const defFrame = cyclopsSpriteSheet.getAnimationFrame(
          'defeated',
          Math.min(17, Math.floor((body.animTimerMs || 400) / 24))
        );
        if (defFrame) {
          const s = CYCLOPS_SPRITE_WORLD_SCALE;
          ctx.drawImage(
            defFrame.canvas,
            -defFrame.anchorX * s,
            -defFrame.footY * s,
            defFrame.canvas.width * s,
            defFrame.canvas.height * s
          );
          ctx.restore();
          return;
        }
      }
      if (body.fighterId === 'reed-richards') {
        const defFrame = reedSpriteSheet.getAnimationFrame(
          'defeated',
          Math.min(17, Math.floor((body.animTimerMs || 400) / 24))
        );
        if (defFrame) {
          const s = REED_SPRITE_WORLD_SCALE;
          ctx.drawImage(
            defFrame.canvas,
            -defFrame.anchorX * s,
            -defFrame.footY * s,
            defFrame.canvas.width * s,
            defFrame.canvas.height * s
          );
          ctx.restore();
          return;
        }
      }
      if (body.fighterId === 'gambler') {
        const defFrame = gamblerSpriteSheet.getAnimationFrame(
          'defeated',
          Math.min(17, Math.floor((body.animTimerMs || 400) / 24))
        );
        if (defFrame) {
          const s = GAMBLER_SPRITE_WORLD_SCALE;
          ctx.drawImage(
            defFrame.canvas,
            -defFrame.anchorX * s,
            -defFrame.footY * s,
            defFrame.canvas.width * s,
            defFrame.canvas.height * s
          );
          ctx.restore();
          return;
        }
      }
      if (body.fighterId === 'invisible-woman') {
        const defFrame = invisibleWomanSpriteSheet.getAnimationFrame(
          'defeated',
          Math.min(17, Math.floor((body.animTimerMs || 400) / 24))
        );
        if (defFrame) {
          const s = INVISIBLE_WOMAN_SPRITE_WORLD_SCALE;
          ctx.drawImage(
            defFrame.canvas,
            -defFrame.anchorX * s,
            -defFrame.footY * s,
            defFrame.canvas.width * s,
            defFrame.canvas.height * s
          );
          ctx.restore();
          return;
        }
      }
      if (body.fighterId === 'magneto') {
        const defFrame = magnetoSpriteSheet.getAnimationFrame(
          'defeated',
          Math.min(19, Math.floor((body.animTimerMs || 400) / 24))
        );
        if (defFrame) {
          const s = MAGNETO_SPRITE_WORLD_SCALE;
          ctx.drawImage(
            defFrame.canvas,
            -defFrame.anchorX * s,
            -defFrame.footY * s,
            defFrame.canvas.width * s,
            defFrame.canvas.height * s
          );
          ctx.restore();
          return;
        }
      }
      this.drawDefeatedStickman(ctx, vis);
      ctx.restore();
      return;
    }

    // Active status auras (Shield, Rage, Telekinesis, Bind, Counter)
    if (state.buffs.rageMs > 0) {
      ctx.save();
      ctx.strokeStyle = '#4ade80';
      ctx.lineWidth = 2.5;
      ctx.globalAlpha = 0.45 + 0.25 * Math.sin(timeSec * 14);
      ctx.beginPath();
      ctx.ellipse(0, -56, 36, 62, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    if (state.buffs.telekinesisMs > 0 || state.buffs.bindMs > 0) {
      ctx.save();
      ctx.strokeStyle = state.buffs.telekinesisMs > 0 ? '#f43f5e' : '#f59e0b';
      ctx.lineWidth = 2.5;
      for (let r = -22; r >= -82; r -= 24) {
        ctx.beginPath();
        ctx.ellipse(0, r, 22, 7, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Doctor Doom high-detail 16-30 frame character model animations
    if (body.fighterId === 'doctor-doom') {
      const teleportCount = DOOM_ANIMATION_FRAME_COUNTS.teleport;
      const animSpec =
        isEntering && body.entranceStyle === 'emerald-portal'
          ? {
              key: 'teleport' as const,
              frameIndex: Math.min(teleportCount - 1, Math.floor(entP * teleportCount)),
            }
          : selectDoomAnimationSpec(body, state);
      const frame = doomSpriteSheet.getAnimationFrame(animSpec.key, animSpec.frameIndex);
      if (frame) {
        const s = DOOM_SPRITE_WORLD_SCALE;
        const drawX = -frame.anchorX * s;
        const drawY = -frame.footY * s;
        const drawW = frame.canvas.width * s;
        const drawH = frame.canvas.height * s;

        ctx.drawImage(frame.canvas, drawX, drawY, drawW, drawH);

        if (body.flashMs > 0) {
          this.drawSpriteHitFlash(ctx, frame.canvas, drawX, drawY, drawW, drawH);
        }

        if (body.blocking || state.buffs.shieldMs > 0 || state.buffs.counterMs > 0) {
          ctx.save();
          const shieldColor =
            state.buffs.counterMs > 0
              ? '#fcd34d'
              : state.buffs.shieldMs > 0
              ? vis.energyColor
              : '#93c5fd';
          ctx.strokeStyle = shieldColor;
          ctx.lineWidth = 2.5;
          ctx.globalAlpha = 0.55;
          ctx.beginPath();
          ctx.arc(16, -56, 46, -Math.PI * 0.42, Math.PI * 0.42);
          ctx.stroke();
          ctx.restore();
        }

        ctx.restore();
        if (isEntering) {
          this.drawArrivalEffects(ctx, body, entP, sc, timeSec, 'front');
        }
        return;
      }
    }

    // Scarlet Witch (Wanda) high-detail 16-30 frame chaos hex sprite animations
    if (body.fighterId === 'wanda') {
      const teleportCount = WANDA_ANIMATION_FRAME_COUNTS.teleport;
      const animSpec =
        isEntering && body.entranceStyle === 'chaos-levitate'
          ? {
              key: 'teleport' as const,
              frameIndex: Math.min(teleportCount - 1, Math.floor(entP * teleportCount)),
            }
          : selectWandaAnimationSpec(body, state);
      const frame = wandaSpriteSheet.getAnimationFrame(animSpec.key, animSpec.frameIndex);
      if (frame) {
        const s = WANDA_SPRITE_WORLD_SCALE;
        const drawX = -frame.anchorX * s;
        const drawY = -frame.footY * s;
        const drawW = frame.canvas.width * s;
        const drawH = frame.canvas.height * s;

        ctx.drawImage(frame.canvas, drawX, drawY, drawW, drawH);

        if (body.flashMs > 0) {
          this.drawSpriteHitFlash(ctx, frame.canvas, drawX, drawY, drawW, drawH);
        }

        if (body.blocking || state.buffs.shieldMs > 0 || state.buffs.counterMs > 0) {
          ctx.save();
          const shieldColor =
            state.buffs.counterMs > 0
              ? '#fcd34d'
              : state.buffs.shieldMs > 0
              ? vis.energyColor
              : '#fda4af';
          ctx.strokeStyle = shieldColor;
          ctx.lineWidth = 2.5;
          ctx.globalAlpha = 0.6;
          ctx.beginPath();
          ctx.arc(14, -52, 42, -Math.PI * 0.42, Math.PI * 0.42);
          ctx.stroke();
          ctx.restore();
        }

        ctx.restore();
        if (isEntering) {
          this.drawArrivalEffects(ctx, body, entP, sc, timeSec, 'front');
        }
        return;
      }
    }

    // Doctor Strange high-detail 16-30 frame mystic sorcerer sprite animations
    if (body.fighterId === 'doctor-strange') {
      const teleportCount = STRANGE_ANIMATION_FRAME_COUNTS.teleport;
      const animSpec =
        isEntering && body.entranceStyle === 'sling-ring'
          ? {
              key: 'teleport' as const,
              frameIndex: Math.min(teleportCount - 1, Math.floor(entP * teleportCount)),
            }
          : selectStrangeAnimationSpec(body, state);
      const frame = strangeSpriteSheet.getAnimationFrame(animSpec.key, animSpec.frameIndex);
      if (frame) {
        const s = STRANGE_SPRITE_WORLD_SCALE;
        const drawX = -frame.anchorX * s;
        const drawY = -frame.footY * s;
        const drawW = frame.canvas.width * s;
        const drawH = frame.canvas.height * s;

        ctx.drawImage(frame.canvas, drawX, drawY, drawW, drawH);

        if (body.flashMs > 0) {
          this.drawSpriteHitFlash(ctx, frame.canvas, drawX, drawY, drawW, drawH);
        }

        if (body.blocking || state.buffs.shieldMs > 0 || state.buffs.counterMs > 0) {
          ctx.save();
          const shieldColor =
            state.buffs.counterMs > 0
              ? '#fcd34d'
              : state.buffs.shieldMs > 0
              ? vis.energyColor
              : '#fbbf24';
          ctx.strokeStyle = shieldColor;
          ctx.lineWidth = 2.5;
          ctx.globalAlpha = 0.62;
          ctx.beginPath();
          ctx.arc(16, -54, 44, -Math.PI * 0.42, Math.PI * 0.42);
          ctx.stroke();
          ctx.restore();
        }

        ctx.restore();
        if (isEntering) {
          this.drawArrivalEffects(ctx, body, entP, sc, timeSec, 'front');
        }
        return;
      }
    }

    // Ant-Man high-detail 16-30 frame Pym particle sprite animations
    if (body.fighterId === 'ant-man') {
      const teleportCount = ANTMAN_ANIMATION_FRAME_COUNTS.teleport;
      const animSpec =
        isEntering && body.entranceStyle === 'pym-grow'
          ? {
              key: 'teleport' as const,
              frameIndex: Math.min(teleportCount - 1, Math.floor(entP * teleportCount)),
            }
          : selectAntManAnimationSpec(body, state);
      const frame = antManSpriteSheet.getAnimationFrame(animSpec.key, animSpec.frameIndex);
      if (frame) {
        const s = ANTMAN_SPRITE_WORLD_SCALE;
        const drawX = -frame.anchorX * s;
        const drawY = -frame.footY * s;
        const drawW = frame.canvas.width * s;
        const drawH = frame.canvas.height * s;

        ctx.drawImage(frame.canvas, drawX, drawY, drawW, drawH);

        if (body.flashMs > 0) {
          this.drawSpriteHitFlash(ctx, frame.canvas, drawX, drawY, drawW, drawH);
        }

        if (body.blocking || state.buffs.shieldMs > 0 || state.buffs.counterMs > 0) {
          ctx.save();
          const shieldColor =
            state.buffs.counterMs > 0
              ? '#fcd34d'
              : state.buffs.shieldMs > 0
              ? vis.energyColor
              : '#38bdf8';
          ctx.strokeStyle = shieldColor;
          ctx.lineWidth = 2.5;
          ctx.globalAlpha = 0.62;
          ctx.beginPath();
          ctx.arc(14, -50, 40, -Math.PI * 0.42, Math.PI * 0.42);
          ctx.stroke();
          ctx.restore();
        }

        ctx.restore();
        if (isEntering) {
          this.drawArrivalEffects(ctx, body, entP, sc, timeSec, 'front');
        }
        return;
      }
    }

    // Thor high-detail 16-30 frame Bifrost & Stormbreaker lightning sprite animations
    if (body.fighterId === 'thor') {
      const teleportCount = THOR_ANIMATION_FRAME_COUNTS.teleport;
      const animSpec =
        isEntering && body.entranceStyle === 'bifrost-thunder'
          ? {
              key: 'teleport' as const,
              frameIndex: Math.min(teleportCount - 1, Math.floor(entP * teleportCount)),
            }
          : selectThorAnimationSpec(body, state);
      const frame = thorSpriteSheet.getAnimationFrame(animSpec.key, animSpec.frameIndex);
      if (frame) {
        const s = THOR_SPRITE_WORLD_SCALE;
        const drawX = -frame.anchorX * s;
        const drawY = -frame.footY * s;
        const drawW = frame.canvas.width * s;
        const drawH = frame.canvas.height * s;

        ctx.drawImage(frame.canvas, drawX, drawY, drawW, drawH);

        if (body.flashMs > 0) {
          this.drawSpriteHitFlash(ctx, frame.canvas, drawX, drawY, drawW, drawH);
        }

        if (body.blocking || state.buffs.shieldMs > 0 || state.buffs.counterMs > 0) {
          ctx.save();
          const shieldColor =
            state.buffs.counterMs > 0
              ? '#fcd34d'
              : state.buffs.shieldMs > 0
              ? vis.energyColor
              : '#7dd3fc';
          ctx.strokeStyle = shieldColor;
          ctx.lineWidth = 2.5;
          ctx.globalAlpha = 0.65;
          ctx.beginPath();
          ctx.arc(16, -54, 46, -Math.PI * 0.42, Math.PI * 0.42);
          ctx.stroke();
          ctx.restore();
        }

        ctx.restore();
        if (isEntering) {
          this.drawArrivalEffects(ctx, body, entP, sc, timeSec, 'front');
        }
        return;
      }
    }

    // Shang-Chi high-detail 16-30 frame Ten Rings martial arts sprite animations
    if (body.fighterId === 'shang-chi') {
      const teleportCount = SHANGCHI_ANIMATION_FRAME_COUNTS.teleport;
      const animSpec =
        isEntering && body.entranceStyle === 'ring-spiral'
          ? {
              key: 'teleport' as const,
              frameIndex: Math.min(teleportCount - 1, Math.floor(entP * teleportCount)),
            }
          : selectShangChiAnimationSpec(body, state);
      const frame = shangChiSpriteSheet.getAnimationFrame(animSpec.key, animSpec.frameIndex);
      if (frame) {
        const s = SHANGCHI_SPRITE_WORLD_SCALE;
        const drawX = -frame.anchorX * s;
        const drawY = -frame.footY * s;
        const drawW = frame.canvas.width * s;
        const drawH = frame.canvas.height * s;

        ctx.drawImage(frame.canvas, drawX, drawY, drawW, drawH);

        if (body.flashMs > 0) {
          this.drawSpriteHitFlash(ctx, frame.canvas, drawX, drawY, drawW, drawH);
        }

        if (body.blocking || state.buffs.shieldMs > 0 || state.buffs.counterMs > 0) {
          ctx.save();
          const shieldColor =
            state.buffs.counterMs > 0
              ? '#fde047'
              : state.buffs.shieldMs > 0
              ? vis.energyColor
              : '#fbbf24';
          ctx.strokeStyle = shieldColor;
          ctx.lineWidth = 2.5;
          ctx.globalAlpha = 0.65;
          ctx.beginPath();
          ctx.arc(14, -52, 42, -Math.PI * 0.42, Math.PI * 0.42);
          ctx.stroke();
          ctx.restore();
        }

        ctx.restore();
        if (isEntering) {
          this.drawArrivalEffects(ctx, body, entP, sc, timeSec, 'front');
        }
        return;
      }
    }

    // Yelena Belova high-detail 16-30 frame ninja assassin sprite animations
    if (body.fighterId === 'yelena') {
      const teleportCount = YELENA_ANIMATION_FRAME_COUNTS.teleport;
      const animSpec =
        isEntering && body.entranceStyle === 'grapnel-drop'
          ? {
              key: 'teleport' as const,
              frameIndex: Math.min(teleportCount - 1, Math.floor(entP * teleportCount)),
            }
          : selectYelenaAnimationSpec(body, state);
      const frame = yelenaSpriteSheet.getAnimationFrame(animSpec.key, animSpec.frameIndex);
      if (frame) {
        const s = YELENA_SPRITE_WORLD_SCALE;
        const drawX = -frame.anchorX * s;
        const drawY = -frame.footY * s;
        const drawW = frame.canvas.width * s;
        const drawH = frame.canvas.height * s;

        ctx.drawImage(frame.canvas, drawX, drawY, drawW, drawH);

        if (body.flashMs > 0) {
          this.drawSpriteHitFlash(ctx, frame.canvas, drawX, drawY, drawW, drawH);
        }

        if (body.blocking || state.buffs.shieldMs > 0 || state.buffs.counterMs > 0) {
          ctx.save();
          const shieldColor =
            state.buffs.counterMs > 0
              ? '#fde047'
              : state.buffs.shieldMs > 0
              ? vis.energyColor
              : '#ef4444';
          ctx.strokeStyle = shieldColor;
          ctx.lineWidth = 2.5;
          ctx.globalAlpha = 0.65;
          ctx.beginPath();
          ctx.arc(14, -52, 42, -Math.PI * 0.42, Math.PI * 0.42);
          ctx.stroke();
          ctx.restore();
        }

        ctx.restore();
        if (isEntering) {
          this.drawArrivalEffects(ctx, body, entP, sc, timeSec, 'front');
        }
        return;
      }
    }

    // Hulk high-detail 16-30 frame gamma powerhouse sprite animations
    if (body.fighterId === 'hulk') {
      const teleportCount = HULK_ANIMATION_FRAME_COUNTS.teleport;
      const animSpec =
        isEntering && body.entranceStyle === 'meteor-slam'
          ? {
              key: 'teleport' as const,
              frameIndex: Math.min(teleportCount - 1, Math.floor(entP * teleportCount)),
            }
          : selectHulkAnimationSpec(body, state);
      const frame = hulkSpriteSheet.getAnimationFrame(animSpec.key, animSpec.frameIndex);
      if (frame) {
        const s = HULK_SPRITE_WORLD_SCALE;
        const drawX = -frame.anchorX * s;
        const drawY = -frame.footY * s;
        const drawW = frame.canvas.width * s;
        const drawH = frame.canvas.height * s;

        ctx.drawImage(frame.canvas, drawX, drawY, drawW, drawH);

        if (body.flashMs > 0) {
          this.drawSpriteHitFlash(ctx, frame.canvas, drawX, drawY, drawW, drawH);
        }

        if (body.blocking || state.buffs.shieldMs > 0 || state.buffs.counterMs > 0) {
          ctx.save();
          const shieldColor =
            state.buffs.counterMs > 0
              ? '#fde047'
              : state.buffs.shieldMs > 0
              ? vis.energyColor
              : '#4ade80';
          ctx.strokeStyle = shieldColor;
          ctx.lineWidth = 2.8;
          ctx.globalAlpha = 0.65;
          ctx.beginPath();
          ctx.arc(16, -54, 48, -Math.PI * 0.42, Math.PI * 0.42);
          ctx.stroke();
          ctx.restore();
        }

        ctx.restore();
        if (isEntering) {
          this.drawArrivalEffects(ctx, body, entP, sc, timeSec, 'front');
        }
        return;
      }
    }

    // Captain America high-detail 150-frame entry & combat sprite animations
    if (body.fighterId === 'captain-america') {
      const teleportCount = CAP_ANIMATION_FRAME_COUNTS.teleport;
      const animSpec =
        isEntering && body.entranceStyle === 'shield-drop'
          ? {
              key: 'teleport' as const,
              frameIndex: Math.min(teleportCount - 1, Math.floor(entP * teleportCount)),
            }
          : selectCapAnimationSpec(body, state);
      const frame = capSpriteSheet.getAnimationFrame(animSpec.key, animSpec.frameIndex);
      if (frame) {
        const s = CAP_SPRITE_WORLD_SCALE;
        const drawX = -frame.anchorX * s;
        const drawY = -frame.footY * s;
        const drawW = frame.canvas.width * s;
        const drawH = frame.canvas.height * s;

        ctx.drawImage(frame.canvas, drawX, drawY, drawW, drawH);

        if (body.flashMs > 0) {
          this.drawSpriteHitFlash(ctx, frame.canvas, drawX, drawY, drawW, drawH);
        }

        if (body.blocking || state.buffs.shieldMs > 0 || state.buffs.counterMs > 0) {
          ctx.save();
          const shieldColor =
            state.buffs.counterMs > 0
              ? '#fde047'
              : state.buffs.shieldMs > 0
              ? vis.energyColor
              : '#60a5fa';
          ctx.strokeStyle = shieldColor;
          ctx.lineWidth = 2.6;
          ctx.globalAlpha = 0.65;
          ctx.beginPath();
          ctx.arc(14, -52, 42, -Math.PI * 0.42, Math.PI * 0.42);
          ctx.stroke();
          ctx.restore();
        }

        ctx.restore();
        if (isEntering) {
          this.drawArrivalEffects(ctx, body, entP, sc, timeSec, 'front');
        }
        return;
      }
    }

    // Sentry high-detail 150-frame Void-to-Sentry entry & combat sprite animations
    if (body.fighterId === 'sentry') {
      const teleportCount = SENTRY_ANIMATION_FRAME_COUNTS.teleport;
      const animSpec =
        isEntering && body.entranceStyle === 'solar-descent'
          ? {
              key: 'teleport' as const,
              frameIndex: Math.min(teleportCount - 1, Math.floor(entP * teleportCount)),
            }
          : selectSentryAnimationSpec(body, state);
      const frame = sentrySpriteSheet.getAnimationFrame(animSpec.key, animSpec.frameIndex);
      if (frame) {
        const s = SENTRY_SPRITE_WORLD_SCALE;
        const drawX = -frame.anchorX * s;
        const drawY = -frame.footY * s;
        const drawW = frame.canvas.width * s;
        const drawH = frame.canvas.height * s;

        ctx.drawImage(frame.canvas, drawX, drawY, drawW, drawH);

        if (body.flashMs > 0) {
          this.drawSpriteHitFlash(ctx, frame.canvas, drawX, drawY, drawW, drawH);
        }

        if (body.blocking || state.buffs.shieldMs > 0 || state.buffs.counterMs > 0) {
          ctx.save();
          const shieldColor =
            state.buffs.counterMs > 0
              ? '#fde047'
              : state.buffs.shieldMs > 0
              ? vis.energyColor
              : '#fbbf24';
          ctx.strokeStyle = shieldColor;
          ctx.lineWidth = 2.6;
          ctx.globalAlpha = 0.65;
          ctx.beginPath();
          ctx.arc(14, -52, 42, -Math.PI * 0.42, Math.PI * 0.42);
          ctx.stroke();
          ctx.restore();
        }

        ctx.restore();
        if (isEntering) {
          this.drawArrivalEffects(ctx, body, entP, sc, timeSec, 'front');
        }
        return;
      }
    }

    // Cyclops high-detail 150-frame Optic Blast entry & combat sprite animations
    if (body.fighterId === 'cyclops') {
      const teleportCount = CYCLOPS_ANIMATION_FRAME_COUNTS.teleport;
      const animSpec =
        isEntering && body.entranceStyle === 'optic-flash'
          ? {
              key: 'teleport' as const,
              frameIndex: Math.min(teleportCount - 1, Math.floor(entP * teleportCount)),
            }
          : selectCyclopsAnimationSpec(body, state);
      const frame = cyclopsSpriteSheet.getAnimationFrame(animSpec.key, animSpec.frameIndex);
      if (frame) {
        const s = CYCLOPS_SPRITE_WORLD_SCALE;
        const drawX = -frame.anchorX * s;
        const drawY = -frame.footY * s;
        const drawW = frame.canvas.width * s;
        const drawH = frame.canvas.height * s;

        ctx.drawImage(frame.canvas, drawX, drawY, drawW, drawH);

        if (body.flashMs > 0) {
          this.drawSpriteHitFlash(ctx, frame.canvas, drawX, drawY, drawW, drawH);
        }

        if (body.blocking || state.buffs.shieldMs > 0 || state.buffs.counterMs > 0) {
          ctx.save();
          const shieldColor =
            state.buffs.counterMs > 0
              ? '#fca5a5'
              : state.buffs.shieldMs > 0
              ? vis.energyColor
              : '#ef4444';
          ctx.strokeStyle = shieldColor;
          ctx.lineWidth = 2.6;
          ctx.globalAlpha = 0.65;
          ctx.beginPath();
          ctx.arc(14, -52, 42, -Math.PI * 0.42, Math.PI * 0.42);
          ctx.stroke();
          ctx.restore();
        }

        ctx.restore();
        if (isEntering) {
          this.drawArrivalEffects(ctx, body, entP, sc, timeSec, 'front');
        }
        return;
      }
    }

    // Mister Fantastic high-detail 150-frame elastic bar-vault entry & combat sprite animations
    if (body.fighterId === 'reed-richards') {
      const teleportCount = REED_ANIMATION_FRAME_COUNTS.teleport;
      const animSpec =
        isEntering && body.entranceStyle === 'elastic-bounce'
          ? {
              key: 'teleport' as const,
              frameIndex: Math.min(teleportCount - 1, Math.floor(entP * teleportCount)),
            }
          : selectReedAnimationSpec(body, state);
      const frame = reedSpriteSheet.getAnimationFrame(animSpec.key, animSpec.frameIndex);
      if (frame) {
        const s = REED_SPRITE_WORLD_SCALE;
        const drawX = -frame.anchorX * s;
        const drawY = -frame.footY * s;
        const drawW = frame.canvas.width * s;
        const drawH = frame.canvas.height * s;

        ctx.drawImage(frame.canvas, drawX, drawY, drawW, drawH);

        if (body.flashMs > 0) {
          this.drawSpriteHitFlash(ctx, frame.canvas, drawX, drawY, drawW, drawH);
        }

        if (body.blocking || state.buffs.shieldMs > 0 || state.buffs.counterMs > 0) {
          ctx.save();
          const shieldColor =
            state.buffs.counterMs > 0
              ? '#fde047'
              : state.buffs.shieldMs > 0
              ? vis.energyColor
              : '#38bdf8';
          ctx.strokeStyle = shieldColor;
          ctx.lineWidth = 2.6;
          ctx.globalAlpha = 0.65;
          ctx.beginPath();
          ctx.arc(14, -52, 42, -Math.PI * 0.42, Math.PI * 0.42);
          ctx.stroke();
          ctx.restore();
        }

        ctx.restore();
        if (isEntering) {
          this.drawArrivalEffects(ctx, body, entP, sc, timeSec, 'front');
        }
        return;
      }
    }

    // Gambler high-detail 150-frame card-summoning entry & kinetic card combat sprite animations
    if (body.fighterId === 'gambler') {
      const teleportCount = GAMBLER_ANIMATION_FRAME_COUNTS.teleport;
      const animSpec =
        isEntering && body.entranceStyle === 'card-scatter'
          ? {
              key: 'teleport' as const,
              frameIndex: Math.min(teleportCount - 1, Math.floor(entP * teleportCount)),
            }
          : selectGamblerAnimationSpec(body, state);
      const frame = gamblerSpriteSheet.getAnimationFrame(animSpec.key, animSpec.frameIndex);
      if (frame) {
        const s = GAMBLER_SPRITE_WORLD_SCALE;
        const drawX = -frame.anchorX * s;
        const drawY = -frame.footY * s;
        const drawW = frame.canvas.width * s;
        const drawH = frame.canvas.height * s;

        ctx.drawImage(frame.canvas, drawX, drawY, drawW, drawH);

        if (body.flashMs > 0) {
          this.drawSpriteHitFlash(ctx, frame.canvas, drawX, drawY, drawW, drawH);
        }

        if (body.blocking || state.buffs.shieldMs > 0 || state.buffs.counterMs > 0) {
          ctx.save();
          const shieldColor =
            state.buffs.counterMs > 0
              ? '#fde047'
              : state.buffs.shieldMs > 0
              ? vis.energyColor
              : '#e879f9';
          ctx.strokeStyle = shieldColor;
          ctx.lineWidth = 2.6;
          ctx.globalAlpha = 0.65;
          ctx.beginPath();
          ctx.arc(14, -52, 42, -Math.PI * 0.42, Math.PI * 0.42);
          ctx.stroke();
          ctx.restore();
        }

        ctx.restore();
        if (isEntering) {
          this.drawArrivalEffects(ctx, body, entP, sc, timeSec, 'front');
        }
        return;
      }
    }

    // Invisible Woman high-detail 150-frame stealth orb uncloak entry & psionic combat sprite animations
    if (body.fighterId === 'invisible-woman') {
      const teleportCount = INVISIBLE_WOMAN_ANIMATION_FRAME_COUNTS.teleport;
      const animSpec =
        isEntering && body.entranceStyle === 'psionic-uncloak'
          ? {
              key: 'teleport' as const,
              frameIndex: Math.min(teleportCount - 1, Math.floor(entP * teleportCount)),
            }
          : selectInvisibleWomanAnimationSpec(body, state);
      const frame = invisibleWomanSpriteSheet.getAnimationFrame(animSpec.key, animSpec.frameIndex);
      if (frame) {
        const s = INVISIBLE_WOMAN_SPRITE_WORLD_SCALE;
        const drawX = -frame.anchorX * s;
        const drawY = -frame.footY * s;
        const drawW = frame.canvas.width * s;
        const drawH = frame.canvas.height * s;

        ctx.drawImage(frame.canvas, drawX, drawY, drawW, drawH);

        if (body.flashMs > 0) {
          this.drawSpriteHitFlash(ctx, frame.canvas, drawX, drawY, drawW, drawH);
        }

        if (body.blocking || state.buffs.shieldMs > 0 || state.buffs.counterMs > 0) {
          ctx.save();
          const shieldColor =
            state.buffs.counterMs > 0
              ? '#fde047'
              : state.buffs.shieldMs > 0
              ? vis.energyColor
              : '#67e8f9';
          ctx.strokeStyle = shieldColor;
          ctx.lineWidth = 2.6;
          ctx.globalAlpha = 0.65;
          ctx.beginPath();
          ctx.arc(14, -52, 42, -Math.PI * 0.42, Math.PI * 0.42);
          ctx.stroke();
          ctx.restore();
        }

        ctx.restore();
        if (isEntering) {
          this.drawArrivalEffects(ctx, body, entP, sc, timeSec, 'front');
        }
        return;
      }
    }

    // Magneto high-detail 150-frame magnetic disc forging entry & metal combat sprite animations
    if (body.fighterId === 'magneto') {
      const teleportCount = MAGNETO_ANIMATION_FRAME_COUNTS.teleport;
      const animSpec =
        isEntering && body.entranceStyle === 'magnetic-levitation'
          ? {
              key: 'teleport' as const,
              frameIndex: Math.min(teleportCount - 1, Math.floor(entP * teleportCount)),
            }
          : selectMagnetoAnimationSpec(body, state);
      const frame = magnetoSpriteSheet.getAnimationFrame(animSpec.key, animSpec.frameIndex);
      if (frame) {
        const s = MAGNETO_SPRITE_WORLD_SCALE;
        const drawX = -frame.anchorX * s;
        const drawY = -frame.footY * s;
        const drawW = frame.canvas.width * s;
        const drawH = frame.canvas.height * s;

        ctx.drawImage(frame.canvas, drawX, drawY, drawW, drawH);

        if (body.flashMs > 0) {
          this.drawSpriteHitFlash(ctx, frame.canvas, drawX, drawY, drawW, drawH);
        }

        if (body.blocking || state.buffs.shieldMs > 0 || state.buffs.counterMs > 0) {
          ctx.save();
          const shieldColor =
            state.buffs.counterMs > 0
              ? '#fde047'
              : state.buffs.shieldMs > 0
              ? vis.energyColor
              : '#cbd5e1';
          ctx.strokeStyle = shieldColor;
          ctx.lineWidth = 2.6;
          ctx.globalAlpha = 0.65;
          ctx.beginPath();
          ctx.arc(14, -52, 42, -Math.PI * 0.42, Math.PI * 0.42);
          ctx.stroke();
          ctx.restore();
        }

        ctx.restore();
        if (isEntering) {
          this.drawArrivalEffects(ctx, body, entP, sc, timeSec, 'front');
        }
        return;
      }
    }

    // Compute procedural joint pose from animation state
    const pose = this.computeStickmanPose(body, timeSec);

    // 1. Flowing cape behind torso (Doom, Wanda, Strange, Thor, Sentry)
    if (vis.hasCape && vis.capeColor) {
      const capeWave = Math.sin(timeSec * 7 + body.x * 0.02) * 5;
      const windPull = -body.facing * body.vx * 0.045;
      ctx.fillStyle = vis.capeColor;
      ctx.beginPath();
      ctx.moveTo(-4, pose.neckY + 2);
      ctx.quadraticCurveTo(
        -24 - Math.abs(windPull) * 0.5,
        pose.neckY + 34,
        -26 - Math.abs(windPull) + capeWave,
        pose.hipY + 26
      );
      ctx.lineTo(-4, pose.hipY + 18);
      ctx.closePath();
      ctx.fill();
    }

    // Hit flash tint
    const bodyColor = body.flashMs > 0 ? '#ffffff' : '#090b0f';
    const outlineGlow = body.flashMs > 0 ? '#ffffff' : vis.primaryColor;

    // Subtle colored silhouette rim so black stickmen stay razor-clear against dark arenas
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const drawSegment = (
      x1: number,
      y1: number,
      x2: number,
      y2: number,
      thickness: number,
      color = bodyColor
    ) => {
      // Thin crisp colored edge rim
      ctx.strokeStyle = outlineGlow;
      ctx.lineWidth = thickness + 2.2;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      // Core black stickman body
      ctx.strokeStyle = color;
      ctx.lineWidth = thickness;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };

    const lt = vis.limbThickness;

    // 2. Back Leg & Front Leg
    drawSegment(0, pose.hipY, pose.backKneeX, pose.backKneeY, lt);
    drawSegment(pose.backKneeX, pose.backKneeY, pose.backFootX, pose.backFootY, lt * 0.92);

    drawSegment(0, pose.hipY, pose.frontKneeX, pose.frontKneeY, lt);
    drawSegment(pose.frontKneeX, pose.frontKneeY, pose.frontFootX, pose.frontFootY, lt * 0.92);

    // Hulk purple shorts / Doom belt accent
    if (vis.shortsColor) {
      ctx.fillStyle = vis.shortsColor;
      ctx.fillRect(-13, pose.hipY - 8, 26, 15);
    } else if (vis.hasBeltAccent) {
      ctx.fillStyle = vis.secondaryColor;
      ctx.fillRect(-10, pose.hipY - 5, 20, 6);
    }

    // 3. Back Arm
    drawSegment(-vis.shoulderWidth * 0.25, pose.neckY + 5, pose.backElbowX, pose.backElbowY, lt * 0.88);
    drawSegment(pose.backElbowX, pose.backElbowY, pose.backHandX, pose.backHandY, lt * 0.82);

    // 4. Torso (broader shouldered wedge for Hulk/heavy, sleek for agile)
    if (vis.shoulderWidth >= 30) {
      ctx.fillStyle = bodyColor;
      ctx.strokeStyle = outlineGlow;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-vis.shoulderWidth * 0.55, pose.neckY + 3);
      ctx.lineTo(vis.shoulderWidth * 0.55, pose.neckY + 3);
      ctx.lineTo(11, pose.hipY);
      ctx.lineTo(-11, pose.hipY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      drawSegment(0, pose.hipY, pose.torsoLeanX, pose.neckY, lt * 1.35);
      // Chest armor / costume accent
      ctx.fillStyle = vis.primaryColor;
      ctx.beginPath();
      ctx.arc(pose.torsoLeanX * 0.5 + 1, pose.neckY + 13, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // 5. Head & Costume Headgear
    const headX = pose.torsoLeanX;
    const headY = pose.neckY - 12;

    ctx.fillStyle = bodyColor;
    ctx.strokeStyle = outlineGlow;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(headX, headY, 11.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    this.drawHeadgearAndEyes(ctx, headX, headY, vis);

    // 6. Front Arm & Weapon
    drawSegment(
      pose.torsoLeanX + vis.shoulderWidth * 0.2,
      pose.neckY + 5,
      pose.frontElbowX,
      pose.frontElbowY,
      lt * 0.9
    );
    drawSegment(
      pose.frontElbowX,
      pose.frontElbowY,
      pose.frontHandX,
      pose.frontHandY,
      lt * 0.84
    );

    this.drawWeapon(ctx, pose.frontHandX, pose.frontHandY, body, vis);

    // 7. Eldritch mandalas for Doctor Strange during attacks or block
    if (vis.hasMandala && (body.attackPhase !== 'none' || body.blocking)) {
      this.drawEldritchMandala(ctx, pose.frontHandX + 6, pose.frontHandY, timeSec, vis.energyColor);
    }

    // 8. Attack slash / energy arc visual during active frames
    if (body.attackPhase === 'active' && body.currentAbility) {
      this.drawAttackArc(ctx, body, pose, vis.energyColor);
    }

    // 9. Active Block / Mystic Shield / Counter Barrier
    if (body.blocking || state.buffs.shieldMs > 0 || state.buffs.counterMs > 0) {
      ctx.save();
      const shieldColor =
        state.buffs.counterMs > 0
          ? '#fcd34d'
          : state.buffs.shieldMs > 0
          ? vis.energyColor
          : '#93c5fd';
      ctx.strokeStyle = shieldColor;
      ctx.lineWidth = 3;
      ctx.globalAlpha = 0.72;
      ctx.beginPath();
      ctx.arc(16, -54, 42, -Math.PI * 0.42, Math.PI * 0.42);
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();

    if (isEntering) {
      this.drawArrivalEffects(ctx, body, entP, sc, timeSec, 'front');
    }
  }

  private drawArrivalEffects(
    ctx: CanvasRenderingContext2D,
    body: ActiveFighterBody,
    p: number,
    sc: number,
    timeSec: number,
    layer: 'back' | 'front'
  ): void {
    const def = getFighterDef(body.fighterId);
    const vis = def.visual;
    const style = body.entranceStyle;
    const x = body.x;
    const y = body.y;
    const fade = p < 0.78 ? 1 : Math.max(0, (1 - p) / 0.22);

    ctx.save();
    ctx.globalAlpha = fade;

    if (layer === 'back') {
      if (style === 'emerald-portal') {
        if (body.fighterId === 'doctor-doom' && doomSpriteSheet.isSpritesReady()) {
          // Portal rune ring & flames are baked directly into Doom's teleport emergence frames
        } else {
          const openScale = Math.sin(Math.min(1, p * 1.45) * Math.PI * 0.5);
          const closeScale = 1 - Math.max(0, p - 0.72) * 3.2;
          const portalH = 88 * sc * openScale;
          const portalW = 28 * Math.max(0.1, closeScale);
          ctx.fillStyle = 'rgba(16, 185, 129, 0.28)';
          ctx.strokeStyle = '#34d399';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.ellipse(x - body.facing * 26, y - 58 * sc, Math.max(4, portalW), Math.max(8, portalH), 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      } else if (style === 'sling-ring') {
        if (body.fighterId === 'doctor-strange' && strangeSpriteSheet.isSpritesReady()) {
          // Golden Sling-Ring portal & step-out are baked directly into Strange's teleport frames
        } else {
          const ringR = 56 * sc * Math.sin(Math.min(1, p * 1.4) * Math.PI * 0.5);
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.ellipse(x - body.facing * 24, y - 58 * sc, ringR * 0.55, ringR, 0, 0, Math.PI * 2);
          ctx.stroke();
          // Sparking sling-ring particles around perimeter
          ctx.fillStyle = '#fde68a';
          for (let i = 0; i < 8; i++) {
            const ang = timeSec * 7 + (i * Math.PI) / 4;
            const sx = x - body.facing * 24 + Math.cos(ang) * ringR * 0.55;
            const sy = y - 58 * sc + Math.sin(ang) * ringR;
            ctx.beginPath();
            ctx.arc(sx, sy, 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      } else if (style === 'bifrost-thunder') {
        if (body.fighterId === 'thor' && thorSpriteSheet.isSpritesReady()) {
          // Stormcloud, Bifrost lightning bolt pillar, and ground surge are baked directly into Thor's teleport frames
        } else {
          const beamW = (1 - Math.max(0, p - 0.35) * 1.2) * 76;
          if (beamW > 2) {
            ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
            ctx.fillRect(x - beamW * 0.5, y - 540, beamW, 540);
            ctx.fillStyle = 'rgba(224, 242, 254, 0.55)';
            ctx.fillRect(x - beamW * 0.18, y - 540, beamW * 0.36, 540);
          }
          // Bifrost floor rune circle
          ctx.strokeStyle = '#7dd3fc';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.ellipse(x, y - 2, 58 * Math.min(1, p * 2), 14 * Math.min(1, p * 2), 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else if (style === 'solar-descent') {
        if (body.fighterId === 'sentry' && sentrySpriteSheet.isSpritesReady()) {
          // Void shadow vortex -> golden core shatter -> sunburst emergence is baked directly into Sentry's 150-frame teleport frames
        } else {
          const sunW = 68 * (1 - p * 0.45);
          ctx.fillStyle = 'rgba(253, 224, 71, 0.22)';
          ctx.fillRect(x - sunW * 0.5, y - 480, sunW, 480);
        }
      } else if (style === 'ring-spiral') {
        if (body.fighterId === 'shang-chi' && shangChiSpriteSheet.isSpritesReady()) {
          // Ten Rings golden spiral arrival is baked directly into Shang-Chi's teleport frames
        } else {
          ctx.strokeStyle = '#fbbf24';
          ctx.lineWidth = 2.6;
          for (let r = 0; r < 4; r++) {
            const ang = timeSec * 6 + (r * Math.PI) / 2;
            const rx = x + Math.cos(ang) * (36 * (1 - p * 0.35));
            const ry = y - 56 + Math.sin(ang) * 18;
            ctx.beginPath();
            ctx.arc(rx, ry, 7, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      } else if (style === 'pym-grow') {
        if (body.fighterId === 'ant-man' && antManSpriteSheet.isSpritesReady()) {
          // Quantum arrival rings & drone surge are baked directly into Ant-Man's teleport frames
        } else {
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.ellipse(x, y - 36 * p, 24 * (1.2 - p * 0.4), 7, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else if (style === 'grapnel-drop') {
        if (body.fighterId === 'yelena' && yelenaSpriteSheet.isSpritesReady()) {
          // Smoke screen and grappling cable drop are baked directly into Yelena's teleport frames
        } else {
          ctx.strokeStyle = '#94a3b8';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(x, y - 460);
          ctx.lineTo(x, y - 82 - Math.max(0, (1 - Math.min(1, p / 0.6)) * 280));
          ctx.stroke();
        }
      } else if (style === 'elastic-bounce') {
        if (body.fighterId === 'reed-richards' && reedSpriteSheet.isSpritesReady()) {
          // Elastic arm bar-grab, swing, midair somersault, and spark landing are baked into Reed's 150-frame entry sequence
        } else if (p < 0.72) {
          const tailX = x - body.facing * 185 * (1 - p / 0.72);
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 10;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(tailX - body.facing * 90, y - 62);
          ctx.lineTo(tailX, y - 58);
          ctx.stroke();
        }
      } else if (style === 'chaos-levitate') {
        if (body.fighterId === 'wanda' && wandaSpriteSheet.isSpritesReady()) {
          // Chaos vortex swirl is baked directly into Wanda's teleport entrance frames
        } else {
          ctx.strokeStyle = '#f43f5e';
          ctx.lineWidth = 2.5;
          const floatY = y - 145 * Math.pow(1 - p, 1.3);
          ctx.beginPath();
          ctx.ellipse(x, floatY - 12, 34, 9, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else if (style === 'card-scatter') {
        if (body.fighterId === 'gambler' && gamblerSpriteSheet.isSpritesReady()) {
          // Falling diamond cards, card pile storm, silhouette, and staff stance are baked into Gambler's 150-frame entry sequence
        } else {
          ctx.fillStyle = '#e879f9';
          ctx.strokeStyle = '#f5d0fe';
          ctx.lineWidth = 1.4;
          for (let c = 0; c < 5; c++) {
            const ang = -0.8 + c * 0.4;
            const dist = 16 + p * 48;
            const cx = x + Math.cos(ang) * dist * body.facing;
            const cy = y - 64 + Math.sin(ang) * dist;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(ang + p * 2.5);
            ctx.fillRect(-5, -7, 10, 14);
            ctx.strokeRect(-5, -7, 10, 14);
            ctx.restore();
          }
        }
      }
    } else {
      // Foreground layer
      if (style === 'meteor-slam' && p >= 0.45) {
        if (!(body.fighterId === 'hulk' && hulkSpriteSheet.isSpritesReady())) {
          const waveP = Math.min(1, (p - 0.45) / 0.55);
          ctx.strokeStyle = '#4ade80';
          ctx.lineWidth = 4 * (1 - waveP);
          ctx.beginPath();
          ctx.ellipse(x, y - 2, 110 * waveP, 20 * waveP, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else if (style === 'bifrost-thunder' && p >= 0.35 && p < 0.78) {
        if (!(body.fighterId === 'thor' && thorSpriteSheet.isSpritesReady())) {
          ctx.strokeStyle = '#e0f2fe';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(x - 18, y - 240);
          ctx.lineTo(x + 8, y - 140);
          ctx.lineTo(x - 10, y - 80);
          ctx.lineTo(x + 16, y - 4);
          ctx.stroke();
        }
      } else if (style === 'shield-drop') {
        if (!(body.fighterId === 'captain-america' && capSpriteSheet.isSpritesReady())) {
          if (p < 0.55) {
            const st = p / 0.55;
            const sx = x - body.facing * 170 * (1 - st);
            const sy = y - 180 * (1 - st) - 62;
            ctx.fillStyle = '#dc2626';
            ctx.strokeStyle = '#e2e8f0';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(sx, sy, 16, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#2563eb';
            ctx.beginPath();
            ctx.arc(sx, sy, 7, 0, Math.PI * 2);
            ctx.fill();
          } else {
            const waveP = (p - 0.55) / 0.45;
            ctx.strokeStyle = '#60a5fa';
            ctx.lineWidth = 3 * (1 - waveP);
            ctx.beginPath();
            ctx.ellipse(x, y - 2, 74 * waveP, 14 * waveP, 0, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
      } else if (style === 'chaos-levitate') {
        if (!(body.fighterId === 'wanda' && wandaSpriteSheet.isSpritesReady())) {
          const floatY = y - 145 * Math.pow(1 - p, 1.3);
          ctx.strokeStyle = '#ec4899';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(x, floatY - 58, 36 + Math.sin(timeSec * 10) * 4, timeSec * 4, timeSec * 4 + Math.PI * 1.3);
          ctx.stroke();
        }
      } else if (style === 'psionic-uncloak') {
        if (!(body.fighterId === 'invisible-woman' && invisibleWomanSpriteSheet.isSpritesReady())) {
          ctx.strokeStyle = '#22d3ee';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.ellipse(x, y - 54 * sc, 36 * (1.1 - p * 0.2), 62 * sc, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else if (style === 'optic-flash') {
        if (!(body.fighterId === 'cyclops' && cyclopsSpriteSheet.isSpritesReady())) {
          const sweepLen = 180 * Math.sin(Math.min(1, p * 1.4) * Math.PI);
          if (sweepLen > 4) {
            ctx.strokeStyle = '#ef4444';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(x + body.facing * 8, y - 92 * sc);
            ctx.lineTo(x + body.facing * (8 + sweepLen), y - 92 * sc);
            ctx.stroke();
          }
        }
      } else if (style === 'magnetic-levitation') {
        if (!(body.fighterId === 'magneto' && magnetoSpriteSheet.isSpritesReady())) {
          ctx.strokeStyle = '#f87171';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.ellipse(x, y - 4, 38 * p, 11 * p, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else if (style === 'pym-grow') {
        if (!(body.fighterId === 'ant-man' && antManSpriteSheet.isSpritesReady())) {
          ctx.strokeStyle = '#ef4444';
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.ellipse(x, y - 2, 34 * p, 9 * p, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else if (style === 'ring-spiral') {
        if (!(body.fighterId === 'shang-chi' && shangChiSpriteSheet.isSpritesReady())) {
          ctx.strokeStyle = vis.energyColor;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(x, y - 2, 42 * p, 10 * p, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else if (style === 'grapnel-drop') {
        if (!(body.fighterId === 'yelena' && yelenaSpriteSheet.isSpritesReady())) {
          ctx.strokeStyle = vis.energyColor;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(x, y - 2, 42 * p, 10 * p, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else if (style === 'solar-descent') {
        if (!(body.fighterId === 'sentry' && sentrySpriteSheet.isSpritesReady())) {
          ctx.strokeStyle = vis.energyColor;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(x, y - 2, 42 * p, 10 * p, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else if (style === 'card-scatter') {
        if (!(body.fighterId === 'gambler' && gamblerSpriteSheet.isSpritesReady())) {
          ctx.strokeStyle = vis.energyColor;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(x, y - 2, 42 * p, 10 * p, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else if (style === 'emerald-portal') {
        ctx.strokeStyle = vis.energyColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(x, y - 2, 42 * p, 10 * p, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    ctx.restore();
  }

  private drawHeadgearAndEyes(
    ctx: CanvasRenderingContext2D,
    hx: number,
    hy: number,
    vis: ReturnType<typeof getFighterDef>['visual']
  ): void {
    // Glowing eye slit
    ctx.fillStyle = vis.energyColor;
    ctx.fillRect(hx + 4, hy - 3, 5, 2.5);

    if (vis.headgear === 'doom-hood') {
      // Green hood + metallic silver faceplate
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(hx + 1, hy - 7, 10, 14);
      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.arc(hx - 1, hy - 1, 13, Math.PI * 0.55, Math.PI * 1.95);
      ctx.fill();
      ctx.fillStyle = '#34d399';
      ctx.fillRect(hx + 4, hy - 3, 5, 2.5);
    } else if (vis.headgear === 'wanda-tiara') {
      ctx.strokeStyle = '#f43f5e';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(hx - 6, hy - 9);
      ctx.lineTo(hx + 2, hy - 18);
      ctx.lineTo(hx + 6, hy - 8);
      ctx.lineTo(hx + 10, hy - 16);
      ctx.stroke();
    } else if (vis.headgear === 'strange-collar') {
      ctx.fillStyle = '#b91c1c';
      ctx.beginPath();
      ctx.moveTo(hx - 13, hy + 8);
      ctx.lineTo(hx - 17, hy - 8);
      ctx.lineTo(hx - 4, hy + 3);
      ctx.closePath();
      ctx.fill();
    } else if (vis.headgear === 'thor-helm') {
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.moveTo(hx - 4, hy - 9);
      ctx.lineTo(hx - 12, hy - 22);
      ctx.lineTo(hx + 2, hy - 12);
      ctx.closePath();
      ctx.fill();
    } else if (vis.headgear === 'cap-helm') {
      ctx.fillStyle = '#2563eb';
      ctx.beginPath();
      ctx.arc(hx, hy - 2, 12, Math.PI, 0);
      ctx.fill();
    } else if (vis.headgear === 'visor') {
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(hx + 2, hy - 4, 10, 4);
    } else if (vis.headgear === 'cowl') {
      ctx.fillStyle = '#eab308';
      ctx.beginPath();
      ctx.moveTo(hx - 4, hy - 9);
      ctx.lineTo(hx - 12, hy - 21);
      ctx.lineTo(hx + 2, hy - 11);
      ctx.lineTo(hx + 10, hy - 20);
      ctx.lineTo(hx + 8, hy - 8);
      ctx.closePath();
      ctx.fill();
    } else if (vis.headgear === 'ant-helm') {
      // Silver Ant-Man helmet crest + twin antennae + red faceplate lenses
      ctx.fillStyle = '#94a3b8';
      ctx.beginPath();
      ctx.arc(hx, hy - 1, 12.2, Math.PI * 0.9, Math.PI * 2.1);
      ctx.fill();
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(hx - 1, hy - 11);
      ctx.lineTo(hx - 7, hy - 20);
      ctx.moveTo(hx + 3, hy - 11);
      ctx.lineTo(hx + 8, hy - 20);
      ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(hx + 2, hy - 4, 8, 4.5);
    } else if (vis.headgear === 'headband') {
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(hx - 11, hy - 7, 22, 3.5);
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(hx - 11, hy - 5);
      ctx.lineTo(hx - 20, hy - 1);
      ctx.stroke();
    } else if (vis.headgear === 'fedora') {
      ctx.fillStyle = '#581c87';
      ctx.fillRect(hx - 15, hy - 7, 30, 3.5);
      ctx.fillRect(hx - 9, hy - 16, 18, 9.5);
      ctx.fillStyle = '#ec4899';
      ctx.fillRect(hx - 9, hy - 9, 18, 2);
    }
  }

  private drawWeapon(
    ctx: CanvasRenderingContext2D,
    handX: number,
    handY: number,
    body: ActiveFighterBody,
    vis: ReturnType<typeof getFighterDef>['visual']
  ): void {
    if (vis.weapon === 'mjolnir') {
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(handX, handY);
      ctx.lineTo(handX + 16, handY - 14);
      ctx.stroke();
      ctx.fillStyle = '#94a3b8';
      ctx.strokeStyle = '#7dd3fc';
      ctx.lineWidth = 1.5;
      ctx.fillRect(handX + 10, handY - 24, 18, 12);
      ctx.strokeRect(handX + 10, handY - 24, 18, 12);
    } else if (vis.weapon === 'cap-shield') {
      ctx.fillStyle = '#dc2626';
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(handX + 6, handY, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#2563eb';
      ctx.beginPath();
      ctx.arc(handX + 6, handY, 7, 0, Math.PI * 2);
      ctx.fill();
    } else if (vis.weapon === 'claws') {
      ctx.strokeStyle = '#f8fafc';
      ctx.lineWidth = 2;
      for (let i = -3; i <= 3; i += 3) {
        ctx.beginPath();
        ctx.moveTo(handX, handY + i);
        ctx.lineTo(handX + 16, handY + i - 2);
        ctx.stroke();
      }
    } else if (vis.weapon === 'batons') {
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(handX, handY);
      ctx.lineTo(handX + 18, handY - 8);
      ctx.stroke();
    } else if (vis.weapon === 'ten-rings') {
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.2;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.arc(handX - i * 4, handY + i * 2 - 2, 6, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (vis.weapon === 'cards') {
      ctx.fillStyle = '#e879f9';
      ctx.strokeStyle = '#fdf4ff';
      ctx.lineWidth = 1.2;
      for (let i = -1; i <= 1; i++) {
        ctx.save();
        ctx.translate(handX + 4, handY);
        ctx.rotate(i * 0.28);
        ctx.fillRect(-3.5, -6, 7, 11);
        ctx.strokeRect(-3.5, -6, 7, 11);
        ctx.restore();
      }
    } else if (body.attackPhase === 'startup' || body.attackPhase === 'active') {
      // Glowing gauntlet energy orb at hand
      ctx.fillStyle = vis.energyColor;
      ctx.globalAlpha = 0.75;
      ctx.beginPath();
      ctx.arc(handX, handY, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  private drawEldritchMandala(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    timeSec: number,
    color: string
  ): void {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(timeSec * 4.5);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeRect(-11, -11, 22, 22);
    ctx.restore();
  }

  private drawAttackArc(
    ctx: CanvasRenderingContext2D,
    body: ActiveFighterBody,
    pose: ReturnType<GameRenderer['computeStickmanPose']>,
    color: string
  ): void {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = body.currentAbility?.slot === 'heavy' ? 6 : 3.5;
    ctx.globalAlpha = 0.8;
    ctx.beginPath();
    ctx.arc(pose.frontHandX, pose.frontHandY, 26, -0.9, 0.9);
    ctx.stroke();
    ctx.restore();
  }

  private drawDefeatedStickman(
    ctx: CanvasRenderingContext2D,
    vis: ReturnType<typeof getFighterDef>['visual']
  ): void {
    ctx.strokeStyle = vis.primaryColor;
    ctx.lineWidth = 2;
    ctx.globalAlpha = 0.55;
    ctx.fillStyle = '#090b0f';
    // Horizontal fallen torso & limbs resting along ground
    ctx.beginPath();
    ctx.moveTo(-36, -7);
    ctx.lineTo(14, -7);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(24, -10, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  private computeStickmanPose(body: ActiveFighterBody, timeSec: number) {
    const bob = Math.sin(timeSec * 4.2) * 2.2;
    const gait = body.walkDistance * 0.085;

    // Default idle standing pose (feet anchored at y = 0!)
    let hipY = -46 + bob * 0.5;
    let neckY = -84 + bob;
    let torsoLeanX = 2;

    let frontKneeX = 9;
    let frontKneeY = -22;
    let frontFootX = 13;
    let frontFootY = 0;

    let backKneeX = -10;
    let backKneeY = -22;
    let backFootX = -14;
    let backFootY = 0;

    let frontElbowX = 14;
    let frontElbowY = -66 + bob;
    let frontHandX = 24;
    let frontHandY = -70 + bob;

    let backElbowX = -12;
    let backElbowY = -64 + bob;
    let backHandX = -4;
    let backHandY = -60 + bob;

    if (body.animState === 'walk' || body.animState === 'run') {
      const stride = body.animState === 'run' ? 22 : 15;
      const lift = body.animState === 'run' ? 12 : 7;
      torsoLeanX = body.animState === 'run' ? 10 : 5;
      const s1 = Math.sin(gait);
      const s2 = Math.sin(gait + Math.PI);

      frontFootX = s1 * stride;
      frontFootY = Math.min(0, -Math.max(0, Math.cos(gait)) * lift);
      frontKneeX = frontFootX * 0.5 + 5;
      frontKneeY = -23 + frontFootY * 0.5;

      backFootX = s2 * stride;
      backFootY = Math.min(0, -Math.max(0, Math.cos(gait + Math.PI)) * lift);
      backKneeX = backFootX * 0.5 + 5;
      backKneeY = -23 + backFootY * 0.5;

      frontHandX = 16 - s1 * 12;
      frontHandY = -62;
      backHandX = -10 + s1 * 12;
      backHandY = -62;
    } else if (body.animState === 'crouch' || body.animState === 'land') {
      hipY = body.animState === 'land' ? -33 : -28;
      neckY = body.animState === 'land' ? -66 : -60;
      torsoLeanX = 8;
      frontKneeX = 16;
      frontKneeY = -16;
      frontFootX = 18;
      backKneeX = -12;
      backKneeY = -14;
      backFootX = -16;
      frontHandX = 22;
      frontHandY = -52;
    } else if (body.animState === 'jump' || body.animState === 'fall') {
      hipY = -50;
      neckY = -88;
      torsoLeanX = 4;
      frontKneeX = 15;
      frontKneeY = -28;
      frontFootX = 10;
      frontFootY = -10;
      backKneeX = -12;
      backKneeY = -26;
      backFootX = -18;
      backFootY = -8;
      frontHandX = 18;
      frontHandY = body.animState === 'jump' ? -92 : -76;
    } else if (body.animState === 'block') {
      hipY = -43;
      neckY = -79;
      torsoLeanX = -4;
      frontElbowX = 14;
      frontElbowY = -68;
      frontHandX = 18;
      frontHandY = -84;
      backElbowX = 10;
      backElbowY = -64;
      backHandX = 16;
      backHandY = -74;
    } else if (body.animState === 'hit' || body.animState === 'knockback') {
      hipY = -45;
      neckY = -81;
      torsoLeanX = -14;
      frontHandX = 8;
      frontHandY = -86;
      backHandX = -22;
      backHandY = -70;
    } else if (
      body.animState === 'lightAttack' ||
      body.animState === 'heavyAttack' ||
      body.animState === 'specialAttack' ||
      body.animState === 'ultimate'
    ) {
      if (body.attackPhase === 'startup') {
        torsoLeanX = -8;
        frontElbowX = -14;
        frontElbowY = -70;
        frontHandX = -20;
        frontHandY = -74;
      } else if (body.attackPhase === 'active') {
        const reach = body.animState === 'heavyAttack' ? 44 : 36;
        torsoLeanX = 12;
        frontElbowX = 24;
        frontElbowY = -70;
        frontHandX = reach;
        frontHandY = -72;
      } else {
        torsoLeanX = 6;
        frontElbowX = 18;
        frontElbowY = -66;
        frontHandX = 26;
        frontHandY = -66;
      }
    }

    return {
      hipY,
      neckY,
      torsoLeanX,
      frontKneeX,
      frontKneeY,
      frontFootX,
      frontFootY,
      backKneeX,
      backKneeY,
      backFootX,
      backFootY,
      frontElbowX,
      frontElbowY,
      frontHandX,
      frontHandY,
      backElbowX,
      backElbowY,
      backHandX,
      backHandY,
    };
  }

  private drawSpriteHitFlash(
    ctx: CanvasRenderingContext2D,
    src: HTMLCanvasElement,
    drawX: number,
    drawY: number,
    drawW: number,
    drawH: number
  ): void {
    if (!this.flashScratchCanvas && typeof document !== 'undefined') {
      this.flashScratchCanvas = document.createElement('canvas');
    }
    const scratch = this.flashScratchCanvas;
    if (!scratch) return;
    if (scratch.width !== src.width || scratch.height !== src.height) {
      scratch.width = src.width;
      scratch.height = src.height;
    }
    const sCtx = scratch.getContext('2d');
    if (!sCtx) return;
    sCtx.globalCompositeOperation = 'source-over';
    sCtx.clearRect(0, 0, scratch.width, scratch.height);
    sCtx.drawImage(src, 0, 0);
    sCtx.globalCompositeOperation = 'source-in';
    sCtx.fillStyle = '#ffffff';
    sCtx.fillRect(0, 0, scratch.width, scratch.height);

    ctx.save();
    ctx.globalAlpha = 0.65;
    ctx.drawImage(scratch, drawX, drawY, drawW, drawH);
    ctx.restore();
  }
}
