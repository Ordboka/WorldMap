import type { P2 } from '@/engine/kit'
import type { Landmark } from '@/engine/world'
import { spruce } from '../../gavleborg/models'
import { birch } from '../models'
import { cathedral, scraper } from './models'

// The white cathedral, the coffee, and the long old bridge in front of them, in the first week of October. The town keeps its July to itself.
const landmark: Landmark = (kit, g) => {
  kit.disk(g, '#8f8a46', 0.56, 0.05, 0, 0, 0, 0.53, 26); const water: P2[] = [[-0.54, 0.12], [-0.2, 0.1], [0.2, 0.1], [0.54, 0.12], [0.45, 0.32], [0.2, 0.36], [-0.2, 0.36], [-0.45, 0.32]]; kit.area(g, '#5b93ad', water, { y: 0.046, h: 0.008, soft: false })
  const c = cathedral(kit, g); c.position.set(0.08, 0.05, -0.14); c.scale.setScalar(0.42); const s = scraper(kit, g); s.position.set(-0.3, 0.05, -0.12); s.scale.setScalar(0.27)
  const N = 7, S = 0.132, arch: P2[] = [[-S / 2, 0], [-S / 2, 0.12], [S / 2, 0.12], [S / 2, 0], ...Array.from({ length: 9 }, (_, k): P2 => { const a = (k / 8) * Math.PI; return [Math.cos(a) * S * 0.36, k % 8 ? 0.03 + Math.sin(a) * 0.055 : 0] })]; for (let i = 0; i < N; i++) { const x = (i - (N - 1) / 2) * S; kit.cut(g, i % 2 ? '#b3aca2' : '#aaa298', arch, 0.09, x, 0.045, 0.22); for (const z of [-0.04, 0.04]) kit.box(g, '#c9c2b7', S + 0.001, 0.022, 0.012, x, 0.163, 0.22 + z) }
  birch(kit, g, 0.36, -0.18, 0.3, 0.05); birch(kit, g, -0.46, 0.0, 0.24, 0.05); spruce(kit, g, 0.32, -0.32, 0.26, 0.05, 1); spruce(kit, g, -0.12, -0.38, 0.28, 0.05, 2)
}
export default landmark
