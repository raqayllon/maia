const agents = [
  { key: 'q1', name: 'Ana',  color: 'k1', labelFirst: true },
  { key: 'q2', name: 'Max',  color: 'k2', labelFirst: false },
  { key: 'q3', name: 'Leo',  color: 'k3', labelFirst: false },
  { key: 'q4', name: 'Cara', color: 'k4', labelFirst: false },
  { key: 'q5', name: 'Cody', color: 'k5', labelFirst: false },
  { key: 'q6', name: 'Axel', color: 'k6', labelFirst: true },
  { key: 'q7', name: 'Liv',  color: 'k7', labelFirst: true },
  { key: 'q8', name: 'Nova', color: 'k8', labelFirst: true },
]

export default function Orb() {
  return (
    <div className="orb-w rv d1">
      <div className="orb">
        <div className="orb-r r1" />
        <div className="orb-r r2" />
        <div className="orb-r r3" />

        <div className="orb-c">
          <div className="orb-b">
            MA<span className="ai">I</span>A
          </div>
          <div className="orb-s">AI Agents</div>
        </div>

        {agents.map(({ key, name, color, labelFirst }) => (
          <div key={key} className={`ag-d ${key} ${color}`}>
            {labelFirst ? (
              <>
                <span className="ag-l">{name}</span>
                <span className="ag-p" />
              </>
            ) : (
              <>
                <span className="ag-p" />
                <span className="ag-l">{name}</span>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
