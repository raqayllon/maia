const before = [
  'Informe mensual con datos del mes pasado',
  'Cada canal analizado por separado',
  'Solo horario de oficina',
  'Intuición para detectar oportunidades',
  'Sin IA real integrada',
]

const after = [
  'Dashboard en vivo + alertas cuando algo cambia',
  'Visión cruzada de todos los canales en un solo insight',
  'Agentes IA trabajando en tus datos 24/7',
  'Análisis predictivos imposibles de hacer a mano',
  'Tu equipo aprende nuestro sistema de IA cada trimestre',
]

export default function BeforeAfterSection() {
  return (
    <section>
      <div className="w">
        <div className="sc rv">
          <div className="stag">El cambio</div>
          <h2 className="sh">Mismo presupuesto. Otro universo de resultados.</h2>
        </div>

        <div className="ba rv d1">
          <div className="ba-col">
            <div className="ba-h">Tu agencia actual</div>
            {before.map((item, i) => (
              <div key={i} className="ba-i">{item}</div>
            ))}
          </div>
          <div className="ba-col">
            <div className="ba-h now">Con el sistema MAIA</div>
            {after.map((item, i) => (
              <div key={i} className="ba-i">{item}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
