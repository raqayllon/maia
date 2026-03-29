const agents = [
  {
    rc: 'rc1',
    role: 'Data & Analytics',
    name: 'Ana',
    human: 'Entrenada por nuestra Head of Data',
    skills: ['Cruza todas tus fuentes de datos', 'Detecta anomalías al instante', 'Aprende de tu histórico'],
  },
  {
    rc: 'rc2',
    role: 'Acquisition',
    name: 'Max',
    human: 'Entrenado por nuestra Head of Paid',
    skills: ['Monitoriza todas tus campañas', 'Detecta ad fatigue', 'Propone tests y optimizaciones'],
  },
  {
    rc: 'rc3',
    role: 'SEO & AEO',
    name: 'Leo',
    human: 'Entrenado por nuestro Head of SEO',
    skills: ['Auditoría técnica continua', 'Keywords por intención', 'Vigilancia de competidores'],
  },
  {
    rc: 'rc4',
    role: 'CRM & Automations',
    name: 'Cara',
    human: 'Entrenada por nuestra Head of CRM',
    skills: ['Segmentación inteligente', 'Flujos automáticos', 'Lead scoring predictivo'],
  },
  {
    rc: 'rc5',
    role: 'Content & Copy',
    name: 'Cody',
    human: 'Entrenado por nuestra Head of Content',
    skills: ['Calibrado en tu voz de marca', 'Variantes para tests A/B', 'Adaptado por canal'],
  },
  {
    rc: 'rc6',
    role: 'CRO & Experimentation',
    name: 'Axel',
    human: 'Entrenado por nuestro Head of Growth',
    skills: ['Tests A/B continuos', 'Optimización de conversión', 'Análisis de funnel'],
  },
  {
    rc: 'rc7',
    role: 'Social & Community',
    name: 'Liv',
    human: 'Entrenada por nuestra Head of Social',
    skills: ['Escucha social en tiempo real', 'Tendencias y oportunidades', 'Gestión de comunidad'],
  },
  {
    rc: 'rc8',
    role: 'AI Strategy',
    name: 'Nova',
    human: 'Entrenada por nuestra Head of AI',
    skills: ['Formación en IA para tu equipo', 'Roadmap de automatización', 'Consultoría estratégica'],
  },
]

export default function AgentsSection() {
  return (
    <section style={{ background: 'var(--bg)' }} id="agents">
      <div className="w">
        <div className="sc rv">
          <div className="stag">Los agentes MAIA</div>
          <h2 className="sh">
            Especialistas de <span className="ai">IA</span> entrenados por
            expertos. Adaptados a tu negocio.
          </h2>
          <p className="sp">
            Cada agente ha sido creado por un profesional senior. Los conectamos
            a tus datos, los entrenamos en tu marca. Trabajan para ti sin parar.
          </p>
        </div>

        <div className="ag-grid">
          {agents.map((agent, i) => (
            <div
              key={agent.name}
              className={`ag ${agent.rc} rv${i % 4 !== 0 ? ` d${i % 4}` : ''}`}
            >
              <div className="ag-role">{agent.role}</div>
              <div className="ag-name">{agent.name}</div>
              <div className="ag-human">{agent.human}</div>
              <ul className="ag-ul">
                {agent.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
