'use client'

import { useState, useRef, useEffect } from 'react'

interface Message {
  role: 'bot' | 'user'
  text: string
}

const INITIAL_MESSAGES: Message[] = [
  {
    role: 'bot',
    text: '¡Hola! Soy la IA de MAIA. ¿En qué puedo ayudarte hoy?',
  },
  {
    role: 'bot',
    text: '¿Quieres que analice tu negocio, o prefieres que te cuente cómo funciona el sistema MAIA?',
  },
]

const BOT_RESPONSES: Record<string, string> = {
  default:
    'Genial pregunta. Nuestro equipo de expertos + agentes IA puede ayudarte con eso. ¿Te gustaría que uno de nuestros especialistas te contacte?',
  precio:
    'Tenemos planes desde 2.500€ (análisis único) hasta MAIA Growth (base + % sobre lo que creces). ¿Te cuento más?',
  análisis:
    'El análisis MAIA conecta todas tus herramientas, cruza tus datos y te entrega oportunidades ordenadas por impacto. Precio: 2.500€, descontable si contratas Growth.',
  agente:
    'Tenemos 8 agentes especializados: Ana (Data), Max (Paid), Leo (SEO), Cara (CRM), Cody (Content), Axel (CRO), Liv (Social) y Nova (AI Strategy). Cada uno entrenado por un experto senior.',
  contacto:
    'Puedes escribirnos a hola@aibymaia.com, reservar 15 minutos con un experto o dejarnos tu web en el formulario para un primer análisis gratis.',
}

function getBotResponse(input: string): string {
  const lower = input.toLowerCase()
  if (lower.includes('precio') || lower.includes('cuesta') || lower.includes('€'))
    return BOT_RESPONSES.precio
  if (lower.includes('análisis') || lower.includes('analisi'))
    return BOT_RESPONSES.análisis
  if (lower.includes('agente') || lower.includes('ia') || lower.includes('inteligencia'))
    return BOT_RESPONSES.agente
  if (lower.includes('contacto') || lower.includes('hablar') || lower.includes('email'))
    return BOT_RESPONSES.contacto
  return BOT_RESPONSES.default
}

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const bodyRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight
    }
  }, [messages, typing])

  useEffect(() => {
    if (open && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [open])

  const sendMessage = async () => {
    const text = input.trim()
    if (!text) return

    setMessages((prev) => [...prev, { role: 'user', text }])
    setInput('')
    setTyping(true)

    // Simulate bot thinking
    await new Promise((r) => setTimeout(r, 900 + Math.random() * 600))
    setTyping(false)
    setMessages((prev) => [...prev, { role: 'bot', text: getBotResponse(text) }])
  }

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') sendMessage()
  }

  return (
    <div className="chat-trigger">
      {open && (
        <div className="chat-panel">
          <div className="chat-head">
            <div className="chat-head-info">
              <div className="chat-head-dot" />
              <div>
                <h3>AI by MAIA</h3>
                <p>Disponible ahora</p>
              </div>
            </div>
            <button
              className="chat-close"
              onClick={() => setOpen(false)}
              aria-label="Cerrar chat"
            >
              ×
            </button>
          </div>

          <div className="chat-body" ref={bodyRef}>
            {messages.map((msg, i) => (
              <div key={i} className={`chat-msg ${msg.role}`}>
                <div className="chat-bubble">{msg.text}</div>
              </div>
            ))}
            {typing && (
              <div className="chat-msg bot">
                <div className="chat-bubble">
                  <div className="chat-typing">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="chat-input-row">
            <input
              ref={inputRef}
              type="text"
              placeholder="Escribe tu pregunta..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKey}
            />
            <button onClick={sendMessage}>→</button>
          </div>
        </div>
      )}

      <button
        className="chat-btn"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Cerrar AI by MAIA' : 'Abrir AI by MAIA'}
      >
        {open ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
          </svg>
        )}
      </button>
    </div>
  )
}
