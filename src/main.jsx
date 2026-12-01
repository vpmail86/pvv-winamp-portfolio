import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Play, Pause, Square, SkipBack, SkipForward, Minus, X, Maximize2,
  Volume2, VolumeX, Disc3, FolderOpen, Mail, Github, Linkedin,
  ExternalLink, ChevronDown, Power, SlidersHorizontal, UserRound,
  Code2, Monitor, Radio, Music2
} from 'lucide-react';
import './style.css';

const projects = [
  {
    number: '01',
    title: 'EVROPRIBOR',
    type: 'CORPORATE WEBSITE / UI',
    year: '2026',
    description: 'Развитие корпоративного сайта: структура каталога, интерфейсы, адаптивная вёрстка и работа с контентом.',
    tags: ['WORDPRESS', 'PHP', 'CSS', 'JS'],
    color: 'project-blue',
    url: '#'
  },
  {
    number: '02',
    title: 'INDUSTRIAL UI',
    type: 'WEB DESIGN / FRONTEND',
    year: '2025',
    description: 'Интерфейсы для промышленного оборудования. Акцент на понятной подаче технической информации и визуальной иерархии.',
    tags: ['FIGMA', 'HTML', 'CSS', 'JS'],
    color: 'project-amber',
    url: '#'
  },
  {
    number: '03',
    title: 'GAME INTERFACE',
    type: 'UI / UX / PROTOTYPING',
    year: '2025',
    description: 'Прототипы личных кабинетов и игровые интерфейсы для браузерных проектов.',
    tags: ['FIGMA', 'UX', 'GSAP', 'JS'],
    color: 'project-green',
    url: '#'
  }
];

const tracks = [
  { id: 'about', title: 'ABOUT ME', duration: '01:12', artist: 'BIO / EXPERIENCE' },
  { id: 'skills', title: 'SKILLS & TOOLS', duration: '02:08', artist: 'TECHNOLOGIES' },
  { id: 'projects', title: 'SELECTED WORKS', duration: '03:45', artist: 'PORTFOLIO' },
  { id: 'contact', title: 'CONTACT', duration: '00:48', artist: 'GET IN TOUCH' }
];

function WindowBar({ title, icon: Icon, onMinimize, onClose, extra }) {
  return (
    <div className="window-bar">
      <div className="window-title">
        {Icon && <Icon size={13} strokeWidth={2.2} />}
        <span>{title}</span>
      </div>
      <div className="window-actions">
        {extra}
        <button aria-label="Свернуть" onClick={onMinimize}><Minus size={13} /></button>
        <button aria-label="Закрыть" onClick={onClose}><X size={13} /></button>
      </div>
    </div>
  );
}

function Equalizer({ active }) {
  const heights = [22, 38, 57, 34, 72, 48, 86, 55, 30, 66, 42, 78, 50, 28, 62, 44, 82, 36, 58, 25, 70, 46, 32, 60];
  return (
    <div className={`eq-bars ${active ? 'is-active' : ''}`} aria-label="Эквалайзер">
      {heights.map((height, i) => <span key={i} style={{ '--h': `${height}%`, '--delay': `${i * 37}ms` }} />)}
    </div>
  );
}

function MainPlayer({ currentTrack, playing, setPlaying, onNext, onPrev, volume, setVolume, activeSection, onSelect }) {
  const [muted, setMuted] = useState(false);
  return (
    <section className="window player-window">
      <WindowBar title="WINAMP 2.95 — PVV PORTFOLIO" icon={Disc3} />
      <div className="player-body">
        <div className="player-topline">
          <span className="tiny-label">NOW PLAYING</span>
          <span className="stereo"><i /> STEREO</span>
          <span className="tiny-label">44 KHZ</span>
        </div>
        <div className="display">
          <div className="display-main">
            <div className="display-name">PVV<span className="cursor">_</span></div>
            <div className="display-sub">WEB DESIGNER <b>·</b> FRONTEND DEVELOPER</div>
            <div className="display-track"><span>▶</span> {tracks.find(t => t.id === currentTrack)?.title || 'PORTFOLIO'}</div>
          </div>
          <div className="time-display">{playing ? 'PLAY' : 'STOP'}<strong>00:00</strong></div>
        </div>
        <div className="visualizer-wrap">
          <div className="visualizer-head"><span>VISUALIZATION</span><span>PVV / DIGITAL MODE</span></div>
          <Equalizer active={playing} />
        </div>
        <div className="transport">
          <div className="transport-buttons">
            <button onClick={onPrev} aria-label="Предыдущий раздел"><SkipBack /></button>
            <button className="play-button" onClick={() => setPlaying(!playing)} aria-label={playing ? 'Пауза' : 'Воспроизвести'}>
              {playing ? <Pause /> : <Play />}
            </button>
            <button onClick={() => setPlaying(false)} aria-label="Стоп"><Square /></button>
            <button onClick={onNext} aria-label="Следующий раздел"><SkipForward /></button>
          </div>
          <div className="volume-control">
            <button onClick={() => setMuted(!muted)} aria-label="Выключить звук">{muted ? <VolumeX /> : <Volume2 />}</button>
            <input aria-label="Громкость" type="range" min="0" max="100" value={muted ? 0 : volume} onChange={e => { setVolume(Number(e.target.value)); setMuted(false); }} />
          </div>
        </div>
        <div className="player-footer">
          <span><i className="led" /> READY TO EXPLORE</span>
          <span>WWW.PVV.PORTFOLIO</span>
        </div>
      </div>
      <div className="player-tabs">
        {tracks.map(track => (
          <button key={track.id} className={activeSection === track.id ? 'active' : ''} onClick={() => onSelect(track.id)}>
            {track.title}
          </button>
        ))}
      </div>
    </section>
  );
}

function Playlist({ currentTrack, onSelect, collapsed, setCollapsed }) {
  return (
    <section className={`window playlist-window ${collapsed ? 'collapsed' : ''}`}>
      <WindowBar title="PLAYLIST EDITOR" icon={Music2} onMinimize={() => setCollapsed(!collapsed)} onClose={() => setCollapsed(true)} />
      {!collapsed && <div className="playlist-body">
        <div className="playlist-heading"><span>#</span><span>TITLE</span><span>ARTIST / TYPE</span><span>TIME</span></div>
        {tracks.map((track, i) => (
          <button key={track.id} className={`playlist-row ${currentTrack === track.id ? 'selected' : ''}`} onClick={() => onSelect(track.id)}>
            <span className="track-number">{String(i + 1).padStart(2, '0')}</span>
            <span className="track-title">{track.title}</span>
            <span className="track-artist">{track.artist}</span>
            <span className="track-time">{track.duration}</span>
          </button>
        ))}
        <div className="playlist-bottom"><span>4 ITEMS</span><span>PLAYLIST LENGTH 07:53</span></div>
      </div>}
    </section>
  );
}

function ContentWindow({ section, minimized, setMinimized }) {
  const [selectedProject, setSelectedProject] = useState(0);
  const titles = { about: 'ABOUT / BIO', skills: 'EQUALIZER / SKILLS', projects: 'MEDIA LIBRARY / WORKS', contact: 'CONTACT / CONNECT' };
  const icons = { about: UserRound, skills: SlidersHorizontal, projects: FolderOpen, contact: Mail };
  if (minimized) return (
    <button className="restore-window" onClick={() => setMinimized(false)}>
      <Maximize2 size={13} /> RESTORE {titles[section]}
    </button>
  );
  return (
    <section className="window content-window">
      <WindowBar title={titles[section]} icon={icons[section]} onMinimize={() => setMinimized(true)} onClose={() => setMinimized(true)} />
      <div className="content-inner">
        {section === 'about' && <div className="about-content">
          <div className="section-kicker">TRACK 01 / PERSONAL INFORMATION</div>
          <h1>HELLO, I'M <span>VADIM.</span></h1>
          <p className="lead">Веб-дизайнер и frontend-разработчик. Создаю сайты, интерфейсы и цифровые продукты — от идеи и прототипа до готовой реализации.</p>
          <div className="about-grid">
            <div><small>LOCATION</small><strong>VITEBSK / REMOTE</strong></div>
            <div><small>EXPERIENCE</small><strong>COMMERCIAL DEVELOPMENT</strong></div>
            <div><small>FOCUS</small><strong>WEB / UI / FRONTEND</strong></div>
            <div><small>STATUS</small><strong className="status-text"><i className="led" /> OPEN TO PROJECTS</strong></div>
          </div>
          <div className="note-line"><span>INFO:</span> Люблю сочетать аккуратный визуальный дизайн с продуманной технической реализацией.</div>
        </div>}
        {section === 'skills' && <div className="skills-content">
          <div className="section-kicker">TRACK 02 / FREQUENCY RESPONSE</div>
          <h2>TOOLS & <span>TECHNOLOGIES</span></h2>
          <div className="skill-list">
            {[['HTML / CSS', 94], ['JAVASCRIPT', 82], ['WORDPRESS / OPENCART', 88], ['FIGMA / UI DESIGN', 84], ['PHP', 68], ['VUE / REACT', 65], ['GSAP / ANIMATION', 72], ['SEO / OPTIMIZATION', 78]].map(([name, value]) => (
              <div className="skill-item" key={name}><div><span>{name}</span><b>{value}%</b></div><div className="skill-track"><i style={{ width: `${value}%` }} /></div></div>
            ))}
          </div>
          <p className="small-note">Шкалы условные и показывают знакомство с инструментами, а не результаты тестирования.</p>
        </div>}
        {section === 'projects' && <div className="projects-content">
          <div className="section-kicker">TRACK 03 / SELECTED RELEASES</div>
          <h2>SELECTED <span>WORKS</span></h2>
          <div className="project-layout">
            <div className="project-list">
              {projects.map((p, i) => <button key={p.number} onClick={() => setSelectedProject(i)} className={selectedProject === i ? 'chosen' : ''}>
                <span>{p.number}</span>{p.title}<ExternalLink size={13} />
              </button>)}
            </div>
            <div className={`project-preview ${projects[selectedProject].color}`}>
              <div className="preview-top"><span>PROJECT / {projects[selectedProject].number}</span><span>{projects[selectedProject].year}</span></div>
              <div className="preview-art"><div className="art-window"><div /><div /><div /><div /></div><div className="art-caption">DIGITAL<br />EXPERIENCE</div></div>
              <div className="preview-bottom"><b>{projects[selectedProject].title}</b><span>{projects[selectedProject].type}</span></div>
            </div>
          </div>
          <div className="project-description"><p>{projects[selectedProject].description}</p><div className="tags">{projects[selectedProject].tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
          <p className="small-note">Здесь пока демонстрационные описания. Позже заменим их реальными кейсами, скриншотами и ссылками.</p>
        </div>}
        {section === 'contact' && <div className="contact-content">
          <div className="section-kicker">TRACK 04 / ESTABLISH CONNECTION</div>
          <h2>LET'S MAKE<br /><span>SOMETHING GOOD.</span></h2>
          <p className="lead">Есть идея или проект? Напиши мне — обсудим задачу и подумаем, как лучше её реализовать.</p>
          <a className="email-link" href="mailto:hello@example.com"><Mail size={17} /> hello@example.com <ExternalLink size={13} /></a>
          <div className="social-links">
            <a href="#" aria-label="GitHub"><Github /> GITHUB</a>
            <a href="#" aria-label="LinkedIn"><Linkedin /> LINKEDIN</a>
          </div>
          <p className="small-note">Заменим адрес почты и социальные ссылки на твои актуальные контакты.</p>
        </div>}
      </div>
      <div className="content-status"><span><i className="led" /> MODULE LOADED</span><span>PVV PORTFOLIO SYSTEM / 2026</span></div>
    </section>
  );
}

function App() {
  const [section, setSection] = useState('about');
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(72);
  const [playlistCollapsed, setPlaylistCollapsed] = useState(false);
  const [contentMinimized, setContentMinimized] = useState(false);
  const currentIndex = tracks.findIndex(t => t.id === section);
  const selectTrack = id => { setSection(id); setContentMinimized(false); };
  const next = () => selectTrack(tracks[(currentIndex + 1) % tracks.length].id);
  const prev = () => selectTrack(tracks[(currentIndex - 1 + tracks.length) % tracks.length].id);

  return (
    <main className="desktop">
      <div className="desktop-grid" />
      <header className="system-header">
        <div className="brand"><span className="brand-mark">P</span><span>PVV<span className="brand-slash">/</span>PORTFOLIO</span></div>
        <div className="system-meta"><span><i className="led" /> SYSTEM ONLINE</span><span>DESIGNED TO BE EXPLORED</span><span>2026</span></div>
      </header>

      <div className="workspace">
        <div className="intro-line"><span>PERSONAL DIGITAL ARCHIVE</span><span>V. 1.0.26 <b>●</b> INTERACTIVE PORTFOLIO</span></div>
        <div className="main-grid">
          <div className="left-column">
            <MainPlayer currentTrack={section} playing={playing} setPlaying={setPlaying} onNext={next} onPrev={prev} volume={volume} setVolume={setVolume} activeSection={section} onSelect={selectTrack} />
            <ContentWindow section={section} minimized={contentMinimized} setMinimized={setContentMinimized} />
          </div>
          <aside className="right-column">
            <div className="side-info window">
              <WindowBar title="SYSTEM INFO" icon={Monitor} />
              <div className="side-info-body">
                <div className="avatar"><span>PVV</span><i>®</i></div>
                <div className="side-name">VADIM<br />PILIPENKO</div>
                <div className="side-role">WEB DESIGNER<br />FRONTEND DEVELOPER</div>
                <div className="side-divider" />
                <div className="side-stat"><span>MODE</span><b>CREATIVE</b></div>
                <div className="side-stat"><span>STATUS</span><b className="status-text">AVAILABLE</b></div>
                <div className="side-stat"><span>BASED IN</span><b>EUROPE</b></div>
              </div>
            </div>
            <Playlist currentTrack={section} onSelect={selectTrack} collapsed={playlistCollapsed} setCollapsed={setPlaylistCollapsed} />
            <div className="system-card">
              <div className="system-card-title"><Radio size={13} /> QUICK NOTE</div>
              <p>DESIGN IS NOT JUST HOW IT LOOKS. IT'S HOW IT WORKS.</p>
              <span>— PVV / 2026</span>
            </div>
          </aside>
        </div>
        <footer className="desktop-footer"><span>© 2026 PVV DIGITAL PORTFOLIO</span><span>HANDCRAFTED INTERFACE <b>◆</b> NO DEFAULT SKINS</span><a href="mailto:hello@example.com">GET IN TOUCH <ExternalLink size={11} /></a></footer>
      </div>
      <div className="desktop-corner">PVV_OS <span>BUILD 026.12</span></div>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);