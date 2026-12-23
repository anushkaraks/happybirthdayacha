import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  ['The Case', 'case'], ['Subject Profile', 'profile'], ['Investigation', 'investigation'],
  ['Evidence Archive', 'archive'], ['Final Revelation', 'revelation']
]
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const jump = id => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setOpen(false) }
  return <header className="nav-wrap">
    <a className="brand" href="#case" onClick={e => {e.preventDefault(); jump('case')}}>
      <span className="brand-mark">R.K.</span><span>THE DAILY EXTRAORDINARY<small>PRIVATE ARCHIVES</small></span>
    </a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'nav-links open' : 'nav-links'}>
      {links.map(([label,id]) => <button key={id} onClick={() => jump(id)}>{label}</button>)}
    </nav>
  </header>
}