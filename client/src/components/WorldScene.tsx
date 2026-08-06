import { Float, RoundedBox } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, useState } from 'react'
import type { Group } from 'three'
import type { World, WorldId } from '../data/content'

type ToyProps = {
  world: World
  active?: boolean
  interactive?: boolean
  onSelect?: (id: WorldId) => void
}

function pointerHandlers(
  interactive: boolean,
  worldId: WorldId,
  setHovered: (v: boolean) => void,
  onSelect?: (id: WorldId) => void,
) {
  if (!interactive) return {}
  return {
    onPointerOver: (e: { stopPropagation: () => void }) => {
      e.stopPropagation()
      setHovered(true)
      document.body.style.cursor = 'pointer'
    },
    onPointerOut: () => {
      setHovered(false)
      document.body.style.cursor = 'auto'
    },
    onClick: (e: { stopPropagation: () => void }) => {
      e.stopPropagation()
      onSelect?.(worldId)
    },
  }
}

/** Gentle face-camera sway — never spins to the back */
function useFrontSway(active: boolean, hovered: boolean, amp = 0.22) {
  const group = useRef<Group>(null)
  const scale = active || hovered ? 1.08 : 1

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    const boost = hovered || active ? 1.35 : 1
    group.current.rotation.y = Math.sin(t * 0.9) * amp * boost
    group.current.rotation.x = Math.sin(t * 0.7) * 0.06
    const s = group.current.scale.x + (scale - group.current.scale.x) * 0.12
    group.current.scale.setScalar(s)
  })

  return group
}

/** Datawise — dashboard + lineage (always faces forward) */
function LineageToy({ world, active = false, interactive = false, onSelect }: ToyProps) {
  const [hovered, setHovered] = useState(false)
  const group = useFrontSway(active, hovered, 0.18)

  const bars = useMemo(() => [0.45, 0.75, 1.05, 0.65, 0.9], [])

  return (
    <Float speed={1.6} rotationIntensity={0} floatIntensity={0.45}>
      <group
        ref={group}
        {...pointerHandlers(interactive, world.id, setHovered, onSelect)}
      >
        <RoundedBox args={[2.1, 1.45, 0.12]} radius={0.12} smoothness={4} position={[0, 0.05, 0]}>
          <meshPhysicalMaterial
            color="#ffffff"
            roughness={0.2}
            metalness={0.05}
            transmission={0.35}
            thickness={0.4}
            transparent
            opacity={0.92}
          />
        </RoundedBox>

        {bars.map((h, i) => (
          <RoundedBox
            key={i}
            args={[0.22, h, 0.18]}
            radius={0.04}
            smoothness={3}
            position={[-0.7 + i * 0.35, -0.55 + h / 2, 0.18]}
          >
            <meshStandardMaterial
              color={i % 2 === 0 ? world.accent : world.accentEnd}
              roughness={0.25}
              metalness={0.35}
              emissive={world.accent}
              emissiveIntensity={hovered || active ? 0.25 : 0.08}
            />
          </RoundedBox>
        ))}

        {[
          [-0.85, 0.55, 0.35],
          [0, 0.7, 0.4],
          [0.85, 0.5, 0.35],
        ].map((pos, i) => (
          <mesh key={`n-${i}`} position={pos as [number, number, number]}>
            <sphereGeometry args={[0.12, 20, 20]} />
            <meshStandardMaterial
              color={world.accentEnd}
              emissive={world.accent}
              emissiveIntensity={0.35}
            />
          </mesh>
        ))}

        <mesh position={[-0.42, 0.62, 0.38]} rotation={[0, 0, -0.2]}>
          <cylinderGeometry args={[0.025, 0.025, 0.75, 8]} />
          <meshStandardMaterial color={world.accent} transparent opacity={0.7} />
        </mesh>
        <mesh position={[0.42, 0.6, 0.38]} rotation={[0, 0, 0.25]}>
          <cylinderGeometry args={[0.025, 0.025, 0.75, 8]} />
          <meshStandardMaterial color={world.accentEnd} transparent opacity={0.7} />
        </mesh>
      </group>
    </Float>
  )
}

/** TickerTrend — candlesticks facing forward */
function ChartToy({ world, active = false, interactive = false, onSelect }: ToyProps) {
  const [hovered, setHovered] = useState(false)
  const group = useFrontSway(active, hovered, 0.16)

  const candles = useMemo(
    () => [
      { x: -0.85, body: 0.45, wick: 0.75, up: true },
      { x: -0.4, body: 0.35, wick: 0.55, up: false },
      { x: 0.05, body: 0.6, wick: 0.9, up: true },
      { x: 0.5, body: 0.4, wick: 0.7, up: true },
      { x: 0.95, body: 0.85, wick: 1.15, up: true },
    ],
    [],
  )

  return (
    <Float speed={1.5} rotationIntensity={0} floatIntensity={0.4}>
      <group
        ref={group}
        {...pointerHandlers(interactive, world.id, setHovered, onSelect)}
      >
        <RoundedBox args={[2.3, 0.12, 1.1]} radius={0.06} smoothness={3} position={[0, -0.85, 0]}>
          <meshStandardMaterial color="#e8e4f8" roughness={0.4} />
        </RoundedBox>

        {candles.map((c, i) => (
          <group key={i} position={[c.x, -0.75, 0]}>
            <mesh position={[0, c.wick / 2, 0]}>
              <boxGeometry args={[0.045, c.wick, 0.045]} />
              <meshStandardMaterial color={world.accentEnd} />
            </mesh>
            <RoundedBox
              args={[0.28, c.body, 0.28]}
              radius={0.04}
              smoothness={3}
              position={[0, c.body / 2 + 0.08, 0]}
            >
              <meshStandardMaterial
                color={c.up ? world.accent : '#9aa0c8'}
                roughness={0.2}
                metalness={0.35}
                emissive={c.up ? world.accent : '#6b6f90'}
                emissiveIntensity={hovered || active ? 0.3 : 0.1}
              />
            </RoundedBox>
          </group>
        ))}

        <mesh position={[1.25, 0.55, 0]} rotation={[0, 0, -Math.PI / 2]}>
          <coneGeometry args={[0.18, 0.35, 16]} />
          <meshStandardMaterial
            color={world.accent}
            emissive={world.accentEnd}
            emissiveIntensity={0.35}
          />
        </mesh>
      </group>
    </Float>
  )
}

/** Support — sleek AI assistant (soft visor, no clown face) */
function BotToy({ world, active = false, interactive = false, onSelect }: ToyProps) {
  const [hovered, setHovered] = useState(false)
  const group = useRef<Group>(null)
  const scale = active || hovered ? 1.08 : 1

  useFrame((state) => {
    if (!group.current) return
    const t = state.clock.elapsedTime
    const boost = hovered || active ? 1.3 : 1
    // soft sway only — stays facing you
    group.current.rotation.y = Math.sin(t * 0.85) * 0.2 * boost
    group.current.rotation.x = Math.sin(t * 0.65) * 0.05
    group.current.position.y = -0.15 + Math.sin(t * 1.8) * 0.05
    const s = group.current.scale.x + (scale - group.current.scale.x) * 0.12
    group.current.scale.setScalar(s)
  })

  return (
    <Float speed={1.8} rotationIntensity={0} floatIntensity={0.25}>
      <group
        ref={group}
        scale={0.92}
        position={[0, -0.15, 0]}
        {...pointerHandlers(interactive, world.id, setHovered, onSelect)}
      >
        {/* soft capsule body */}
        <mesh position={[0, -0.15, 0]}>
          <capsuleGeometry args={[0.48, 0.55, 12, 24]} />
          <meshPhysicalMaterial
            color={world.accent}
            roughness={0.22}
            metalness={0.15}
            clearcoat={0.8}
            clearcoatRoughness={0.2}
            emissive={world.accentEnd}
            emissiveIntensity={hovered || active ? 0.12 : 0.04}
          />
        </mesh>

        {/* head */}
        <mesh position={[0, 0.78, 0]}>
          <sphereGeometry args={[0.52, 32, 32]} />
          <meshPhysicalMaterial
            color={world.accentEnd}
            roughness={0.2}
            metalness={0.12}
            clearcoat={0.85}
          />
        </mesh>

        {/* soft dark face plate */}
        <RoundedBox args={[0.72, 0.38, 0.08]} radius={0.14} smoothness={4} position={[0, 0.78, 0.42]}>
          <meshStandardMaterial color="#2a2540" roughness={0.35} />
        </RoundedBox>

        {/* glowing visor eyes — soft ovals, not black dots */}
        <mesh position={[-0.16, 0.8, 0.48]} scale={[1, 0.55, 0.4]}>
          <sphereGeometry args={[0.11, 16, 16]} />
          <meshStandardMaterial
            color="#c4b5fd"
            emissive="#8b7cff"
            emissiveIntensity={hovered || active ? 1.2 : 0.75}
          />
        </mesh>
        <mesh position={[0.16, 0.8, 0.48]} scale={[1, 0.55, 0.4]}>
          <sphereGeometry args={[0.11, 16, 16]} />
          <meshStandardMaterial
            color="#c4b5fd"
            emissive="#8b7cff"
            emissiveIntensity={hovered || active ? 1.2 : 0.75}
          />
        </mesh>

        {/* tiny status LED */}
        <mesh position={[0, 0.68, 0.48]}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshStandardMaterial
            color="#7CFFB2"
            emissive="#7CFFB2"
            emissiveIntensity={0.9}
          />
        </mesh>

        {/* ear nubs */}
        <mesh position={[-0.52, 0.78, 0]} rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.08, 0.12, 6, 12]} />
          <meshStandardMaterial color={world.accent} />
        </mesh>
        <mesh position={[0.52, 0.78, 0]} rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.08, 0.12, 6, 12]} />
          <meshStandardMaterial color={world.accent} />
        </mesh>

        {/* floating chat bubble — clean, no face props */}
        <group position={[0.85, 1.05, 0.15]}>
          <RoundedBox args={[0.55, 0.4, 0.08]} radius={0.12} smoothness={4}>
            <meshStandardMaterial color="#ffffff" roughness={0.3} />
          </RoundedBox>
          <mesh position={[-0.12, -0.22, 0]} rotation={[0, 0, 0.5]}>
            <coneGeometry args={[0.08, 0.16, 8]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          {/* message dots */}
          {[-0.14, 0, 0.14].map((x) => (
            <mesh key={x} position={[x, 0.02, 0.06]}>
              <sphereGeometry args={[0.045, 12, 12]} />
              <meshStandardMaterial
                color={world.accent}
                emissive={world.accent}
                emissiveIntensity={0.4}
              />
            </mesh>
          ))}
        </group>
      </group>
    </Float>
  )
}

export function WorldToy({ world, active, interactive, onSelect }: ToyProps) {
  if (world.shape === 'lineage') {
    return (
      <LineageToy world={world} active={active} interactive={interactive} onSelect={onSelect} />
    )
  }
  if (world.shape === 'chart') {
    return <ChartToy world={world} active={active} interactive={interactive} onSelect={onSelect} />
  }
  return <BotToy world={world} active={active} interactive={interactive} onSelect={onSelect} />
}

export function WorldLights() {
  return (
    <>
      <ambientLight intensity={0.95} />
      <directionalLight position={[3, 5, 2]} intensity={1.2} />
      <pointLight position={[-2, 2, 2]} intensity={0.65} color="#7C5CFF" />
      <pointLight position={[2, 1, 2]} intensity={0.5} color="#5B8CFF" />
    </>
  )
}
