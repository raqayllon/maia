'use client'

import { useRef, useState } from 'react'
import CalendlyButton from './CalendlyButton'

interface ScanFormProps {
  dark?: boolean
}

export default function ScanForm({ dark = false }: ScanFormProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [loading, setLoading] = useState(false)
  const [msg, setMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const doScan = async () => {
    const url = inputRef.current?.value?.trim()
    if (!url) {
      setMsg({ type: 'error', text: 'Introduce tu web o app para continuar.' })
      inputRef.current?.focus()
      return
    }

    setLoading(true)
    setMsg(null)

    try {
      const res = await fetch('/api/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url }),
      })
      const data = await res.json()

      if (res.ok) {
        setMsg({ type: 'success', text: data.message })
        if (inputRef.current) inputRef.current.value = ''
      } else {
        setMsg({ type: 'error', text: data.error || 'Algo salió mal. Inténtalo de nuevo.' })
      }
    } catch {
      setMsg({ type: 'error', text: 'Error de conexión. Inténtalo de nuevo.' })
    } finally {
      setLoading(false)
    }
  }

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') doScan()
  }

  return (
    <>
      <div className="scan">
        <div className="scan-t">
          Descubre qué ve <span className="ai" style={{ fontWeight: 800 }}>MAIA</span> en tu negocio{' '}
          {!dark && <span>— primer análisis gratis</span>}
        </div>
        <div className="scan-r">
          <input
            ref={inputRef}
            type="url"
            placeholder="tuweb.com o tu app"
            onKeyDown={handleKey}
            aria-label="URL de tu web o app"
          />
          <button onClick={doScan} disabled={loading}>
            {loading ? 'Enviando...' : 'Descubrir →'}
          </button>
        </div>
        {msg && (
          <div className={`scan-msg ${msg.type}`}>{msg.text}</div>
        )}
        <div className="scan-n">
          Solo un primer vistazo. Lo de verdad empieza cuando conectamos tu stack.
        </div>
      </div>

      <div className="or-w">
        <div className="or-d">
          <div className="or-li" />
          <div className="or-tx">O si prefieres</div>
          <div className="or-li" />
        </div>
        <div className="or-bs">
          <CalendlyButton className="or-b">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
            15 min con un humano
          </CalendlyButton>

          <button
            className="or-b"
            onClick={() => {
              const widget = document.querySelector('.chat-btn') as HTMLButtonElement
              widget?.click()
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </svg>
            Habla con AI by MAIA
          </button>
        </div>
      </div>
    </>
  )
}
