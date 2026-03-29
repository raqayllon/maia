import ScanForm from './ScanForm'

export default function CTASection() {
  return (
    <div className="cta rv" id="contact">
      <div className="stag">Juntos creamos el futuro</div>
      <h2 className="sh">
        Descubre todo el potencial de tu negocio con el sistema{' '}
        <span className="ai">MAIA</span>
      </h2>
      <p className="sp">
        Más humanos que nunca. Más{' '}
        <span className="ai">inteligencia</span> que nunca. Agentes
        especialistas trabajando 24/7 en tu negocio.{' '}
        <strong style={{ color: '#fff' }}>Capacidad ∞</strong>
      </p>

      <ScanForm dark />
    </div>
  )
}
