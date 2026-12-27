import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import type { MirrorDeskState } from '../timeline/scrollTimeline'
import { CameraController } from './Scene3D/CameraController'
import { DeskEnvironment } from './Scene3D/DeskEnvironment'
import { MagnifyingGlass } from './Scene3D/MagnifyingGlass'
import { TimelineChart } from './Scene3D/TimelineChart'
import { WallNoticeboard } from './Scene3D/WallNoticeboard'

export function MirrorDeskCanvas({
  stateRef,
  uiState,
  onJumpTo,
}: {
  stateRef: React.RefObject<MirrorDeskState>
  uiState: MirrorDeskState
  onJumpTo: (progress: number) => void
}) {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        shadows
        dpr={[1, 1.75]}
        camera={{ position: [-9.0, 7.6, -0.35], fov: 44, near: 0.1, far: 60 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#191026']} />
        <Suspense fallback={null}>
          <CameraController stateRef={stateRef} />
          <DeskEnvironment stateRef={stateRef} uiState={uiState} />
          <MagnifyingGlass stateRef={stateRef} />
          <TimelineChart uiState={uiState} />
          <WallNoticeboard uiState={uiState} onJumpTo={onJumpTo} />
        </Suspense>
      </Canvas>
    </div>
  )
}
