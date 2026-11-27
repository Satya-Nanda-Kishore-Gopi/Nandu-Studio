import { useState } from 'react'
import {
  AudioLines, Clapperboard, Image, Sparkles, FolderOpen, Settings,
  Search, Plus, Bell, ChevronRight, Clock3, Film, Music2,
  WandSparkles, Command, Layers3
} from 'lucide-react'

type Studio = 'Home' | 'Video Studio' | 'Photo Studio' | 'Audio Studio' | 'AI Creative Lab' | 'Media Workspace'

const studios: { name: Studio; description: string; icon: typeof Clapperboard; tone: string }[] = [
  { name: 'Video Studio', description: 'Edit videos, add effects and craft stories', icon: Clapperboard, tone: 'violet' },
  { name: 'Photo Studio', description: 'Transform images with creative tools', icon: Image, tone: 'blue' },
  { name: 'Audio Studio', description: 'Shape sound, mix tracks and clean audio', icon: AudioLines, tone: 'orange' },
  { name: 'AI Creative Lab', description: 'Explore intelligent creative workflows', icon: Sparkles, tone: 'pink' }
]

function App() {
  const [active, setActive] = useState<Studio>('Home')
  const [projectName, setProjectName] = useState('')

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">N</div>
          <div><strong>NANDU</strong><span>STUDIO</span></div>
        </div>
        <div className="workspace-label">WORKSPACE</div>
        <nav>
          <button className={active === 'Home' ? 'nav-item active' : 'nav-item'} onClick={() => setActive('Home')}><Layers3 size={17}/> Overview</button>
          {studios.map(({ name, icon: Icon }) => (
            <button key={name} className={active === name ? 'nav-item active' : 'nav-item'} onClick={() => setActive(name)}><Icon size={17}/> {name}</button>
          ))}
          <button className={active === 'Media Workspace' ? 'nav-item active' : 'nav-item'} onClick={() => setActive('Media Workspace')}><FolderOpen size={17}/> Media Workspace</button>
        </nav>
        <div className="sidebar-bottom">
          <div className="local-card"><div className="local-dot"/> <div><strong>Local workspace</strong><span>Your files stay on your device</span></div></div>
          <button className="nav-item"><Settings size={17}/> Settings</button>
          <div className="profile"><div className="avatar">K</div><div><strong>Creator workspace</strong><span>Personal edition</span></div></div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb">Nandu Studio <ChevronRight size={14}/> <span>{active}</span></div>
          <div className="top-actions"><div className="search"><Search size={15}/><span>Search tools and projects</span><kbd><Command size={11}/> K</kbd></div><button className="icon-button" aria-label="Notifications"><Bell size={17}/></button><div className="avatar small">K</div></div>
        </header>

        <div className="page-content">
          <section className="welcome">
            <div><div className="eyebrow"><span className="eyebrow-line"/> YOUR CREATIVE SPACE</div><h1>{active === 'Home' ? <>Make something<br/><em>remarkable.</em></> : active}</h1><p>{active === 'Home' ? 'Everything you need to bring your ideas to life, in one place.' : 'Your creative workspace is ready. Tools are being built in focused, testable stages.'}</p></div>
            <div className="welcome-orb"><div className="orb-core"><Sparkles size={30}/></div><div className="orb-ring ring-one"/><div className="orb-ring ring-two"/></div>
          </section>

          {active === 'Home' && <>
            <section className="section-heading"><div><h2>Creative studios</h2><p>Choose where your next idea takes shape.</p></div><span className="section-count">04 STUDIOS</span></section>
            <div className="studio-grid">
              {studios.map(({ name, description, icon: Icon, tone }, index) => (
                <button className="studio-card" key={name} onClick={() => setActive(name)}>
                  <div className={'studio-icon ' + tone}><Icon size={22}/></div><div className="card-arrow"><ChevronRight size={17}/></div>
                  <h3>{name}</h3><p>{description}</p><div className="card-footer"><span>EXPLORE STUDIO</span><span>0{index + 1}</span></div>
                </button>
              ))}
            </div>
            <section className="section-heading recent-heading"><div><h2>Start creating</h2><p>Begin with a new project or open your workspace.</p></div></section>
            <div className="start-grid">
              <div className="start-card primary-start"><div className="start-icon"><Plus size={19}/></div><div><h3>New project</h3><p>Start with a blank creative canvas.</p></div><button className="text-action" onClick={() => setProjectName('Untitled Project')}>Create project <ChevronRight size={15}/></button></div>
              <div className="start-card"><div className="start-icon muted"><FolderOpen size={19}/></div><div><h3>Open project</h3><p>Continue where your creativity left off.</p></div><button className="text-action" onClick={() => setActive('Media Workspace')}>Browse workspace <ChevronRight size={15}/></button></div>
            </div>
            {projectName && <div className="notice"><Clock3 size={16}/> Project creation workflow is the next feature milestone. <button onClick={() => setProjectName('')}>Dismiss</button></div>}
          </>}

          {active !== 'Home' && <section className="coming-panel"><div className="coming-icon"><WandSparkles size={25}/></div><div className="eyebrow">IN DEVELOPMENT</div><h2>{active} is on the roadmap.</h2><p>We're building real editing functionality—not decorative buttons. This studio will receive its own tools, preview, processing pipeline and export workflow.</p><button className="primary-button" onClick={() => setActive('Home')}>Back to overview <ChevronRight size={16}/></button></section>}
          <footer className="footer"><span>NANDU STUDIO <b>·</b> VERSION 0.1.0</span><span>MADE FOR YOUR NEXT BIG IDEA</span></footer>
        </div>
      </main>
    </div>
  )
}

export default App
