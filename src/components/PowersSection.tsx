const powers = [
  {
    title: 'Vemos los gaps que nadie ve',
    desc: 'Nuestros agentes cruzan todos tus datos simultáneamente. Encuentran correlaciones y oportunidades invisibles para cualquier análisis manual.',
  },
  {
    title: 'Minutos en vez de meses',
    desc: 'Análisis predictivos, auditorías completas, variantes de copy, tests A/B. La velocidad de la IA con la precisión de expertos humanos.',
  },
  {
    title: 'Todo validado por expertos',
    desc: 'La IA propone. El humano decide. Cada insight, cada acción, revisada por el profesional senior que entrenó a ese agente.',
  },
  {
    title: 'Te enseñamos nuestro sistema',
    desc: 'Cada trimestre formamos a tu equipo en nuestro sistema de IA aplicada. No creamos dependencia. Creamos equipos preparados para el futuro. Juntos.',
  },
]

export default function PowersSection() {
  return (
    <section id="powers">
      <div className="w">
        <div className="sc rv">
          <div className="stag">Lo que hacemos por ti</div>
          <h2 className="sh">
            Cosas que antes de la <span className="ai">IA</span> eran
            impensables
          </h2>
        </div>

        <div className="pw-g">
          {powers.map((p, i) => (
            <div key={p.title} className={`pw rv${i > 0 ? ` d${i}` : ''}`}>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
