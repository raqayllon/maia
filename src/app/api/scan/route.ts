import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { url } = body

    if (!url || typeof url !== 'string') {
      return NextResponse.json(
        { error: 'URL requerida' },
        { status: 400 }
      )
    }

    // Basic URL validation
    let parsedUrl: URL
    try {
      parsedUrl = new URL(url.startsWith('http') ? url : `https://${url}`)
    } catch {
      return NextResponse.json(
        { error: 'URL no válida. Introduce una dirección web correcta.' },
        { status: 400 }
      )
    }

    const contactEmail = process.env.CONTACT_EMAIL || 'hola@aibymaia.com'
    const resendKey = process.env.RESEND_API_KEY

    if (resendKey) {
      // Send email via Resend
      const { Resend } = await import('resend')
      const resend = new Resend(resendKey)

      await resend.emails.send({
        from: 'MAIA Website <onboarding@resend.dev>',
        to: contactEmail,
        subject: `Nuevo análisis solicitado: ${parsedUrl.hostname}`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 2rem;">
            <h2 style="color: #0e1117; margin-bottom: 0.5rem;">Nuevo análisis solicitado</h2>
            <p style="color: #5c6370; margin-bottom: 1.5rem;">Alguien ha solicitado que MAIA analice su negocio.</p>
            <div style="background: #f8f9fb; border-radius: 10px; padding: 1.2rem; margin-bottom: 1.5rem;">
              <p style="margin: 0; font-size: 0.9rem; color: #5c6370;">URL solicitada:</p>
              <p style="margin: 0.3rem 0 0; font-size: 1.1rem; font-weight: 700; color: #0e1117;">
                <a href="${parsedUrl.href}" style="color: #1a3a6b;">${parsedUrl.href}</a>
              </p>
            </div>
            <p style="color: #5c6370; font-size: 0.85rem;">
              Recibido el ${new Date().toLocaleString('es-ES', { timeZone: 'Europe/Madrid' })}
            </p>
          </div>
        `,
      })
    } else {
      // No API key — log to console (development fallback)
      console.log('[MAIA] Nuevo análisis solicitado:', parsedUrl.href)
    }

    return NextResponse.json({
      ok: true,
      message: '¡Recibido! El equipo MAIA analizará tu negocio y te contactará pronto.',
    })
  } catch (err) {
    console.error('[MAIA] Error en /api/scan:', err)
    return NextResponse.json(
      { error: 'Error interno. Inténtalo de nuevo.' },
      { status: 500 }
    )
  }
}
