import * as THREE from 'three'
import {
  createBackLeftTexture,
  createBackRightTexture,
  createCoverTexture,
  createPrizesLeftTexture,
  createPrizesRightTexture,
  createTimelineLeftTexture,
  createTimelineRightTexture,
  createTracksLeftTexture,
  createTracksRightTexture,
} from './bookTextures'

interface SheetEntry {
  pivot: THREE.Group
  frontMesh: THREE.Mesh
  backMesh: THREE.Mesh
  frontGeo: THREE.PlaneGeometry
  backGeo: THREE.PlaneGeometry
  frontBase: Float32Array
  backBase: Float32Array
  currentAngle: number
}

export class BookSceneEngine {
  private container: HTMLElement
  private renderer: THREE.WebGLRenderer
  private scene: THREE.Scene
  private camera: THREE.PerspectiveCamera
  private bookGroup: THREE.Group
  private sheets: SheetEntry[] = []
  private textures: THREE.Texture[] = []
  private geometries: THREE.BufferGeometry[] = []
  private materials: THREE.Material[] = []
  private raycaster = new THREE.Raycaster()

  private targetPage = 0
  private currentPage = 0
  private pointerX = 0
  private pointerY = 0
  private smoothPointerX = 0
  private smoothPointerY = 0
  private reducedMotion = false
  private paused = false
  private rafId: number | null = null
  private resizeObserver: ResizeObserver | null = null
  private disposed = false
  private onPageRequest?: (page: number) => void

  constructor(
    container: HTMLElement,
    reducedMotion = false,
    onPageRequest?: (page: number) => void
  ) {
    this.container = container
    this.reducedMotion = reducedMotion
    this.onPageRequest = onPageRequest

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    })
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    this.renderer.setSize(container.clientWidth || 800, container.clientHeight || 600)
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping
    this.renderer.toneMappingExposure = 1.12
    container.appendChild(this.renderer.domElement)

    this.scene = new THREE.Scene()
    this.scene.background = new THREE.Color('#0B0E14')
    this.scene.fog = new THREE.Fog('#0B0E14', 12, 26)

    const aspect = (container.clientWidth || 800) / Math.max(1, container.clientHeight || 600)
    this.camera = new THREE.PerspectiveCamera(36, aspect, 0.1, 50)
    this.camera.position.set(0.0, 4.4, 4.2)
    this.camera.lookAt(0, 0.0, 0)

    this.bookGroup = new THREE.Group()
    this.scene.add(this.bookGroup)

    this.buildLightsAndDesk()
    this.buildComicBook()

    this.resizeObserver = new ResizeObserver(() => this.handleResize())
    this.resizeObserver.observe(container)
    this.renderer.domElement.addEventListener('pointerdown', this.handlePointerDown)
  }

  private buildLightsAndDesk() {
    const ambient = new THREE.AmbientLight('#F4EFE6', 0.85)
    this.scene.add(ambient)

    const keyLight = new THREE.DirectionalLight('#FFF7EA', 1.85)
    keyLight.position.set(2.5, 9.0, 3.5)
    keyLight.castShadow = true
    keyLight.shadow.mapSize.set(1024, 1024)
    keyLight.shadow.camera.near = 1
    keyLight.shadow.camera.far = 20
    keyLight.shadow.camera.left = -5
    keyLight.shadow.camera.right = 5
    keyLight.shadow.camera.top = 5
    keyLight.shadow.camera.bottom = -5
    this.scene.add(keyLight)

    const cyanRim = new THREE.PointLight('#00A8E8', 4.5, 16)
    cyanRim.position.set(-5.0, 2.5, -2.5)
    this.scene.add(cyanRim)

    const redRim = new THREE.PointLight('#E63946', 4.0, 16)
    redRim.position.set(5.0, 2.5, -2.5)
    this.scene.add(redRim)

    const deskGeo = new THREE.PlaneGeometry(36, 28)
    const deskMat = new THREE.MeshStandardMaterial({
      color: '#0D1119',
      roughness: 0.92,
      metalness: 0.08,
    })
    this.geometries.push(deskGeo)
    this.materials.push(deskMat)
    const desk = new THREE.Mesh(deskGeo, deskMat)
    desk.rotation.x = -Math.PI / 2
    desk.position.y = -0.25
    desk.receiveShadow = true
    this.scene.add(desk)

    const grid = new THREE.GridHelper(28, 40, '#1E293B', '#141B29')
    grid.position.y = -0.24
    this.scene.add(grid)
  }

  private buildComicBook() {
    const pageW = 2.85
    const pageH = 3.85

    const backGeo = new THREE.BoxGeometry(pageW + 0.08, 0.06, pageH + 0.08)
    const backMat = new THREE.MeshStandardMaterial({ color: '#111111', roughness: 0.7 })
    this.geometries.push(backGeo)
    this.materials.push(backMat)
    const backCover = new THREE.Mesh(backGeo, backMat)
    backCover.position.set(pageW * 0.5, -0.05, 0)
    backCover.castShadow = true
    backCover.receiveShadow = true
    this.bookGroup.add(backCover)

    const spineGeo = new THREE.CylinderGeometry(0.05, 0.05, pageH + 0.08, 16)
    this.geometries.push(spineGeo)
    const spine = new THREE.Mesh(spineGeo, backMat)
    spine.rotation.x = Math.PI / 2
    spine.position.set(-0.02, -0.02, 0)
    this.bookGroup.add(spine)

    // 5 Turning Sheets with Front (Right-facing) and Back (Left-facing when turned)
    const frontTextures = [
      createCoverTexture(),
      createTracksRightTexture(),
      createTimelineRightTexture(),
      createPrizesRightTexture(),
      createBackRightTexture(),
    ]
    const backTextures = [
      createTracksLeftTexture('ALL'),
      createTimelineLeftTexture(),
      createPrizesLeftTexture(),
      createBackLeftTexture(),
      createCoverTexture(),
    ]
    this.textures.push(...frontTextures, ...backTextures)

    for (let i = 0; i < 5; i++) {
      const frontGeo = new THREE.PlaneGeometry(pageW, pageH, 24, 6)
      frontGeo.rotateX(-Math.PI / 2)
      frontGeo.translate(pageW * 0.5, 0.002, 0)

      // Back face of the turning sheet: rotateY(PI) then rotateX(-PI/2) so when flipped by pivot.rotation.z=PI it faces +Y (up) and reads upright left-to-right
      const backGeo = new THREE.PlaneGeometry(pageW, pageH, 24, 6)
      backGeo.rotateY(Math.PI)
      backGeo.rotateX(-Math.PI / 2)
      backGeo.translate(pageW * 0.5, -0.002, 0)

      this.geometries.push(frontGeo, backGeo)

      const frontMat = new THREE.MeshStandardMaterial({
        map: frontTextures[i],
        roughness: i === 0 ? 0.45 : 0.78,
        metalness: 0.02,
      })
      const backMatSide = new THREE.MeshStandardMaterial({
        map: backTextures[i],
        roughness: 0.78,
        metalness: 0.02,
        side: THREE.DoubleSide,
      })
      this.materials.push(frontMat, backMatSide)

      const frontMesh = new THREE.Mesh(frontGeo, frontMat)
      const backMesh = new THREE.Mesh(backGeo, backMatSide)
      frontMesh.castShadow = true
      frontMesh.receiveShadow = true
      backMesh.castShadow = true
      backMesh.receiveShadow = true
      frontMesh.userData = { sheetIndex: i, side: 'right' }
      backMesh.userData = { sheetIndex: i, side: 'left' }

      const pivot = new THREE.Group()
      pivot.position.set(0, 0.02 + (4 - i) * 0.007, 0)
      pivot.add(frontMesh)
      pivot.add(backMesh)
      this.bookGroup.add(pivot)

      this.sheets.push({
        pivot,
        frontMesh,
        backMesh,
        frontGeo,
        backGeo,
        frontBase: new Float32Array(frontGeo.attributes.position.array),
        backBase: new Float32Array(backGeo.attributes.position.array),
        currentAngle: 0,
      })
    }
  }

  private handlePointerDown = (e: PointerEvent) => {
    if (!this.onPageRequest) return
    const rect = this.renderer.domElement.getBoundingClientRect()
    const ndc = new THREE.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    )
    this.raycaster.setFromCamera(ndc, this.camera)
    const hits = this.raycaster.intersectObjects(this.bookGroup.children, true)
    if (hits.length === 0) return

    if (this.targetPage === 0) {
      this.onPageRequest(1)
      return
    }

    const hitX = hits[0].point.x
    if (hitX < 0) {
      this.onPageRequest(Math.max(0, this.targetPage - 1))
    } else {
      this.onPageRequest(this.targetPage >= 4 ? 0 : this.targetPage + 1)
    }
  }

  public setTargetPage(pageIndex: number) {
    this.targetPage = Math.max(0, Math.min(4, pageIndex))
  }

  public setPointer(nx: number, ny: number) {
    this.pointerX = nx
    this.pointerY = ny
  }

  public setPaused(paused: boolean) {
    this.paused = paused
  }

  public start() {
    if (this.rafId !== null || this.disposed) return
    const tick = () => {
      if (this.disposed) return
      if (!this.paused) {
        this.update()
        this.renderer.render(this.scene, this.camera)
      }
      this.rafId = requestAnimationFrame(tick)
    }
    this.rafId = requestAnimationFrame(tick)
  }

  private update() {
    const lerpFactor = this.reducedMotion ? 0.35 : 0.09
    this.currentPage += (this.targetPage - this.currentPage) * lerpFactor
    this.smoothPointerX += (this.pointerX - this.smoothPointerX) * 0.08
    this.smoothPointerY += (this.pointerY - this.smoothPointerY) * 0.08

    const openAmount = Math.min(1, this.currentPage / 0.85)
    // Closed cover centered at x=0 by shifting bookGroup left by half page width
    this.bookGroup.position.x = THREE.MathUtils.lerp(-1.42, 0.0, openAmount)
    this.bookGroup.rotation.x = THREE.MathUtils.lerp(0.18, 0.06, openAmount) + this.smoothPointerY * 0.03
    this.bookGroup.rotation.y = THREE.MathUtils.lerp(-0.14, 0.0, openAmount) + this.smoothPointerX * 0.05

    // Camera focuses directly on the book: close on closed cover, wide enough to frame full 2-page spread when open
    const aspect = (this.container.clientWidth || 800) / Math.max(1, this.container.clientHeight || 600)
    const portraitBoost = aspect < 1 ? 1.55 : 1.0
    this.camera.position.x = THREE.MathUtils.lerp(0.15, 0.0, openAmount) + this.smoothPointerX * 0.12
    this.camera.position.y = THREE.MathUtils.lerp(5.2, 6.2 * portraitBoost, openAmount)
    this.camera.position.z = THREE.MathUtils.lerp(3.2, 2.7 * portraitBoost, openAmount)
    this.camera.lookAt(0, 0.0, 0)

    for (let i = 0; i < this.sheets.length; i++) {
      const sheet = this.sheets[i]
      const p = THREE.MathUtils.clamp(this.currentPage - i, 0, 1)
      const angle = p * Math.PI * 0.96
      sheet.currentAngle += (angle - sheet.currentAngle) * (this.reducedMotion ? 0.5 : 0.13)
      sheet.pivot.rotation.z = sheet.currentAngle

      sheet.pivot.position.y =
        sheet.currentAngle > Math.PI * 0.5
          ? 0.02 + i * 0.007
          : 0.02 + (4 - i) * 0.007

      // Parabolic page curl during turn
      const curl = Math.sin(sheet.currentAngle) * 0.34
      for (const [geo, base] of [
        [sheet.frontGeo, sheet.frontBase],
        [sheet.backGeo, sheet.backBase],
      ] as const) {
        const posAttr = geo.attributes.position as THREE.BufferAttribute
        const arr = posAttr.array as Float32Array
        for (let v = 0; v < posAttr.count; v++) {
          const bx = base[v * 3]
          const by = base[v * 3 + 1]
          const normX = bx / 2.85
          arr[v * 3 + 1] = by + Math.sin(normX * Math.PI) * curl
        }
        posAttr.needsUpdate = true
      }
    }
  }

  private handleResize() {
    if (this.disposed) return
    const w = this.container.clientWidth || 800
    const h = this.container.clientHeight || 600
    this.camera.aspect = w / Math.max(1, h)
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(w, h)
  }

  public dispose() {
    if (this.disposed) return
    this.disposed = true
    this.renderer.domElement.removeEventListener('pointerdown', this.handlePointerDown)
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId)
      this.rafId = null
    }
    this.resizeObserver?.disconnect()
    for (const t of this.textures) t.dispose()
    for (const g of this.geometries) g.dispose()
    for (const m of this.materials) m.dispose()
    this.renderer.dispose()
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement)
    }
  }
}
