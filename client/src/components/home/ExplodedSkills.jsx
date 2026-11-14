import React, { useState, useEffect, useRef } from 'react';
import { initialStackLayers, initialBentoSkills } from '../../data/initialData';
import { skillApi } from '../../api/client';
import { IconCode, IconServer, IconCap, IconShield } from '../../assets/icons';
import { Logo } from '../../assets/Logo';

const TECH_DETAILS = {
  'angular': { cat: 'frontend', role: 'Reactive Client Architecture', desc: 'Primary enterprise frontend framework for building performant single-page apps with TypeScript.' },
  'typescript': { cat: 'frontend', role: 'Strict Static Typing', desc: '100% type safety and strict compiler checks across client components and server codebases.' },
  'javascript': { cat: 'frontend', role: 'Modern ES6+ Engine', desc: 'Core language foundation with async/await, closures, prototypical inheritance, and event loop mastery.' },
  'html5': { cat: 'frontend', role: 'Semantic Web Standards', desc: 'Accessible, SEO-optimized markup following modern WCAG 2.1 AAA accessibility criteria.' },
  'css3': { cat: 'frontend', role: 'Modern Layouts & Motion', desc: 'Flexbox, CSS Grid, custom properties, and GPU-accelerated 60fps animations with responsive design.' },
  'bootstrap': { cat: 'frontend', role: 'Design System & UI', desc: 'Rapid prototyping and scalable responsive UI grid components.' },
  'responsive ui': { cat: 'frontend', role: 'Cross-Device Adaptability', desc: 'Fluid viewports, adaptive typography, and flawless rendering on mobile, tablet, and desktop.' },

  'node.js': { cat: 'backend', role: 'Event-Driven Runtime', desc: 'High-throughput asynchronous V8 JavaScript runtime powering scalable REST APIs and microservices.' },
  'express.js': { cat: 'backend', role: 'API Framework', desc: 'Fast, minimalist routing framework implementing RESTful architectures, CORS, and centralized error handling.' },
  'mongodb': { cat: 'backend', role: 'Document Database', desc: 'NoSQL document data store utilizing Mongoose schemas, compound indexes, and aggregation pipelines.' },
  'rest apis': { cat: 'backend', role: 'Stateless Architecture', desc: 'Clean HTTP RESTful contracts with predictable JSON payloads, status codes, and rate limiting.' },
  'jwt auth': { cat: 'backend', role: 'Token Security', desc: 'Stateless JSON Web Tokens with encrypted payloads, refresh token rotation, and bcrypt password hashing.' },
  'rbac': { cat: 'backend', role: 'Access Control', desc: 'Role-Based Access Control guards protecting sensitive administrative endpoints and resources.' },

  'data structures': { cat: 'tools', role: 'Algorithmic Optimization', desc: 'In-depth mastery of arrays, hash maps, trees, and graphs for optimal space and time complexity.' },
  'oop': { cat: 'tools', role: 'Design Principles', desc: 'Object-Oriented Programming (encapsulation, abstraction, inheritance, polymorphism, SOLID principles).' },
  'c++': { cat: 'tools', role: 'High-Performance Computing', desc: 'Memory management, pointers, and algorithmic problem solving with low-level computational efficiency.' },
  'python': { cat: 'tools', role: 'Scripting & Automation', desc: 'Automation pipelines, data manipulation, utility scripting, and quick prototyping.' },
  'git & github': { cat: 'tools', role: 'Version Control', desc: 'Branch management, semantic commit workflows, code reviews, and Git CI/CD pipelines.' },
  'postman': { cat: 'tools', role: 'API Testing & Docs', desc: 'End-to-end API test suites, environment variables, mock servers, and automated collection runs.' },
  'cloudinary': { cat: 'tools', role: 'Cloud Media Storage', desc: 'Cloud media hosting with dynamic transformations, responsive srcset generation, and fast global CDN delivery.' },
};

const renderTechIcon = (name) => {
  const lower = (name || '').toLowerCase();
  const iconPaths = {
    'angular': '/assets/img/tech-color/angular.svg',
    'typescript': '/assets/img/tech-color/typescript.svg',
    'javascript': '/assets/img/tech-color/javascript.svg',
    'html5': '/assets/img/tech-color/html5.svg',
    'css3': '/assets/img/tech-color/css3.svg',
    'bootstrap': '/assets/img/tech-color/bootstrap.svg',
    'node.js': '/assets/img/tech-color/nodedotjs.svg',
    'express.js': '/assets/img/tech-color/express.svg',
    'mongodb': '/assets/img/tech-color/mongodb.svg',
    'python': '/assets/img/tech-color/python.svg',
    'c++': '/assets/img/tech-color/cplusplus.svg',
    'git & github': '/assets/img/tech-color/github.svg',
    'github': '/assets/img/tech-color/github.svg',
    'git': '/assets/img/tech-color/git.svg',
    'postman': '/assets/img/tech-color/postman.svg',
    'react': '/assets/img/tech-color/react.svg',
  };

  if (iconPaths[lower]) {
    return (
      <img
        src={iconPaths[lower]}
        alt=""
        width="18"
        height="18"
        loading="lazy"
        className="tech-chip__img"
      />
    );
  }

  if (lower.includes('api')) {
    return (
      <svg className="tech-chip__svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16" />
        <circle cx="5" cy="19" r="1" fill="currentColor" />
      </svg>
    );
  }
  if (lower.includes('auth') || lower.includes('jwt')) {
    return (
      <svg className="tech-chip__svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    );
  }
  if (lower.includes('rbac') || lower.includes('security')) {
    return (
      <svg className="tech-chip__svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    );
  }
  if (lower.includes('structure') || lower.includes('tree')) {
    return (
      <svg className="tech-chip__svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="5" r="3" />
        <circle cx="6" cy="19" r="3" />
        <circle cx="18" cy="19" r="3" />
        <path d="M12 8v4M9 16l3-4 3 4" />
      </svg>
    );
  }
  if (lower.includes('oop')) {
    return (
      <svg className="tech-chip__svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      </svg>
    );
  }
  if (lower.includes('cloud')) {
    return (
      <svg className="tech-chip__svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
      </svg>
    );
  }
  if (lower.includes('responsive') || lower.includes('ui')) {
    return (
      <svg className="tech-chip__svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="18" height="14" x="3" y="3" rx="2" />
        <path d="M7 21h10M12 17v4" />
      </svg>
    );
  }

  return (
    <svg className="tech-chip__svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
};

export const ExplodedSkills = () => {
  const xsRef = useRef(null);
  const xsSceneRef = useRef(null);
  const [activeLayer, setActiveLayer] = useState(0);
  const [filter, setFilter] = useState('all');
  const [viewMode, setViewMode] = useState('orbit');
  const [activeTech, setActiveTech] = useState(null);
  const [hoveredTech, setHoveredTech] = useState(null);
  const [bentoSkills, setBentoSkills] = useState(initialBentoSkills);

  // 760x760 Coordinate Space, Center at (380, 380)
  const CX = 380;
  const CY = 380;
  const R1 = 145; // Tier 1: Core Drivers
  const R2 = 245; // Tier 2: Client & Distributed APIs
  const R3 = 345; // Tier 3: Foundations & Tools

  const polarToCartesian = (r, angleDeg) => {
    const rad = (angleDeg - 90) * (Math.PI / 180);
    return {
      x: Math.round(CX + r * Math.cos(rad)),
      y: Math.round(CY + r * Math.sin(rad))
    };
  };

  const PLANETARY_NODES = [
    // TIER 1: CORE DAILY DRIVERS (5 items, every 72 deg)
    {
      id: 'angular',
      name: 'Angular',
      category: 'frontend',
      tier: 1,
      core: true,
      accent: '#DD0031',
      role: 'Enterprise Reactive Architecture',
      desc: 'Primary frontend framework. Utilizes standalone components, signals, reactive forms, and dependency injection to build highly modular, testable SPAs.',
      ...polarToCartesian(R1, 0),
      pipeline: ['typescript', 'rest-api', 'responsive-ui']
    },
    {
      id: 'typescript',
      name: 'TypeScript',
      category: 'frontend',
      tier: 1,
      core: true,
      accent: '#3178C6',
      role: 'Strict Static Typing & Tooling',
      desc: 'End-to-end type safety eliminating runtime exceptions across client models, API request contracts, and server schemas.',
      ...polarToCartesian(R1, 72),
      pipeline: ['angular', 'node', 'express', 'rest-api']
    },
    {
      id: 'node',
      name: 'Node.js',
      category: 'backend',
      tier: 1,
      core: true,
      accent: '#5FA04E',
      role: 'Event-Driven Asynchronous Runtime',
      desc: 'High-throughput server engine running non-blocking I/O operations, microservices, and asynchronous event streams.',
      ...polarToCartesian(R1, 144),
      pipeline: ['express', 'mongodb', 'typescript', 'cloudinary']
    },
    {
      id: 'express',
      name: 'Express.js',
      category: 'backend',
      tier: 1,
      core: true,
      accent: '#68A063',
      role: 'RESTful Middleware Routing Engine',
      desc: 'Fast API routing layer with centralized middleware for JWT token verification, role-based guard authorization, and rate limiting.',
      ...polarToCartesian(R1, 216),
      pipeline: ['node', 'rest-api', 'jwt', 'mongodb']
    },
    {
      id: 'mongodb',
      name: 'MongoDB',
      category: 'backend',
      tier: 1,
      core: true,
      accent: '#47A248',
      role: 'Document Store & High-Speed Querying',
      desc: 'NoSQL document data persistence utilizing Mongoose ODM schemas, compound index optimization, and aggregation pipelines.',
      ...polarToCartesian(R1, 288),
      pipeline: ['node', 'express', 'data-structures']
    },

    // TIER 2: CLIENT & DISTRIBUTED APIS (8 items, every 45 deg)
    {
      id: 'javascript',
      name: 'JavaScript',
      category: 'frontend',
      tier: 2,
      core: false,
      accent: '#F7DF1E',
      role: 'Modern ES2024+ Language Core',
      desc: 'Deep mastery of closures, prototypes, asynchronous promises, event loops, and DOM performance.',
      ...polarToCartesian(R2, 22.5),
      pipeline: ['typescript', 'html5']
    },
    {
      id: 'rest-api',
      name: 'REST APIs',
      category: 'backend',
      tier: 2,
      core: false,
      accent: '#60A5FA',
      role: 'Stateless HTTP Endpoint Design',
      desc: 'Standardized REST endpoints with strict HTTP status codes, pagination, rate limits, and predictable JSON payloads.',
      ...polarToCartesian(R2, 67.5),
      pipeline: ['express', 'postman', 'angular']
    },
    {
      id: 'jwt',
      name: 'JWT Auth',
      category: 'backend',
      tier: 2,
      core: false,
      accent: '#C084FC',
      role: 'Stateless Cryptographic Security',
      desc: 'Stateless JSON Web Tokens with encrypted claims, secure HTTP-only cookies, and bcrypt password hashing.',
      ...polarToCartesian(R2, 112.5),
      pipeline: ['express', 'rbac']
    },
    {
      id: 'rbac',
      name: 'RBAC',
      category: 'backend',
      tier: 2,
      core: false,
      accent: '#34D399',
      role: 'Role-Based Access Control',
      desc: 'Granular role verification guards preventing unauthorized resource mutations on protected administrative endpoints.',
      ...polarToCartesian(R2, 157.5),
      pipeline: ['jwt', 'express']
    },
    {
      id: 'html5',
      name: 'HTML5',
      category: 'frontend',
      tier: 2,
      core: false,
      accent: '#E34F26',
      role: 'Semantic & Accessible Web Standards',
      desc: 'Semantic HTML markup fully compliant with WCAG 2.1 AAA accessibility and optimized for modern search indexing.',
      ...polarToCartesian(R2, 202.5),
      pipeline: ['css3', 'javascript']
    },
    {
      id: 'css3',
      name: 'CSS3',
      category: 'frontend',
      tier: 2,
      core: false,
      accent: '#38BDF8',
      role: 'Advanced Styling & 60fps Animations',
      desc: 'Modern CSS Grid, Flexbox, custom CSS variables, and GPU-composited animations without layout shifts.',
      ...polarToCartesian(R2, 247.5),
      pipeline: ['html5', 'responsive-ui']
    },
    {
      id: 'bootstrap',
      name: 'Bootstrap',
      category: 'frontend',
      tier: 2,
      core: false,
      accent: '#A855F7',
      role: 'Component Framework & Grid System',
      desc: 'Rapid UI prototyping, robust grid systems, and responsive utility abstractions.',
      ...polarToCartesian(R2, 292.5),
      pipeline: ['angular', 'responsive-ui']
    },
    {
      id: 'responsive-ui',
      name: 'Responsive UI',
      category: 'frontend',
      tier: 2,
      core: false,
      accent: '#22D3EE',
      role: 'Universal Cross-Device Adaptability',
      desc: 'Fluid layouts, adaptive typographic scaling, and touch-optimized interfaces across mobile, tablet, and ultra-wide screens.',
      ...polarToCartesian(R2, 337.5),
      pipeline: ['angular', 'bootstrap', 'css3']
    },

    // TIER 3: CS FOUNDATIONS & DEVOPS WORKFLOW (7 items, ~51.4 deg)
    {
      id: 'data-structures',
      name: 'Data Structures',
      category: 'tools',
      tier: 3,
      core: false,
      accent: '#F59E0B',
      role: 'Algorithmic Space & Time Efficiency',
      desc: 'Proficient in hash maps, binary search trees, heaps, graphs, and Big-O computational complexity analysis.',
      ...polarToCartesian(R3, 0),
      pipeline: ['mongodb', 'oop']
    },
    {
      id: 'git',
      name: 'Git & GitHub',
      category: 'tools',
      tier: 3,
      core: false,
      accent: '#F97316',
      role: 'Version Control & Collaboration',
      desc: 'Atomic commit workflows, semantic pull requests, branch protection rules, and GitHub Actions CI/CD.',
      ...polarToCartesian(R3, 51.4),
      pipeline: ['node', 'postman']
    },
    {
      id: 'oop',
      name: 'OOP',
      category: 'tools',
      tier: 3,
      core: false,
      accent: '#818CF8',
      role: 'Software Architecture Principles',
      desc: 'SOLID design patterns, encapsulation, polymorphism, inheritance, and modular decoupling.',
      ...polarToCartesian(R3, 102.8),
      pipeline: ['data-structures', 'cpp']
    },
    {
      id: 'postman',
      name: 'Postman',
      category: 'tools',
      tier: 3,
      core: false,
      accent: '#FB923C',
      role: 'Automated API Testing & Mocking',
      desc: 'Automated integration test suites, collection runners, environment management, and documentation mocks.',
      ...polarToCartesian(R3, 154.2),
      pipeline: ['rest-api', 'git']
    },
    {
      id: 'cpp',
      name: 'C++',
      category: 'tools',
      tier: 3,
      core: false,
      accent: '#60A5FA',
      role: 'Low-Level Computation & Memory',
      desc: 'Manual memory management, pointers, reference semantics, and competitive algorithmic problem solving.',
      ...polarToCartesian(R3, 205.6),
      pipeline: ['oop', 'python']
    },
    {
      id: 'cloudinary',
      name: 'Cloudinary',
      category: 'tools',
      tier: 3,
      core: false,
      accent: '#38BDF8',
      role: 'Cloud Media Storage & CDN',
      desc: 'Cloud image/media transformations, secure multipart uploads via Node.js, and global edge cache delivery.',
      ...polarToCartesian(R3, 257),
      pipeline: ['node']
    },
    {
      id: 'python',
      name: 'Python',
      category: 'tools',
      tier: 3,
      core: false,
      accent: '#FBBF24',
      role: 'Scripting, Automation & Prototyping',
      desc: 'Rapid scripting, automated task pipelines, data extraction, and backend utility scripting.',
      ...polarToCartesian(R3, 308.4),
      pipeline: ['cpp', 'git']
    }
  ];

  const nodeMap = PLANETARY_NODES.reduce((acc, n) => {
    acc[n.id] = n;
    return acc;
  }, {});

  const ARCHITECTURAL_LINKS = [
    { from: 'angular', to: 'typescript' },
    { from: 'angular', to: 'responsive-ui' },
    { from: 'angular', to: 'bootstrap' },
    { from: 'typescript', to: 'javascript' },
    { from: 'typescript', to: 'rest-api' },
    { from: 'rest-api', to: 'express' },
    { from: 'express', to: 'node' },
    { from: 'express', to: 'jwt' },
    { from: 'jwt', to: 'rbac' },
    { from: 'node', to: 'mongodb' },
    { from: 'node', to: 'cloudinary' },
    { from: 'mongodb', to: 'data-structures' },
    { from: 'data-structures', to: 'oop' },
    { from: 'oop', to: 'cpp' },
    { from: 'cpp', to: 'python' },
    { from: 'rest-api', to: 'postman' },
    { from: 'git', to: 'postman' },
    { from: 'html5', to: 'css3' },
    { from: 'html5', to: 'javascript' }
  ];

  const activeTarget = hoveredTech || activeTech;

  useEffect(() => {
    skillApi.getAll().then((res) => {
      if (res.data?.success && Array.isArray(res.data.data) && res.data.data.length > 0) {
        const dbSkills = res.data.data;
        const updated = {
          frontend: { ...initialBentoSkills.frontend, skills: [...initialBentoSkills.frontend.skills] },
          backend: { ...initialBentoSkills.backend, skills: [...initialBentoSkills.backend.skills] },
          foundations: { ...initialBentoSkills.foundations, skills: [...initialBentoSkills.foundations.skills] },
          workflow: { ...initialBentoSkills.workflow, skills: [...initialBentoSkills.workflow.skills] }
        };

        dbSkills.forEach((s) => {
          const cat = (s.category || '').toLowerCase();
          const skillObj = { name: s.name, core: (s.level || '').toLowerCase() === 'advanced' || (s.proficiency && s.proficiency >= 90) };
          if (cat === 'frontend') {
            if (!updated.frontend.skills.some((x) => x.name.toLowerCase() === s.name.toLowerCase())) {
              updated.frontend.skills.push(skillObj);
            }
          } else if (cat === 'backend') {
            if (!updated.backend.skills.some((x) => x.name.toLowerCase() === s.name.toLowerCase())) {
              updated.backend.skills.push(skillObj);
            }
          } else {
            if (!updated.workflow.skills.some((x) => x.name.toLowerCase() === s.name.toLowerCase()) &&
                !updated.foundations.skills.some((x) => x.name.toLowerCase() === s.name.toLowerCase())) {
              updated.workflow.skills.push(skillObj);
            }
          }
        });
        setBentoSkills(updated);
      }
    }).catch(() => {});
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const xs = xsRef.current;
      const scene = xsSceneRef.current;
      if (!xs || !scene) return;

      const total = Math.max(xs.offsetHeight - window.innerHeight, 1);
      const p = Math.min(1, Math.max(0, -xs.getBoundingClientRect().top / total));

      let open = Math.min(1, Math.max(0, p / 0.3));
      open = 1 - Math.pow(1 - open, 3);

      const isMobile = window.innerWidth <= 860;
      const maxGap = isMobile ? 48 : 100;
      const currentGap = 10 + open * (maxGap - 10);
      scene.style.setProperty('--gap', currentGap.toFixed(1));
      scene.style.setProperty('--xr', p.toFixed(3));

      const idx = Math.min(
        initialStackLayers.length - 1,
        Math.max(0, Math.floor(Math.min(0.999, Math.max(0, (p - 0.05) / 0.9)) * initialStackLayers.length))
      );
      setActiveLayer(idx);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section className="section skills" id="skills">
      <div className="wrap">
        <div className="section__head">
          <p className="kicker reveal is-in">
            <span>04</span> Toolbox
          </p>
          <h2 className="title reveal is-in">The stack I think in.</h2>
        </div>
      </div>

      <div className="xs" id="xs" ref={xsRef} style={{ '--layers': initialStackLayers.length }}>
        <div className="xs__pin">
          <div className="wrap xs__grid">
            <div className="xs__stage" aria-hidden="true">
              <div className="xs__scene" id="xsScene" ref={xsSceneRef}>
                {initialStackLayers.map((layer, i) => (
                  <div
                    key={i}
                    className={`slab ${activeLayer === i ? 'is-on' : ''}`}
                    style={{ '--i': i, '--a': layer.accent }}
                  >
                    <span className="slab__tag">{layer.tag}</span>
                    <span className="slab__label">{layer.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="xs__mobile-pills" role="tablist" aria-label="Skill layers">
              {initialStackLayers.map((layer, i) => (
                <button
                  key={i}
                  id={`xsTab-${i}`}
                  type="button"
                  role="tab"
                  aria-selected={activeLayer === i}
                  aria-controls={`xsLayer-${i}`}
                  className={`xs__mobile-pill ${activeLayer === i ? 'is-active' : ''}`}
                  style={{ '--a': layer.accent }}
                  onClick={() => setActiveLayer(i)}
                >
                  {layer.name}
                </button>
              ))}
            </div>

            <div className="xs__list" id="xsList">
              {initialStackLayers.map((layer, i) => (
                <div
                  key={i}
                  id={`xsLayer-${i}`}
                  role="tabpanel"
                  aria-labelledby={`xsTab-${i}`}
                  className={`xs__item ${activeLayer === i ? 'is-on' : ''}`}
                  style={{ '--a': layer.accent }}
                  onClick={() => setActiveLayer(i)}
                >
                  <h3>
                    {layer.name}
                    <small>{layer.tag}</small>
                  </h3>
                  <div className="xs__body">
                    <div>
                      <p>{layer.desc}</p>
                      <ul className="tags">
                        {layer.tags.map((tag, tIdx) => (
                          <li key={tIdx}>{tag}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="wrap xs__more">
        <div className="xs__more-header reveal is-in">
          <div>
            <p className="kicker">
              <span>04.1</span> Arsenal
            </p>
            <h3 className="title title--sm">Engineering Tech Stack &amp; Tools</h3>
            <p className="xs__more-desc">
              From reactive client architectures to resilient distributed backend services, high-throughput databases, and core CS fundamentals.
            </p>
          </div>
        </div>

        {/* Action Bar: Filters + View Switcher */}
        <div className="toolbox-toolbar reveal is-in">
          <div className="filters" role="tablist" aria-label="Filter skills">
            <button
              className={`filter ${filter === 'all' ? 'is-active' : ''}`}
              onClick={() => setFilter('all')}
              role="tab"
              aria-selected={filter === 'all'}
            >
              All Stack <span className="filter__badge">20</span>
            </button>
            <button
              className={`filter ${filter === 'frontend' ? 'is-active' : ''}`}
              onClick={() => setFilter('frontend')}
              role="tab"
              aria-selected={filter === 'frontend'}
            >
              Frontend <span className="filter__badge">7</span>
            </button>
            <button
              className={`filter ${filter === 'backend' ? 'is-active' : ''}`}
              onClick={() => setFilter('backend')}
              role="tab"
              aria-selected={filter === 'backend'}
            >
              Backend <span className="filter__badge">6</span>
            </button>
            <button
              className={`filter ${filter === 'tools' ? 'is-active' : ''}`}
              onClick={() => setFilter('tools')}
              role="tab"
              aria-selected={filter === 'tools'}
            >
              Tools &amp; CS <span className="filter__badge">7</span>
            </button>
          </div>

          <div className="view-switcher" role="radiogroup" aria-label="Toolbox presentation mode">
            <button
              type="button"
              role="radio"
              aria-checked={viewMode === 'orbit'}
              className={`view-switcher__btn ${viewMode === 'orbit' ? 'is-active' : ''}`}
              onClick={() => setViewMode('orbit')}
              title="Interactive Planetary Orbit View"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3" />
                <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-30 12 12)" />
              </svg>
              <span>Orbit View</span>
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={viewMode === 'grid'}
              className={`view-switcher__btn ${viewMode === 'grid' ? 'is-active' : ''}`}
              onClick={() => setViewMode('grid')}
              title="Classic Bento Grid View"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
              </svg>
              <span>Grid View</span>
            </button>
          </div>
        </div>

        {viewMode === 'orbit' ? (
          /* ======================================================== */
          /*  CALM PLANETARY OBSERVATORY & ARCHITECTURAL CONSTELLATION */
          /* ======================================================== */
          <div className="planetary-observatory">
            {/* Deep Space Background Atmosphere */}
            <div className="observatory-ambience" aria-hidden="true">
              <div className="observatory-starfield"></div>
              <div className="observatory-core-halo"></div>
            </div>

            {/* Observatory Stage Viewport */}
            <div className="observatory-stage-viewport">
              <div className="observatory-stage">
                {/* SVG Architectural Constellation Grid & Beams */}
                <svg className="constellation-svg" viewBox="0 0 760 760" aria-hidden="true">
                  <defs>
                    <filter id="laser-glow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="3" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Concentric Orbit Paths */}
                  <circle cx={CX} cy={CY} r={R1} className="constellation-track constellation-track--1" />
                  <circle cx={CX} cy={CY} r={R2} className="constellation-track constellation-track--2" />
                  <circle cx={CX} cy={CY} r={R3} className="constellation-track constellation-track--3" />

                  {/* Celestial Coordinates Axis Lines */}
                  <line x1={CX} y1="24" x2={CX} y2="736" className="constellation-axis" />
                  <line x1="24" y1={CY} x2="736" y2={CY} className="constellation-axis" />

                  {/* Tier Altitude Indicators */}
                  <text x={CX} y={CY - R1 - 8} textAnchor="middle" className="constellation-altitude">TIER 01 // PRODUCTION CORE</text>
                  <text x={CX} y={CY - R2 - 8} textAnchor="middle" className="constellation-altitude">TIER 02 // DISTRIBUTED APIS &amp; CLIENT</text>
                  <text x={CX} y={CY - R3 - 8} textAnchor="middle" className="constellation-altitude">TIER 03 // CS FOUNDATIONS &amp; DEVOPS</text>

                  {/* Architectural Constellation Beams */}
                  {ARCHITECTURAL_LINKS.map((link, idx) => {
                    const fromNode = nodeMap[link.from];
                    const toNode = nodeMap[link.to];
                    if (!fromNode || !toNode) return null;

                    const isLinkActive =
                      (activeTarget && (activeTarget.id === fromNode.id || activeTarget.id === toNode.id)) ||
                      (filter !== 'all' && (filter === fromNode.category || filter === toNode.category));

                    return (
                      <line
                        key={idx}
                        x1={fromNode.x}
                        y1={fromNode.y}
                        x2={toNode.x}
                        y2={toNode.y}
                        className={`constellation-link ${isLinkActive ? 'is-illuminated' : ''}`}
                        style={isLinkActive ? { stroke: fromNode.accent } : {}}
                      />
                    );
                  })}

                  {/* Active Core Connection Rays */}
                  {PLANETARY_NODES.filter(n => n.tier === 1).map((node) => {
                    const isCoreActive = activeTarget?.id === node.id || activeTarget?.isPlanet;
                    return (
                      <line
                        key={`core-${node.id}`}
                        x1={CX}
                        y1={CY}
                        x2={node.x}
                        y2={node.y}
                        className={`constellation-core-ray ${isCoreActive ? 'is-active' : ''}`}
                      />
                    );
                  })}
                </svg>

                {/* Central Star: Eslam Yasser MEAN Stack Core */}
                <button
                  type="button"
                  className={`celestial-core ${activeTarget?.isPlanet ? 'is-selected' : ''}`}
                  onClick={() =>
                    setActiveTech({
                      name: 'Eslam Yasser • MEAN Stack Architecture',
                      category: 'core',
                      role: 'End-to-End Enterprise Full-Stack Engineering',
                      desc: 'Unified architectural pipeline uniting reactive Angular SPAs, strictly-typed TypeScript contracts, high-throughput Express / Node.js microservices, and MongoDB document persistence.',
                      core: true,
                      isPlanet: true,
                      accent: '#ffe14d'
                    })
                  }
                  onMouseEnter={() =>
                    setHoveredTech({
                      name: 'Eslam Yasser • MEAN Stack Architecture',
                      category: 'core',
                      role: 'End-to-End Enterprise Full-Stack Engineering',
                      desc: 'Unified architectural pipeline uniting reactive Angular SPAs, strictly-typed TypeScript contracts, high-throughput Express / Node.js microservices, and MongoDB document persistence.',
                      core: true,
                      isPlanet: true,
                      accent: '#ffe14d'
                    })
                  }
                  onMouseLeave={() => setHoveredTech(null)}
                  aria-label="Eslam Yasser Architecture Core"
                >
                  <span className="celestial-core__pulse celestial-core__pulse--1" aria-hidden="true"></span>
                  <span className="celestial-core__pulse celestial-core__pulse--2" aria-hidden="true"></span>
                  <span className="celestial-core__ring-halo" aria-hidden="true"></span>
                  <div className="celestial-core__body">
                    <Logo size={42} animated />
                    <span className="celestial-core__brand">MEAN STACK</span>
                    <span className="celestial-core__sub">CORE ENGINE</span>
                  </div>
                </button>

                {/* Planetary Celestial Nodes (20 Technologies) */}
                {PLANETARY_NODES.map((node) => {
                  const isDim = filter !== 'all' && filter !== node.category;
                  const isSelected = activeTech?.id === node.id;
                  const isHovered = hoveredTech?.id === node.id;
                  const isConnectedToHover = activeTarget?.pipeline?.includes(node.id);
                  const isHighlighted = isSelected || isHovered || isConnectedToHover;

                  return (
                    <div
                      key={node.id}
                      className={`celestial-node celestial-node--tier${node.tier} ${isDim ? 'is-dim' : ''} ${isHighlighted ? 'is-highlighted' : ''} ${isSelected ? 'is-selected' : ''}`}
                      style={{
                        left: `${node.x}px`,
                        top: `${node.y}px`,
                        '--accent': node.accent
                      }}
                    >
                      <button
                        type="button"
                        className="celestial-node__orb"
                        onClick={() => setActiveTech(node)}
                        onMouseEnter={() => setHoveredTech(node)}
                        onMouseLeave={() => setHoveredTech(null)}
                        aria-label={`${node.name} - ${node.role}`}
                      >
                        <span className="celestial-node__halo" aria-hidden="true" style={{ borderColor: node.accent }}></span>
                        <div className="celestial-node__icon">
                          {renderTechIcon(node.name)}
                        </div>
                        {node.core && (
                          <span className="celestial-node__beacon" title="Core Daily Driver" aria-hidden="true">
                            <span className="celestial-node__beacon-ping" style={{ background: node.accent }}></span>
                            <span className="celestial-node__beacon-dot" style={{ background: node.accent }}></span>
                          </span>
                        )}
                      </button>
                      <span className="celestial-node__label">{node.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Observatory Architectural HUD */}
            <div className="observatory-hud">
              {activeTarget ? (
                <div className="observatory-hud__card">
                  <div className="observatory-hud__icon" style={{ borderColor: activeTarget.accent }}>
                    {activeTarget.isPlanet ? <Logo size={32} animated /> : renderTechIcon(activeTarget.name)}
                  </div>
                  <div className="observatory-hud__details">
                    <div className="observatory-hud__meta">
                      <strong className="observatory-hud__name">{activeTarget.name}</strong>
                      <span className={`observatory-hud__badge observatory-hud__badge--${activeTarget.category}`}>
                        {activeTarget.category === 'frontend'
                          ? 'Client Tier'
                          : activeTarget.category === 'backend'
                          ? 'Server & APIs'
                          : activeTarget.category === 'core'
                          ? 'Architectural Nexus'
                          : 'CS & Workflow'}
                      </span>
                      {activeTarget.core && !activeTarget.isPlanet && (
                        <span className="observatory-hud__core-tag">
                          <span className="celestial-node__beacon-dot is-static" style={{ background: activeTarget.accent }}></span>
                          Daily Production Driver
                        </span>
                      )}
                    </div>
                    <p className="observatory-hud__role">{activeTarget.role}</p>
                    <p className="observatory-hud__desc">{activeTarget.desc}</p>
                  </div>
                  {activeTech && (
                    <button
                      type="button"
                      className="observatory-hud__close"
                      onClick={() => setActiveTech(null)}
                      aria-label="Dismiss inspector"
                    >
                      ✕
                    </button>
                  )}
                </div>
              ) : (
                <div className="observatory-hud__idle">
                  <div className="observatory-hud__idle-beacon" aria-hidden="true"></div>
                  <div>
                    <strong>Interactive Architectural Constellation</strong>
                    <span>Hover or tap any celestial node to trace its data pipeline and inspect production specifications.</span>
                  </div>
                </div>
              )}

              {/* Status & Pipeline Legend */}
              <div className="observatory-legend">
                <div className="observatory-legend__item">
                  <span className="observatory-legend__dot is-gold" aria-hidden="true"></span>
                  <span>Tier 1: Core Daily Drivers</span>
                </div>
                <div className="observatory-legend__item">
                  <span className="observatory-legend__dot is-blue" aria-hidden="true"></span>
                  <span>Tier 2: Client &amp; Distributed APIs</span>
                </div>
                <div className="observatory-legend__item">
                  <span className="observatory-legend__dot is-emerald" aria-hidden="true"></span>
                  <span>Tier 3: CS Foundations &amp; DevOps</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ======================================================== */
          /*  CLASSIC BENTO GRID VIEW                                 */
          /* ======================================================== */
          <div className="bento is-in" id="bento">
            {/* Frontend Cell */}
            <div
              className={`bento__cell bento__cell--lg ${filter !== 'all' && filter !== 'frontend' ? 'is-dim' : ''}`}
              data-group="frontend"
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
              }}
            >
              <span className="bento__corner-mark" aria-hidden="true">+</span>
              <div className="bento__head-row">
                <div className="bento__icon-frame bento__icon-frame--blue">
                  <IconCode className="i" />
                </div>
                <div className="bento__head-meta">
                  <span className="bento__tag">Client-Side Architecture</span>
                  <h3 className="bento__title">{bentoSkills.frontend.title}</h3>
                </div>
                <span className="bento__count">{bentoSkills.frontend.skills.length} Technologies</span>
              </div>
              <div className="tech-matrix">
                {bentoSkills.frontend.skills.map((s, i) => (
                  <div key={i} className={`tech-card ${s.core ? 'is-core' : ''}`} style={{ '--k': i }}>
                    <div className="tech-card__icon">{renderTechIcon(s.name)}</div>
                    <span className="tech-card__name">{s.name}</span>
                    {s.core && (
                      <span className="tech-card__beacon" title="Core Daily Driver" aria-label="Core Daily Driver">
                        <span className="tech-card__ping"></span>
                        <span className="tech-card__dot"></span>
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Backend Cell */}
            <div
              className={`bento__cell bento__cell--lg ${filter !== 'all' && filter !== 'backend' ? 'is-dim' : ''}`}
              data-group="backend"
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
              }}
            >
              <span className="bento__corner-mark" aria-hidden="true">+</span>
              <div className="bento__head-row">
                <div className="bento__icon-frame bento__icon-frame--emerald">
                  <IconServer className="i" />
                </div>
                <div className="bento__head-meta">
                  <span className="bento__tag">Distributed &amp; REST APIs</span>
                  <h3 className="bento__title">{bentoSkills.backend.title}</h3>
                </div>
                <span className="bento__count">{bentoSkills.backend.skills.length} Technologies</span>
              </div>
              <div className="tech-matrix">
                {bentoSkills.backend.skills.map((s, i) => (
                  <div key={i} className={`tech-card ${s.core ? 'is-core' : ''}`} style={{ '--k': i }}>
                    <div className="tech-card__icon">{renderTechIcon(s.name)}</div>
                    <span className="tech-card__name">{s.name}</span>
                    {s.core && (
                      <span className="tech-card__beacon" title="Core Daily Driver" aria-label="Core Daily Driver">
                        <span className="tech-card__ping"></span>
                        <span className="tech-card__dot"></span>
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* CS Foundations */}
            <div
              className={`bento__cell ${filter !== 'all' && filter !== 'tools' ? 'is-dim' : ''}`}
              data-group="tools"
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
              }}
            >
              <span className="bento__corner-mark" aria-hidden="true">+</span>
              <div className="bento__head-row">
                <div className="bento__icon-frame bento__icon-frame--amber">
                  <IconCap className="i" />
                </div>
                <div className="bento__head-meta">
                  <span className="bento__tag">Algorithms &amp; Core</span>
                  <h3 className="bento__title">{bentoSkills.foundations.title}</h3>
                </div>
                <span className="bento__count">{bentoSkills.foundations.skills.length} Subjects</span>
              </div>
              <div className="tech-matrix">
                {bentoSkills.foundations.skills.map((s, i) => (
                  <div key={i} className={`tech-card ${s.core ? 'is-core' : ''}`} style={{ '--k': i }}>
                    <div className="tech-card__icon">{renderTechIcon(s.name)}</div>
                    <span className="tech-card__name">{s.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Workflow & DevOps */}
            <div
              className={`bento__cell ${filter !== 'all' && filter !== 'tools' ? 'is-dim' : ''}`}
              data-group="tools"
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
              }}
            >
              <span className="bento__corner-mark" aria-hidden="true">+</span>
              <div className="bento__head-row">
                <div className="bento__icon-frame bento__icon-frame--violet">
                  <IconShield className="i" />
                </div>
                <div className="bento__head-meta">
                  <span className="bento__tag">CI/CD &amp; Storage</span>
                  <h3 className="bento__title">{bentoSkills.workflow.title}</h3>
                </div>
                <span className="bento__count">{bentoSkills.workflow.skills.length} Tools</span>
              </div>
              <div className="tech-matrix">
                {bentoSkills.workflow.skills.map((s, i) => (
                  <div key={i} className={`tech-card ${s.core ? 'is-core' : ''}`} style={{ '--k': i }}>
                    <div className="tech-card__icon">{renderTechIcon(s.name)}</div>
                    <span className="tech-card__name">{s.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* High-Tech Status Bar */}
        <div className="bento__status-bar reveal is-in">
          <div className="bento__legend">
            <span className="bento__legend-item">
              <span className="tech-card__beacon is-static" aria-hidden="true">
                <span className="tech-card__dot"></span>
              </span>
              <span>Daily Production Driver (Primary Expertise)</span>
            </span>
            <span className="bento__legend-sep" aria-hidden="true">/</span>
            <span className="bento__legend-item">
              <span className="bento__legend-bullet" aria-hidden="true"></span>
              <span>Enterprise Modern Standards</span>
            </span>
          </div>
          <div className="bento__badge-pill">
            <span className="bento__badge-dot" aria-hidden="true"></span>
            <span>100% Type-Safe &amp; Scalable Architecture</span>
          </div>
        </div>
      </div>
    </section>
  );
};
