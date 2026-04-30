import React from 'react'
import { motion } from 'framer-motion'
import { Activity, Clock, Crosshair, ChevronRight } from 'lucide-react'

export default function HUD({ score, activeTool, step, onNextStep }) {
  return (
    <div className="hud-overlay" style={{
      position: 'absolute',
      inset: 0,
      pointerEvents: 'none',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      padding: '40px',
      color: 'white',
      background: 'radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.4) 100%)'
    }}>
      {/* Top HUD */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <h1 style={{ margin: 0, fontSize: '24px', letterSpacing: '2px', fontWeight: '800', color: '#00d2ff' }}>
            KROUNBOSS <span style={{ fontWeight: '300', color: 'white' }}>SIM v2.0</span>
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.05)', padding: '8px 16px', borderRadius: '8px', backdropFilter: 'blur(10px)' }}>
            <Activity size={16} color="#00f260" />
            <span style={{ fontSize: '14px', fontWeight: '600' }}>Patient Stabilized</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', background: 'rgba(0,0,0,0.4)', padding: '12px 24px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '10px', color: '#aaa', textTransform: 'uppercase' }}>Session Time</div>
            <div style={{ fontSize: '20px', fontWeight: 'bold', fontFamily: 'monospace' }}>04:12</div>
          </div>
          <Clock size={24} color="#00d2ff" />
        </div>
      </div>

      {/* Bottom HUD */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', pointerEvents: 'auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '20px', borderRadius: '16px', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.1)', width: '300px' }}>
            <div style={{ fontSize: '12px', color: '#aaa', marginBottom: '4px' }}>Active Step</div>
            <div style={{ fontSize: '18px', fontWeight: '700', marginBottom: '16px' }}>{step}</div>
            
            <div style={{ display: 'flex', gap: '4px', marginBottom: '20px' }}>
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} style={{ height: '4px', flex: 1, borderRadius: '2px', background: i === 1 ? '#00d2ff' : 'rgba(255,255,255,0.1)' }} />
              ))}
            </div>

            <button 
              onClick={onNextStep}
              style={{
                width: '100%',
                padding: '12px',
                background: '#00d2ff',
                border: 'none',
                borderRadius: '8px',
                color: 'black',
                fontWeight: 'bold',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                cursor: 'pointer'
              }}
            >
              COMPLETE STEP <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '24px' }}>
          <div style={{ background: 'rgba(0,0,0,0.6)', padding: '20px', borderRadius: '16px', textAlign: 'right', minWidth: '150px' }}>
            <div style={{ fontSize: '12px', color: '#aaa' }}>Current Score</div>
            <div style={{ fontSize: '36px', fontWeight: '900', color: '#00f260' }}>{score}</div>
          </div>
          <div style={{ background: 'rgba(0,d2,ff,0.1)', padding: '20px', borderRadius: '16px', border: '1px solid #00d2ff', textAlign: 'right', minWidth: '150px' }}>
            <div style={{ fontSize: '12px', color: '#00d2ff' }}>Active Tool</div>
            <div style={{ fontSize: '24px', fontWeight: '700' }}>{activeTool.toUpperCase()}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
