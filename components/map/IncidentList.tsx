'use client'

import { useState } from 'react'
import type { Incident } from './types'
import { INCIDENT_COLORS, INCIDENT_LABELS, formatTime } from './utils'

interface Props {
  incidents: Incident[]
  selectedId: string | null
  onSelect: (inc: Incident) => void
  onBack: () => void
  visible: boolean
}

export default function IncidentList({ incidents, selectedId, onSelect, onBack, visible }: Props) {
  return (
    <div
      className="absolute left-0 top-0 h-full z-20 flex flex-col"
      style={{
        width: 220,
        background: 'linear-gradient(180deg, #030f1e 0%, #020d1a 100%)',
        borderRight: '1px solid rgba(0,212,255,0.12)',
        transform: visible ? 'translateX(0)' : 'translateX(-100%)',
        opacity: visible ? 1 : 0,
        transition: 'transform 0.45s cubic-bezier(0.4,0,0.2,1), opacity 0.35s ease',
        pointerEvents: visible ? 'auto' : 'none',
        boxShadow: '8px 0 40px rgba(0,0,0,0.5)',
      }}
    >
      {/* Header */}
      <div
        className="flex-shrink-0 flex items-center justify-between px-3 py-2.5"
        style={{ borderBottom: '1px solid rgba(0,212,255,0.12)' }}
      >
        <BackButton onClick={onBack} />
        <span
          className="text-[8px] tracking-[0.18em] uppercase"
          style={{ color: '#00e5c8', fontFamily: 'monospace', opacity: 0.8 }}
        >
          SAN JUAN · {incidents.length}
        </span>
      </div>

      {/* Incident rows */}
      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: 'thin' }}>
        {incidents.map((inc) => (
          <IncidentRow
            key={inc.id}
            incident={inc}
            selected={inc.id === selectedId}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  )
}

function BackButton({ onClick }: { onClick: () => void }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-1.5 text-[10px] tracking-[0.18em] uppercase px-2 py-1"
      style={{
        color: '#00d4ff',
        border: `1px solid ${hovered ? 'rgba(0,212,255,0.7)' : 'rgba(0,212,255,0.3)'}`,
        background: hovered ? 'rgba(0,30,50,0.9)' : 'rgba(2,14,26,0.85)',
        fontFamily: 'monospace',
        transition: 'border-color 0.2s, background 0.2s',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
        <path d="M7 4H1M1 4L4 1M1 4L4 7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Back
    </button>
  )
}

function IncidentRow({ incident, selected, onSelect }: { incident: Incident; selected: boolean; onSelect: (inc: Incident) => void }) {
  const [hovered, setHovered] = useState(false)
  const color = INCIDENT_COLORS[incident.type]

  return (
    <div
      onClick={() => onSelect(incident)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        paddingTop: 10,
        paddingBottom: 10,
        paddingLeft: selected ? 10 : 12,
        paddingRight: 10,
        borderLeft: selected ? `2px solid ${color}` : '2px solid transparent',
        borderBottom: '1px solid rgba(0,212,255,0.05)',
        background: selected
          ? 'rgba(0,212,255,0.07)'
          : hovered
          ? 'rgba(0,212,255,0.04)'
          : 'transparent',
        cursor: 'pointer',
        transition: 'background 0.15s ease',
      }}
    >
      {/* Color pin */}
      <span
        style={{
          display: 'block',
          width: 6,
          height: 6,
          borderRadius: '50%',
          flexShrink: 0,
          backgroundColor: color,
        }}
      />

      {/* Labels */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <p
          style={{
            fontFamily: 'monospace',
            fontSize: 8,
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: color,
            opacity: 0.75,
            marginBottom: 2,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {INCIDENT_LABELS[incident.type]}
        </p>
        <p
          style={{
            fontFamily: 'monospace',
            fontSize: 11,
            color: '#c8e0f0',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {incident.title}
        </p>
      </div>

      {/* Time */}
      <span
        style={{
          fontFamily: 'monospace',
          fontSize: 8,
          color: '#00d4ff',
          opacity: 0.45,
          flexShrink: 0,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {formatTime(incident.reportedAt)}
      </span>
    </div>
  )
}
