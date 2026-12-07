import { useEffect, useMemo } from 'react'
import { MeshPhysicalMaterial, MeshStandardMaterial } from 'three'

export function useSatinMaterials() {
  const materials = useMemo(
    () => ({
      grass: new MeshStandardMaterial({ color: '#4fd16f', roughness: 0.62, metalness: 0 }),
      grassDark: new MeshStandardMaterial({ color: '#33b85a', roughness: 0.7, metalness: 0 }),
      soil: new MeshStandardMaterial({ color: '#c28a58', roughness: 0.85, metalness: 0 }),
      rock: new MeshStandardMaterial({
        color: '#8c86d4',
        roughness: 0.78,
        metalness: 0.02,
        flatShading: true,
      }),
      sand: new MeshStandardMaterial({ color: '#f7e2b8', roughness: 0.7, metalness: 0 }),
      trunk: new MeshStandardMaterial({ color: '#8b5e45', roughness: 0.8 }),
      leaf: new MeshPhysicalMaterial({
        color: '#22c48a',
        roughness: 0.5,
        sheen: 0.6,
        sheenColor: '#d2fff0',
      }),
      leafPink: new MeshPhysicalMaterial({
        color: '#b57cff',
        roughness: 0.5,
        sheen: 0.6,
        sheenColor: '#ece6ff',
      }),
      white: new MeshPhysicalMaterial({
        color: '#ffffff',
        roughness: 0.45,
        clearcoat: 0.3,
        clearcoatRoughness: 0.4,
      }),
      pedestal: new MeshPhysicalMaterial({
        color: '#e9e1cf',
        roughness: 0.65,
        clearcoat: 0.1,
        clearcoatRoughness: 0.5,
      }),
      wood: new MeshStandardMaterial({ color: '#a97c52', roughness: 0.8 }),
      stone: new MeshStandardMaterial({ color: '#c3bfcf', roughness: 0.85, flatShading: true }),
      doorGreen: new MeshPhysicalMaterial({ color: '#58b87a', roughness: 0.45, clearcoat: 0.4 }),
      brass: new MeshStandardMaterial({ color: '#e0b04a', roughness: 0.3, metalness: 0.85 }),
      pumpkin: new MeshPhysicalMaterial({ color: '#f2a04a', roughness: 0.5, clearcoat: 0.3 }),
      cabbage: new MeshStandardMaterial({ color: '#9bd9a8', roughness: 0.7 }),
      mushCap: new MeshPhysicalMaterial({ color: '#e8777a', roughness: 0.5, clearcoat: 0.3 }),
      mushStem: new MeshStandardMaterial({ color: '#f7eedc', roughness: 0.7 }),
      lantern: new MeshStandardMaterial({
        color: '#ffe3a8',
        emissive: '#ffb84d',
        emissiveIntensity: 1.6,
        toneMapped: false,
      }),
      mountain: new MeshStandardMaterial({ color: '#8a84d8', roughness: 0.85, flatShading: true }),
      mountainDark: new MeshStandardMaterial({ color: '#6f6ac0', roughness: 0.85, flatShading: true }),
      snow: new MeshStandardMaterial({ color: '#ffffff', roughness: 0.55, flatShading: true }),
      cloud: new MeshStandardMaterial({ color: '#ffffff', roughness: 0.9, metalness: 0 }),
    }),
    [],
  )

  useEffect(
    () => () => {
      Object.values(materials).forEach((material) => material.dispose())
    },
    [materials],
  )

  return materials
}
