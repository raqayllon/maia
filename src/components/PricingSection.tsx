import Link from 'next/link'

const plans = [
  {
    name: 'Análisis MAIA',
    price: '2.500€',
    priceSuffix: 'pago único',
    desc: 'Un análisis profundo de tu negocio. Solo un aperitivo de lo que el sistema MAIA puede hacer.',
    features: [
      'Conexión a tus herramientas y datos',
      'Diagnóstico cruzado de todos los canales',
      'Oportunidades ordenadas por impacto',
      'Plan de acción presentado en persona',
      'Descontable si contratas Growth',
    ],
    btnClass: 'pr-btn pr-o',
    btnText: 'Solicitar análisis',
    featured: false,
    badge: null,
  },
  {
    name: 'MAIA Growth',
    price: 'Base + %',
    priceSuffix: 'sobre lo que creces',
    desc: 'Tu equipo humano + agentes IA especializados. Capacidad ∞.',
    features: [
      'Equipo humano MAIA dedicado',
      'Agentes IA especializados en tu cuenta',
      'Dashboard unificado en tiempo real',
      'Plan de acción semanal',
      'Reunión estratégica mensual',
      'Porcentaje del incremento de revenue',
      'Formación trimestral en nuestro sistema',
    ],
    btnClass: 'pr-btn pr-f',
    btnText: 'Empezar con MAIA',
    featured: true,
    badge: 'El sistema MAIA',
  },
  {
    name: 'MAIA Partner',
    price: 'A medida',
    priceSuffix: '',
    desc: 'Para empresas con volumen. Integración total con tu equipo.',
    features: [
      'Agentes entrenados solo en tu marca',
      'Integración con equipo interno',
      'Revenue share o modelo híbrido',
      'Acceso directo a la fundadora',
    ],
    btnClass: 'pr-btn pr-o',
    btnText: 'Contactar',
    featured: false,
    badge: null,
  },
]

export default function PricingSection() {
  return (
    <section className="pr-s" id="pricing">
      <div className="w">
        <div className="sc rv">
          <div className="stag">Precios</div>
          <h2 className="sh">Honesto y basado en resultados</h2>
          <p className="sp">
            Sin permanencias. Sin letra pequeña. Nuestros incentivos están
            alineados con los tuyos.
          </p>
        </div>

        <div className="pr-g">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`pr rv${i > 0 ? ` d${i}` : ''}${plan.featured ? ' feat' : ''}`}
            >
              {plan.badge && <div className="pr-badge">{plan.badge}</div>}
              <div className="pr-name">{plan.name}</div>
              <div className="pr-price">
                {plan.price}{' '}
                {plan.priceSuffix && <span>{plan.priceSuffix}</span>}
              </div>
              <div className="pr-desc">{plan.desc}</div>
              <ul className="pr-list">
                {plan.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <Link href="#contact" className={plan.btnClass}>
                {plan.btnText}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
