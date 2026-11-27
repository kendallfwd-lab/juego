import type { Loot, Vec3 } from './types'
export const WORLD_RADIUS = 58
export const STARTING_ZONE_RADIUS = 54
export const BUILDINGS: Array<Vec3 & { w: number; d: number; h: number; color: string }> = [{ x: -22, y: 3, z: -19, w: 12, d: 9, h: 6, color: '#374151' },{ x: -5, y: 2, z: -27, w: 8, d: 8, h: 4, color: '#4b5563' },{ x: 21, y: 4, z: -22, w: 15, d: 10, h: 8, color: '#334155' },{ x: 27, y: 2.5, z: 14, w: 9, d: 10, h: 5, color: '#52525b' },{ x: -25, y: 2, z: 22, w: 10, d: 8, h: 4, color: '#475569' },{ x: 2, y: 3.5, z: 28, w: 14, d: 9, h: 7, color: '#3f3f46' }]
export const INITIAL_LOOT: Loot[] = [{ id: 1, x: -8, y: .5, z: -5, kind: 'ammo', collected: false },{ id: 2, x: 13, y: .5, z: -10, kind: 'medkit', collected: false },{ id: 3, x: -16, y: .5, z: 14, kind: 'shield', collected: false },{ id: 4, x: 8, y: .5, z: 19, kind: 'ammo', collected: false },{ id: 5, x: 31, y: .5, z: 2, kind: 'medkit', collected: false }]
