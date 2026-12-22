import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowDownRight, ArrowRight, BookOpen, BriefcaseBusiness, Check, ChevronRight, Code2, Download, ExternalLink, FileText, Github, GraduationCap, Instagram, Linkedin, Mail, Menu, MessageCircle, Plus, Search, ShieldCheck, Sparkles, Terminal, Trash2, UploadCloud, X, Youtube, Zap } from 'lucide-react';
import { initialNotes, subjects } from './data/content';

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'change-this-password';
const readStored = () => { try { return JSON.parse(localStorage.getItem('rs-notes') || 'null') || initialNotes; } catch { return initialNotes; } };
const fade = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: .55 } } };

function App() {
  const [notes, setNotes] = useState(readStored);
  const [query, setQuery] = useState('');
  const [subject, setSubject] = useState('All');
  const [menuOpen, setMenuOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [form, setForm] = useState({ title: '', subject: 'Java', level: 'Beginner', description: '' });
  const [file, setFile] = useState(null);
  const [toast, setToast] = useState('');
  const filtered = useMemo(() => notes.filter(n => (subject === 'All' || n.subject === subject) && `${n.title} ${n.subject} ${n.description} ${n.level}`.toLowerCase().includes(query.toLowerCase())), [notes, query, subject]);
  const saveNotes = next => { setNotes(next); localStorage.setItem('rs-notes', JSON.stringify(next)); };
  const notify = msg => { setToast(msg); window.setTimeout(() => setToast(''), 2600); };
  const login = e => { e.preventDefault(); if (password === ADMIN_PASSWORD) { setLoggedIn(true); setLoginError(''); } else setLoginError('Incorrect password. Check your VITE_ADMIN_PASSWORD setting.'); };
  const addNote = e => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const reader = new FileReader();
    const finish = data => { const item = { ...form, id: crypto.randomUUID(), file: data || '', fileName: file?.name || '', format: file ? file.name.split('.').pop().toUpperCase() : 'LINK', featured: false }; saveNotes([item, ...notes]); setForm({ title: '', subject: 'Java', level: 'Beginner', description: '' }); setFile(null); notify('Resource added to this browser.'); };
    if (file) { if (file.size > 2 * 1024 * 1024) { notify('For this local demo, keep uploads under 2 MB.'); return; } reader.onload = () => finish(reader.result); reader.readAsDataURL(file); } else finish('');
  };
  const deleteNote = id => { saveNotes(notes.filter(n => n.id !== id)); notify('Resource removed from this browser.'); };
  const nav = [['About', '#about'], ['Expertise', '#expertise'], ['Knowledge Hub', '#knowledge'], ['Experience', '#experience'], ['Projects', '#projects']];
  const closeAdmin = () => { setAdminOpen(false); setPassword(''); setLoggedIn(false); };

  return <div className="site-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/><div className="grid-overlay"/>
    <header className="topbar"><a className="brand" href="#home"><span className="brand-mark">Rapolu Satheesh<span>.</span></span><span className="brand-label">PORTFOLIO <i>& KNOWLEDGE HUB</i></span></a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>{nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}<a href="#contact" className="nav-contact" onClick={() => setMenuOpen(false)}>Let's connect <ArrowUpRightIcon /></a></nav>
      <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <motion.div className="hero-copy" initial="hidden" animate="show" variants={{show:{transition:{staggerChildren:.12}}}}>
          <motion.div variants={fade} className="eyebrow"><span className="pulse-dot"/> EDUCATION · TECHNOLOGY · INSPIRATION</motion.div>
          <motion.h1 variants={fade}>Learn. Build.<br/><span className="gradient-text">Inspire.</span></motion.h1>
          <motion.p variants={fade} className="hero-intro">Hello, I'm <strong>Rapolu Satheesh</strong> — an Assistant Professor, Technical Trainer and Social Influencer passionate about turning complex technology into practical knowledge.</motion.p>
          <motion.div variants={fade} className="hero-actions"><a className="btn btn-primary" href="#knowledge">Explore knowledge hub <ArrowRight size={17}/></a><a className="btn btn-ghost" href="#contact">Let's connect <ArrowDownRight size={17}/></a><a className="btn btn-ghost" href="/resume.pdf" download>Download resume <Download size={16}/></a></motion.div>
          <motion.div variants={fade} className="hero-meta"><span><i className="meta-line"/> Curious mind. Lifelong learner.</span><span className="meta-location">Based in India · Open to opportunities</span></motion.div>
        </motion.div>
        <motion.div className="hero-art" initial={{opacity:0,scale:.88,rotate:4}} animate={{opacity:1,scale:1,rotate:0}} transition={{duration:.9,delay:.2}}>
          <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/>
          <div className="hero-core"><div className="core-top"><span>PERSONAL BRAND / 01</span><Sparkles size={17}/></div><div className="monogram">R<span>S</span></div><div className="core-bottom"><span>RAPOLU SATHEESH</span><span className="core-status"><i/> AVAILABLE TO CONNECT</span></div></div>
          <div className="float-chip chip-code"><Code2 size={17}/> <span>CODE<br/><b>CREATE</b></span></div><div className="float-chip chip-teach"><GraduationCap size={19}/> <span>TEACH<br/><b>INSPIRE</b></span></div><div className="float-chip chip-ai"><Zap size={16}/> TECH MINDED</div>
          <div className="art-caption">A MINDSET OF<br/><b>CONTINUOUS GROWTH</b></div>
        </motion.div>
        <a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      </section>

      <section className="intro-strip"><div className="strip-inner"><span>TEACHING</span><i/> <span>TECHNOLOGY</span><i/> <span>RESEARCH</span><i/> <span>COMMUNITY</span><i/> <span>INNOVATION</span></div></section>

      <section className="section-wrap content-section" id="about"><div className="section-heading"><div><span className="section-kicker">01 / A LITTLE INTRODUCTION</span><h2>Beyond the <span className="gradient-text">classroom.</span></h2></div><span className="section-index">ABOUT ME</span></div>
        <div className="about-grid"><div className="about-lead"><span className="quote-mark">“</span><h3>Knowledge becomes powerful when it is <span className="gradient-text">shared.</span></h3><p>I believe in making learning engaging, accessible and relevant. My work sits at the intersection of academic teaching, hands-on technical training and digital knowledge sharing.</p><p>This space brings together my professional journey, technical interests, learning resources and the ideas I share with the wider community.</p><a className="text-link" href="#contact">Get to know me <ArrowRight size={16}/></a></div>
          <div className="about-side"><div className="mini-card"><div className="mini-icon"><GraduationCap/></div><div><h4>Academic mindset</h4><p>Building strong foundations through clear explanations and practical learning.</p></div><span>01</span></div><div className="mini-card"><div className="mini-icon"><Terminal/></div><div><h4>Technical curiosity</h4><p>Exploring programming, emerging technologies and real-world applications.</p></div><span>02</span></div><div className="mini-card"><div className="mini-icon"><MessageCircle/></div><div><h4>Community impact</h4><p>Sharing ideas, resources and motivation to help others keep growing.</p></div><span>03</span></div></div></div>
      </section>

      <section className="section-wrap content-section" id="expertise"><div className="section-heading"><div><span className="section-kicker">02 / WHAT I WORK WITH</span><h2>Technical <span className="gradient-text">toolkit.</span></h2></div><p className="heading-note">A growing set of tools, concepts and disciplines that shape my teaching and technical exploration.</p></div>
        <div className="skills-grid">{[{n:'01',t:'Programming',d:'Writing clean logic and solving problems.',tags:['Java','Python','C / C++','JavaScript'],ic:<Code2/>},{n:'02',t:'Computer Science',d:'Understanding the foundations behind software.',tags:['Data Structures','Algorithms','DBMS','Operating Systems'],ic:<Terminal/>},{n:'03',t:'Emerging Tech',d:'Exploring technology shaping tomorrow.',tags:['AI / ML','Generative AI','Cloud Computing','Cybersecurity'],ic:<Zap/>},{n:'04',t:'Web & Digital',d:'Building and sharing ideas online.',tags:['HTML & CSS','React','Responsive UI','Digital Content'],ic:<Sparkles/>}].map(s=><motion.div className="skill-card" key={s.n} whileHover={{y:-7}}><div className="skill-card-top"><div className="skill-icon">{s.ic}</div><span>{s.n}</span></div><h3>{s.t}</h3><p>{s.d}</p><div className="tag-list">{s.tags.map(t=><span key={t}>{t}</span>)}</div></motion.div>)}</div>
      </section>

      <section className="knowledge-section" id="knowledge"><div className="section-wrap content-section"><div className="section-heading"><div><span className="section-kicker">03 / LEARN · PRACTICE · GROW</span><h2>Knowledge <span className="gradient-text">hub.</span></h2></div><div className="knowledge-badge"><BookOpen size={17}/><span>LEARNING LIBRARY</span></div></div>
        <p className="knowledge-intro">A growing collection of lecture notes, learning material and technical references. Find a topic, explore a subject and keep learning.</p>
        <div className="library-toolbar"><div className="search-box"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search notes, topics or keywords..." aria-label="Search notes"/><kbd>⌕</kbd></div><span className="result-count">{filtered.length} RESOURCES</span></div>
        <div className="filter-row">{subjects.map(s=><button key={s} onClick={()=>setSubject(s)} className={subject===s?'filter active':'filter'}>{s}</button>)}</div>
        {filtered.length ? <div className="notes-grid">{filtered.map((n,i)=><motion.article layout key={n.id} className="note-card" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:i*.04}}><div className="note-card-top"><div className="file-icon"><FileText size={21}/></div><span className="note-type">{n.format || 'PDF'}</span></div><div className="note-meta"><span>{n.subject}</span><i/> <span>{n.level}</span></div><h3>{n.title}</h3><p>{n.description}</p><div className="note-footer">{n.file ? <a href={n.file} download={n.fileName || `${n.title}.pdf`} className="note-action">Download resource <Download size={15}/></a> : <span className="coming-soon">RESOURCE COMING SOON</span>}<span className="note-arrow"><ArrowUpRightIcon/></span></div></motion.article>)}</div> : <div className="empty-state"><Search size={25}/><h3>No matching resources</h3><p>Try another keyword or choose a different subject.</p><button className="text-link" onClick={()=>{setQuery('');setSubject('All')}}>Clear filters <ArrowRight size={15}/></button></div>}
        <div className="library-foot"><span><ShieldCheck size={16}/> Curated for learning and knowledge sharing</span><button className="btn btn-outline" onClick={()=>{setAdminOpen(true);setLoggedIn(false)}}> <Plus size={16}/> Manage resources</button></div>
      </div></section>

      <section className="section-wrap content-section" id="experience"><div className="section-heading"><div><span className="section-kicker">04 / PROFESSIONAL JOURNEY</span><h2>Experience & <span className="gradient-text">growth.</span></h2></div><span className="section-index">THE JOURNEY</span></div>
        <div className="experience-card"><div className="experience-symbol"><BriefcaseBusiness size={26}/></div><div className="experience-content"><span className="experience-label">CURRENT PROFESSIONAL IDENTITY</span><h3>Assistant Professor <span> / </span> Technical Trainer</h3><p>Teaching, mentoring and enabling learners to develop technical confidence through structured concepts, hands-on practice and continuous learning.</p><div className="experience-tags"><span>Academic Teaching</span><span>Technical Training</span><span>Student Mentoring</span><span>Knowledge Sharing</span></div></div><div className="experience-number">01</div></div>
        <div className="experience-note"><Sparkles size={18}/><p>More professional milestones, organization details and responsibilities can be added here as you provide your career history.</p></div>
      </section>

      <section className="projects-section" id="projects"><div className="section-wrap content-section"><div className="section-heading"><div><span className="section-kicker">05 / SELECTED WORK</span><h2>Projects & <span className="gradient-text">publications.</span></h2></div><span className="section-index">IDEAS IN ACTION</span></div><div className="project-grid"><article className="project-card project-feature"><div className="project-visual visual-one"><div className="visual-orbit"/><div className="visual-code"><span>01</span><Code2 size={45}/><b>BUILD<br/>SOMETHING<br/>MEANINGFUL.</b></div></div><div className="project-info"><span className="project-type">TECHNICAL PROJECTS</span><h3>Projects that solve problems.</h3><p>Showcase academic projects, software experiments, training initiatives and practical technology solutions.</p><span className="project-placeholder">YOUR PROJECTS CAN BE ADDED HERE</span></div></article><article className="project-card"><div className="project-visual visual-two"><div className="publication-stack"><FileText/><FileText/><FileText/></div><span>RESEARCH<br/>& IDEAS</span></div><div className="project-info"><span className="project-type">RESEARCH & PUBLICATIONS</span><h3>Ideas worth sharing.</h3><p>Add conference papers, journal publications, presentations and research contributions.</p><span className="project-placeholder">PUBLICATION DETAILS TO BE ADDED</span></div></article></div></div></section>

      <section className="section-wrap cta-section" id="contact"><div className="cta-glow"/><div className="cta-content"><span className="section-kicker">06 / LET'S CONNECT</span><h2>Have an idea?<br/><span className="gradient-text">Let's make it happen.</span></h2><p>Interested in academic collaboration, technical training, knowledge sharing or a meaningful conversation? I'd love to hear from you.</p><a className="btn btn-primary" href="mailto:your.email@example.com?subject=Hello%20Rapolu%20Satheesh">Start a conversation <Mail size={17}/></a><span className="email-hint">Remember to replace the sample email address with your own.</span></div></section>
    </main>

    <footer className="footer"><div className="footer-main"><a className="brand" href="#home"><span className="brand-mark">RS<span>.</span></span><span className="brand-label">RAPOLU SATHEESH<i> EDUCATE · EMPOWER · ELEVATE</i></span></a><p>Learning never stops. Neither should curiosity.</p><div className="social-links"><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram/></a><a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube/></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Rapolu Satheesh. All rights reserved.</span><a href="#home">BACK TO TOP ↑</a></div></footer>

    <AnimatePresence>{adminOpen && <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={e=>{if(e.target===e.currentTarget)closeAdmin()}}><motion.div className="admin-modal" initial={{opacity:0,y:25,scale:.97}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:20}}><div className="modal-head"><div><span className="section-kicker">KNOWLEDGE HUB / ADMIN</span><h2>Resource manager</h2></div><button className="icon-btn" onClick={closeAdmin} aria-label="Close"><X/></button></div>
      {!loggedIn ? <form onSubmit={login} className="login-form"><div className="admin-lock"><ShieldCheck size={27}/></div><h3>Administrator access</h3><p>Enter your admin password to manage learning resources.</p><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Admin password" autoFocus/></label>{loginError && <span className="form-error">{loginError}</span>}<button className="btn btn-primary full-btn">Unlock dashboard <ArrowRight size={16}/></button><small>Demo default: <code>change-this-password</code>. Set VITE_ADMIN_PASSWORD before deployment.</small></form> : <div className="admin-body"><div className="admin-notice"><ShieldCheck size={17}/> Changes are stored in this browser only. This is not a secure multi-user CMS.</div><form onSubmit={addNote} className="admin-form"><h3><Plus size={18}/> Add a learning resource</h3><label>Resource title<input required value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="e.g. Java OOP Concepts"/></label><div className="form-two"><label>Subject<select value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})}>{subjects.filter(s=>s!=='All').map(s=><option key={s}>{s}</option>)}</select></label><label>Level<select value={form.level} onChange={e=>setForm({...form,level:e.target.value})}><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></label></div><label>Description<textarea rows="3" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="What will learners find in this resource?"/></label><label className="upload-field"><UploadCloud size={19}/><span>{file ? file.name : 'Choose a PDF or resource file (max 2 MB)'}</span><input type="file" accept=".pdf,.doc,.docx,.ppt,.pptx" onChange={e=>setFile(e.target.files?.[0] || null)}/></label><button className="btn btn-primary full-btn">Add resource <Plus size={16}/></button></form><div className="admin-list"><h3>Published in this browser <span>{notes.length}</span></h3>{notes.map(n=><div className="admin-item" key={n.id}><div><b>{n.title}</b><small>{n.subject} · {n.level}</small></div><button onClick={()=>deleteNote(n.id)} aria-label={`Delete ${n.title}`}><Trash2 size={16}/></button></div>)}</div></div>}
    </motion.div></motion.div>}</AnimatePresence>
    <AnimatePresence>{toast && <motion.div className="toast" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} exit={{opacity:0,y:10}}><Check size={17}/>{toast}</motion.div>}</AnimatePresence>
  </div>;
}
function ArrowUpRightIcon(){return <ArrowRight size={15}/>}
export default App;
