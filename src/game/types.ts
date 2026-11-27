export type Vec3 = { x: number; y: number; z: number }
export type BotState = 'patrol' | 'combat' | 'eliminated'
export type Bot = Vec3 & { id: number; health: number; state: BotState; cooldown: number; targetX: number; targetZ: number }
export type Loot = Vec3 & { id: number; kind: 'medkit' | 'ammo' | 'shield'; collected: boolean }
