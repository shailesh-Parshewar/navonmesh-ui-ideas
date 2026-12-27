import * as THREE from 'three'

const textureCache = new Map<string, THREE.Texture>()
const loader = new THREE.TextureLoader()

export function getMcTexture(filename: string, animatedFrames = 1, tileRepeat = 1): THREE.Texture {
  const key = `${filename}:${animatedFrames}:${tileRepeat}`
  const existing = textureCache.get(key)
  if (existing) return existing

  const tex = loader.load(`/assets/minecraft/textures/${filename}`, (loaded) => {
    loaded.magFilter = THREE.NearestFilter
    loaded.minFilter = THREE.NearestFilter
    loaded.wrapS = THREE.RepeatWrapping
    loaded.wrapT = THREE.RepeatWrapping
    loaded.colorSpace = THREE.SRGBColorSpace
    loaded.repeat.set(tileRepeat, animatedFrames > 1 ? tileRepeat / animatedFrames : tileRepeat)
    loaded.needsUpdate = true
  })
  tex.magFilter = THREE.NearestFilter
  tex.minFilter = THREE.NearestFilter
  tex.wrapS = THREE.RepeatWrapping
  tex.wrapT = THREE.RepeatWrapping
  tex.colorSpace = THREE.SRGBColorSpace
  tex.repeat.set(tileRepeat, animatedFrames > 1 ? tileRepeat / animatedFrames : tileRepeat)
  textureCache.set(key, tex)
  return tex
}

const MATERIAL_TEXTURE_MAP: Record<
  string,
  { file: string; color?: string; emissive?: string; emissiveIntensity?: number; frames?: number; tile?: number }
> = {
  MC_Grass: { file: 'grass_block_top.png', color: '#79C05A' },
  MC_Dirt: { file: 'dirt.png', color: '#FFFFFF' },
  MC_Stone: { file: 'stone.png', color: '#FFFFFF' },
  MC_OakLog: { file: 'oak_log.png', color: '#FFFFFF' },
  MC_Leaves: { file: 'oak_leaves.png', color: '#59AE30' },
  MC_Obsidian: { file: 'obsidian.png', color: '#FFFFFF' },
  MC_EndObsidian: { file: 'obsidian.png', color: '#FFFFFF' },
  MC_NetherPortalSurface: {
    file: 'nether_portal.png',
    color: '#D8B4FE',
    emissive: '#A855F7',
    emissiveIntensity: 1.5,
    frames: 32,
  },
  MC_Netherrack: { file: 'netherrack.png', color: '#FFFFFF' },
  MC_Basalt: { file: 'basalt_side.png', color: '#FFFFFF' },
  MC_Blackstone: { file: 'blackstone.png', color: '#FFFFFF' },
  MC_NetherBrick: { file: 'nether_bricks.png', color: '#FFFFFF' },
  MC_LavaSurface: {
    file: 'lava_still.png',
    color: '#FFFFFF',
    emissive: '#FF5500',
    emissiveIntensity: 1.4,
    frames: 20,
    tile: 190,
  },
  MC_Glowstone: {
    file: 'glowstone.png',
    color: '#FFFFFF',
    emissive: '#FFCA64',
    emissiveIntensity: 1.2,
  },
  MC_SoulSand: { file: 'soul_sand.png', color: '#FFFFFF' },
  MC_SoulSoil: { file: 'soul_soil.png', color: '#FFFFFF' },
  MC_StoneBrick: { file: 'stone_bricks.png', color: '#FFFFFF' },
  MC_MossyBrick: { file: 'mossy_stone_bricks.png', color: '#FFFFFF' },
  MC_CrackedBrick: { file: 'cracked_stone_bricks.png', color: '#FFFFFF' },
  MC_EndStone: { file: 'end_stone.png', color: '#FFFFFF' },
  MC_GoldBlock: { file: 'gold_block.png', color: '#FFFFFF' },
}

export function applyMcTexturesToScene(root: THREE.Object3D) {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh
    if (!mesh.isMesh) return
    const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
    for (const m of mats) {
      if (!m || !(m instanceof THREE.MeshStandardMaterial)) continue
      const spec = MATERIAL_TEXTURE_MAP[m.name]
      if (!spec) continue
      m.map = getMcTexture(spec.file, spec.frames ?? 1, spec.tile ?? 1)
      if (spec.color) m.color.set(spec.color)
      if (spec.emissive) {
        m.emissive.set(spec.emissive)
        m.emissiveIntensity = spec.emissiveIntensity ?? 1.0
      }
      m.needsUpdate = true
    }
  })
}
