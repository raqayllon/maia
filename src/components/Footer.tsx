import Link from 'next/link'

export default function Footer() {
  return (
    <footer>
      <div className="w">
        <div className="ft">
          <div className="ft-l">
            MA<span className="ai">I</span>A
          </div>
          <div className="ft-a">
            <Link href="#system">Sistema</Link>
            <Link href="#agents">Agentes</Link>
            <Link href="#powers">Qué hacemos</Link>
            <Link href="#pricing">Precios</Link>
            <a href="mailto:hola@aibymaia.com">Email</a>
          </div>
          <div className="ft-c">
            © 2026 MAIA — Marketing AI Agency — aibymaia.com
          </div>
        </div>
      </div>
    </footer>
  )
}
