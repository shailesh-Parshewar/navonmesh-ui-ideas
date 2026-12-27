import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'
import { getMcTexture } from '../lib/mcTextures'

export type VoxelMaterialVariant =
  | 'quartz'
  | 'nether_brick'
  | 'blackstone'
  | 'basalt'
  | 'gold'
  | 'magma'

const FONT_5X5: Record<string, string[]> = {
  A: ['.###.', '#...#', '#####', '#...#', '#...#'],
  B: ['####.', '#...#', '####.', '#...#', '####.'],
  C: ['.####', '#....', '#....', '#....', '.####'],
  D: ['####.', '#...#', '#...#', '#...#', '####.'],
  E: ['#####', '#....', '####.', '#....', '#####'],
  F: ['#####', '#....', '####.', '#....', '#....'],
  G: ['.####', '#....', '#..##', '#...#', '.####'],
  H: ['#...#', '#...#', '#####', '#...#', '#...#'],
  I: ['#####', '..#..', '..#..', '..#..', '#####'],
  J: ['..###', '...#.', '...#.', '#..#.', '.##..'],
  K: ['#...#', '#..#.', '###..', '#..#.', '#...#'],
  L: ['#....', '#....', '#....', '#....', '#####'],
  M: ['#...#', '##.##', '#.#.#', '#...#', '#...#'],
  N: ['#...#', '##..#', '#.#.#', '#..##', '#...#'],
  O: ['.###.', '#...#', '#...#', '#...#', '.###.'],
  P: ['####.', '#...#', '####.', '#....', '#....'],
  Q: ['.###.', '#...#', '#.#.#', '#..#.', '.##.#'],
  R: ['####.', '#...#', '####.', '#..#.', '#...#'],
  S: ['.####', '#....', '.###.', '....#', '####.'],
  T: ['#####', '..#..', '..#..', '..#..', '..#..'],
  U: ['#...#', '#...#', '#...#', '#...#', '.###.'],
  V: ['#...#', '#...#', '#...#', '.#.#.', '..#..'],
  W: ['#...#', '#...#', '#.#.#', '##.##', '#...#'],
  X: ['#...#', '.#.#.', '..#..', '.#.#.', '#...#'],
  Y: ['#...#', '.#.#.', '..#..', '..#..', '..#..'],
  Z: ['#####', '...#.', '..#..', '.#...', '#####'],
  '0': ['.###.', '#..##', '#.#.#', '##..#', '.###.'],
  '1': ['..#..', '.##..', '..#..', '..#..', '.###.'],
  '2': ['.###.', '#...#', '..##.', '.#...', '#####'],
  '3': ['####.', '....#', '.###.', '....#', '####.'],
  '4': ['#...#', '#...#', '#####', '....#', '....#'],
  '5': ['#####', '#....', '####.', '....#', '####.'],
  '6': ['.###.', '#....', '####.', '#...#', '.###.'],
  '7': ['#####', '....#', '...#.', '..#..', '..#..'],
  '8': ['.###.', '#...#', '.###.', '#...#', '.###.'],
  '9': ['.###.', '#...#', '.####', '....#', '.###.'],
  '.': ['.....', '.....', '.....', '.....', '..#..'],
  '!': ['..#..', '..#..', '..#..', '.....', '..#..'],
  '-': ['.....', '.....', '#####', '.....', '.....'],
  '/': ['....#', '...#.', '..#..', '.#...', '#....'],
  ':': ['.....', '..#..', '.....', '..#..', '.....'],
  ' ': ['.....', '.....', '.....', '.....', '.....'],
}

const VARIANT_STYLES: Record<
  VoxelMaterialVariant,
  { file: string; color: string; emissive?: string; emissiveIntensity?: number; roughness: number }
> = {
  quartz: { file: 'quartz_block_side.png', color: '#FFFFFF', roughness: 0.55 },
  nether_brick: { file: 'nether_bricks.png', color: '#FFFFFF', roughness: 0.85 },
  blackstone: { file: 'blackstone.png', color: '#FFFFFF', roughness: 0.82 },
  basalt: { file: 'basalt_side.png', color: '#FFFFFF', roughness: 0.8 },
  gold: { file: 'gold_block.png', color: '#FFFFFF', emissive: '#D48A14', emissiveIntensity: 0.25, roughness: 0.32 },
  magma: { file: 'magma.png', color: '#FFFFFF', emissive: '#FF5B12', emissiveIntensity: 0.75, roughness: 0.65 },
}

interface VoxelTextProps {
  text: string
  position?: [number, number, number]
  rotation?: [number, number, number]
  blockSize?: number
  variant?: VoxelMaterialVariant
}

export function VoxelText({
  text,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  blockSize = 0.24,
  variant = 'quartz',
}: VoxelTextProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null)

  const coords = useMemo(() => {
    const upper = text.toUpperCase()
    const list: [number, number][] = []
    const charStep = 6
    const totalCols = Math.max(1, upper.length * charStep - 1)
    const offsetX = totalCols * 0.5

    for (let ci = 0; ci < upper.length; ci++) {
      const glyph = FONT_5X5[upper[ci]] ?? FONT_5X5[' ']
      for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 5; col++) {
          if (glyph[row][col] === '#') {
            list.push([ci * charStep + col - offsetX, (4 - row) - 2])
          }
        }
      }
    }
    return list
  }, [text])

  useEffect(() => {
    const mesh = meshRef.current
    if (!mesh) return
    const dummy = new THREE.Object3D()
    for (let i = 0; i < coords.length; i++) {
      dummy.position.set(coords[i][0] * blockSize, coords[i][1] * blockSize, 0)
      dummy.scale.setScalar(blockSize * 0.96)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
    }
    mesh.instanceMatrix.needsUpdate = true
  }, [coords, blockSize])

  const style = VARIANT_STYLES[variant]
  const map = useMemo(() => getMcTexture(style.file), [style.file])

  if (coords.length === 0) return null

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined, undefined, coords.length]}
      position={position}
      rotation={rotation}
      castShadow
      receiveShadow
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        map={map}
        color={style.color}
        roughness={style.roughness}
        emissive={style.emissive ?? '#000000'}
        emissiveIntensity={style.emissiveIntensity ?? 0}
      />
    </instancedMesh>
  )
}
