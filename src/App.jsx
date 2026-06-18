import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  BadgeCheck,
  BrainCircuit,
  Contact,
  Mail,
  Menu,
  MousePointer2,
  Palette,
  Phone,
  Play,
  Sparkles,
} from 'lucide-react'
import { portfolioContent } from './content.js'

const strengthIcons = [BrainCircuit, Palette, MousePointer2, Sparkles, BadgeCheck, Contact]
const heroVideoSrc = `${import.meta.env.BASE_URL}assets/hero-background.mp4`

const copyByLanguage = {
  zh: {
    header: {
      homeAriaLabel: '张昊天首页',
      navAriaLabel: '主导航',
      contact: '联系',
      menuAriaLabel: '打开菜单',
      languageSwitch: {
        ariaLabel: '语言切换',
        zh: '中',
        en: 'EN',
      },
      navItems: [
        { id: 'hero', label: '首页' },
        { id: 'experience', label: '关于' },
        { id: 'projects', label: '作品' },
        { id: 'strengths', label: '优势' },
      ],
    },
    hero: {
      kicker: ['作品集 2026', '山东 / 中国'],
      headline: '视觉 AI',
      headlineLine: '品牌设计师',
      primaryAction: '查看作品',
      secondaryAction: '联系我',
      infoAriaLabel: '个人定位',
      sideAriaLabel: '首屏进度',
      socialsAriaLabel: '快捷链接',
      metricsAriaLabel: '项目数据',
      socials: {
        email: '邮箱',
        website: '网站',
      },
    },
    person: {
      name: '张昊天',
      title: '视觉设计师 / AI设计师 / 品牌设计师',
      location: '山东',
      profileAlt: '张昊天头像',
      intro:
        '我关注视觉系统、AI辅助创意与品牌表达之间的连接。拥有网站设计、网页开发基础、Photoshop与多种办公软件使用经验，也经历过工程学习、服役训练、无人机执照培训和团队协作项目，擅长把复杂信息整理成清晰、有秩序的视觉表达。',
    },
    experience: {
      eyebrow: '个人经历',
      heading: '在秩序、技术和视觉之间建立表达。',
      contactAriaLabel: '联系方式',
      timelineAriaLabel: '个人经历',
    },
    projectsSection: {
      eyebrow: '精选项目',
      heading: '从品牌实验、网页实践到影像策划，沉淀可持续扩展的作品线索。',
      openProject: '打开',
      altSuffix: '作品图',
    },
    strengthsSection: {
      eyebrow: '个人优势',
      heading: '能够把创意、工具和执行节奏收拢到同一个系统里。',
    },
    contactSection: {
      eyebrow: '可承接视觉识别、AI设计和网页作品集项目。',
      heading: '让下一个项目，从一个清晰的视觉方向开始。',
    },
    stats: [
      { value: '04+', label: '数字与设计学习经历' },
      { value: '02', label: '年高强度团队训练' },
      { value: '01', label: '个人电商网站实践' },
      { value: 'CAAC', label: '无人机驾驶证执照' },
    ],
    timeline: [
      {
        period: '2019.09 - 2022.06',
        title: '移动互联应用技术',
        detail: '学习网站开发与管理、HTML网页设计、Java语言、计算机应用等课程。',
      },
      {
        period: '2022.09 - 2024.09',
        title: '参军入伍',
        detail: '获得“四有优秀军人”荣誉，强化纪律性、抗压能力和团队协同。',
      },
      {
        period: '2024.10 - 2024.12',
        title: '无人机与职业技能训练',
        detail: '取得中国民用航空局无人机驾驶证，并在济宁市退役军人职业技能竞赛获三等奖。',
      },
      {
        period: '2025.09 - 至今',
        title: '网站合作与个人电商实践',
        detail: '与同学合作制作网站，并完成个人电子商务型网站项目。',
      },
    ],
    projects: [
      {
        title: 'AI品牌视觉实验',
        category: 'AI设计 / 品牌系统',
        description: '以AI生成流程辅助视觉发散，建立从关键词、视觉情绪到品牌画面的快速验证路径。',
      },
      {
        title: '个人电商网站',
        category: '网页设计 / 电商',
        description: '围绕商品展示、页面层级与转化路径进行网页设计与前端实践。',
      },
      {
        title: '无人机影像视觉策划',
        category: '航拍视觉 / 内容',
        description: '结合无人机执照训练经验，探索空中影像、场景规划与品牌内容表达。',
      },
      {
        title: '网页设计课程作品',
        category: 'HTML / 视觉版式',
        description: '基于HTML网页设计与网站开发课程，沉淀界面排版、信息组织和交互基础。',
      },
    ],
    strengths: [
      {
        title: 'AI辅助创意',
        description: '能用AI工具进行概念发散、视觉方向探索和快速方案迭代。',
      },
      {
        title: '品牌视觉系统',
        description: '关注标识、色彩、版式、材质感与品牌叙事之间的一致性。',
      },
      {
        title: '网页设计理解',
        description: '具备HTML、网站开发与管理基础，能从实现角度理解页面结构。',
      },
      {
        title: '图像与软件能力',
        description: '熟悉Photoshop、Office等常用工具，能完成视觉整理与内容呈现。',
      },
      {
        title: '跨学科视角',
        description: '电气工程、移动互联、无人机训练背景让设计判断更重视结构和执行。',
      },
      {
        title: '稳定协作',
        description: '服役经历带来纪律性、抗压能力和对团队目标的稳定投入。',
      },
    ],
  },
  en: {
    header: {
      homeAriaLabel: 'Zhang Haotian homepage',
      navAriaLabel: 'Primary navigation',
      contact: 'Contact',
      menuAriaLabel: 'Open menu',
      languageSwitch: {
        ariaLabel: 'Language switch',
        zh: '中',
        en: 'EN',
      },
      navItems: [
        { id: 'hero', label: 'HOME' },
        { id: 'experience', label: 'ABOUT' },
        { id: 'projects', label: 'GALLERY' },
        { id: 'strengths', label: 'FEATURES' },
      ],
    },
    hero: {
      kicker: ['Portfolio 2026', 'Shandong / China'],
      headline: 'Visual AI',
      headlineLine: 'Brand Designer',
      primaryAction: 'View Works',
      secondaryAction: 'Contact Me',
      infoAriaLabel: 'Personal positioning',
      sideAriaLabel: 'Hero progress',
      socialsAriaLabel: 'Quick links',
      metricsAriaLabel: 'Project metrics',
      socials: {
        email: 'EMAIL',
        website: 'WEBSITE',
      },
    },
    person: {
      name: 'Zhang Haotian',
      title: 'Visual Designer / AI Designer / Brand Designer',
      location: 'Shandong',
      profileAlt: 'Portrait of Zhang Haotian',
      intro:
        'I focus on the connection between visual systems, AI-assisted creativity and brand expression. My background spans website design, basic front-end development, Photoshop and office software, as well as engineering study, military training, drone certification and team projects. I am good at turning complex information into clear, orderly visual communication.',
    },
    experience: {
      eyebrow: 'Profile',
      heading: 'Building expression between order, technology and visual systems.',
      contactAriaLabel: 'Contact information',
      timelineAriaLabel: 'Personal experience',
    },
    projectsSection: {
      eyebrow: 'Selected Works',
      heading: 'From brand experiments and web practice to visual content planning, each project extends a clearer design direction.',
      openProject: 'Open',
      altSuffix: 'work image',
    },
    strengthsSection: {
      eyebrow: 'Capabilities',
      heading: 'Bringing ideas, tools and execution rhythm into one working system.',
    },
    contactSection: {
      eyebrow: 'Available for visual identity, AI design and web portfolio work.',
      heading: 'Let the next project begin with a clear visual direction.',
    },
    stats: [
      { value: '04+', label: 'Years of digital and design study' },
      { value: '02', label: 'Years of intensive team training' },
      { value: '01', label: 'Personal e-commerce website practice' },
      { value: 'CAAC', label: 'Drone pilot certificate' },
    ],
    timeline: [
      {
        period: '2019.09 - 2022.06',
        title: 'Mobile Internet Application Technology',
        detail: 'Studied website development and management, HTML page design, Java, computer applications and related courses.',
      },
      {
        period: '2022.09 - 2024.09',
        title: 'Military Service',
        detail: 'Received the honor of “Four Haves Excellent Soldier” and strengthened discipline, resilience and teamwork.',
      },
      {
        period: '2024.10 - 2024.12',
        title: 'Drone and Vocational Skills Training',
        detail: 'Earned a CAAC drone pilot certificate and won third prize in a vocational skills competition for veterans in Jining.',
      },
      {
        period: '2025.09 - Present',
        title: 'Website Collaboration and E-Commerce Practice',
        detail: 'Collaborated with classmates on website production and completed a personal e-commerce website project.',
      },
    ],
    projects: [
      {
        title: 'AI Brand Visual Experiment',
        category: 'AI Design / Brand System',
        description: 'Using AI generation workflows to expand visual directions and quickly validate keywords, moods and brand scenes.',
      },
      {
        title: 'Personal E-Commerce Website',
        category: 'Web Design / E-Commerce',
        description: 'A web design and front-end practice project focused on product display, page hierarchy and conversion paths.',
      },
      {
        title: 'Drone Visual Content Planning',
        category: 'Aerial Vision / Content',
        description: 'Exploring aerial imagery, scene planning and brand content expression through drone certification experience.',
      },
      {
        title: 'Web Design Course Work',
        category: 'HTML / Visual Layout',
        description: 'Course-based HTML and website development work covering layout, information structure and interaction fundamentals.',
      },
    ],
    strengths: [
      {
        title: 'AI-Assisted Ideation',
        description: 'Uses AI tools for concept expansion, visual direction exploration and fast creative iteration.',
      },
      {
        title: 'Brand Visual Systems',
        description: 'Works across marks, color, layout, material feeling and brand narrative consistency.',
      },
      {
        title: 'Web Design Literacy',
        description: 'Understands HTML, website development and page structure from both design and implementation angles.',
      },
      {
        title: 'Image and Software Skills',
        description: 'Experienced with Photoshop, Office and common tools for visual organization and content presentation.',
      },
      {
        title: 'Cross-Disciplinary View',
        description: 'Engineering, mobile internet and drone training backgrounds make design decisions more structured and executable.',
      },
      {
        title: 'Stable Collaboration',
        description: 'Military experience brings discipline, pressure resistance and steady commitment to team goals.',
      },
    ],
  },
}

function getInitialLanguage() {
  if (typeof window === 'undefined') {
    return 'zh'
  }

  return window.localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'zh'
}

function HeroVideo() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas.getContext('2d', { alpha: false })
    let frameId = 0

    const resize = () => {
      const ratio = window.devicePixelRatio || 1
      canvas.width = Math.floor(window.innerWidth * ratio)
      canvas.height = Math.floor(window.innerHeight * ratio)
      context.setTransform(ratio, 0, 0, ratio, 0, 0)
    }

    const draw = (time = 0) => {
      const width = window.innerWidth
      const height = window.innerHeight
      context.fillStyle = '#050606'
      context.fillRect(0, 0, width, height)

      const gradient = context.createRadialGradient(
        width * 0.62,
        height * 0.38,
        40,
        width * 0.62,
        height * 0.38,
        Math.max(width, height) * 0.72,
      )
      gradient.addColorStop(0, 'rgba(122, 226, 210, 0.24)')
      gradient.addColorStop(0.38, 'rgba(163, 112, 70, 0.12)')
      gradient.addColorStop(1, 'rgba(5, 6, 6, 0)')
      context.fillStyle = gradient
      context.fillRect(0, 0, width, height)

      context.save()
      context.translate(width * 0.68, height * 0.44)
      context.rotate(time * 0.00008)
      for (let i = 0; i < 9; i += 1) {
        context.strokeStyle = `rgba(141, 232, 214, ${0.035 + i * 0.008})`
        context.lineWidth = 1
        const size = 190 + i * 78 + Math.sin(time * 0.0005 + i) * 16
        context.strokeRect(-size / 2, -size / 2, size, size)
      }
      context.restore()

      context.strokeStyle = 'rgba(244, 241, 231, 0.06)'
      context.lineWidth = 1
      const grid = 72
      const offset = (time * 0.018) % grid
      for (let x = -grid + offset; x < width + grid; x += grid) {
        context.beginPath()
        context.moveTo(x, 0)
        context.lineTo(x + height * 0.2, height)
        context.stroke()
      }
      for (let y = -grid + offset; y < height + grid; y += grid) {
        context.beginPath()
        context.moveTo(0, y)
        context.lineTo(width, y - width * 0.08)
        context.stroke()
      }

      for (let i = 0; i < 38; i += 1) {
        const x = (Math.sin(time * 0.00013 + i * 12.4) * 0.5 + 0.5) * width
        const y = (Math.cos(time * 0.00016 + i * 7.9) * 0.5 + 0.5) * height
        context.fillStyle = i % 3 === 0 ? 'rgba(212, 173, 108, 0.38)' : 'rgba(141, 232, 214, 0.3)'
        context.beginPath()
        context.arc(x, y, 1.4 + (i % 5) * 0.45, 0, Math.PI * 2)
        context.fill()
      }

      const scanY = ((time * 0.025) % (height + 260)) - 130
      const scan = context.createLinearGradient(0, scanY - 90, 0, scanY + 90)
      scan.addColorStop(0, 'rgba(141, 232, 214, 0)')
      scan.addColorStop(0.5, 'rgba(141, 232, 214, 0.11)')
      scan.addColorStop(1, 'rgba(141, 232, 214, 0)')
      context.fillStyle = scan
      context.fillRect(0, scanY - 90, width, 180)

      frameId = window.requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener('resize', resize)

    return () => {
      window.cancelAnimationFrame(frameId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <>
      <canvas className="hero-video-canvas" ref={canvasRef} aria-hidden="true" />
      <video
        className="hero-video"
        muted
        playsInline
        autoPlay
        loop
        preload="auto"
        disablePictureInPicture
        aria-hidden="true"
      >
        <source src={heroVideoSrc} type="video/mp4" />
      </video>
    </>
  )
}

function LanguageSwitch({ language, onLanguageChange, labels }) {
  const options = [
    { id: 'zh', label: labels.zh },
    { id: 'en', label: labels.en },
  ]

  return (
    <div className="language-switch" role="group" aria-label={labels.ariaLabel}>
      {options.map((option) => (
        <button
          className={language === option.id ? 'is-active' : undefined}
          type="button"
          key={option.id}
          aria-pressed={language === option.id}
          onClick={() => onLanguageChange(option.id)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

function Header({ isFloating, language, onLanguageChange, copy }) {
  return (
    <header className={isFloating ? 'site-header is-floating' : 'site-header'}>
      <a className="brand-mark" href="#hero" aria-label={copy.homeAriaLabel}>
        ZHT.
      </a>
      <nav className="nav-links" aria-label={copy.navAriaLabel}>
        {copy.navItems.map((item) => (
          <a key={item.id} href={`#${item.id}`}>
            {item.label}
          </a>
        ))}
      </nav>
      <div className="header-tools">
        <LanguageSwitch language={language} onLanguageChange={onLanguageChange} labels={copy.languageSwitch} />
        <a className="header-contact" href={`mailto:${portfolioContent.contact.email}`}>
          <Mail size={16} aria-hidden="true" />
          <span>{copy.contact}</span>
        </a>
        <button className="menu-toggle" type="button" aria-label={copy.menuAriaLabel}>
          <Menu size={22} aria-hidden="true" />
        </button>
      </div>
    </header>
  )
}

function Hero({ copy, language, onLanguageChange }) {
  const { hero, header, person, stats } = copy
  const [isHeaderFloating, setIsHeaderFloating] = useState(false)

  useEffect(() => {
    const updateHeaderState = () => {
      setIsHeaderFloating(window.scrollY >= window.innerHeight - 90)
    }

    updateHeaderState()
    window.addEventListener('scroll', updateHeaderState, { passive: true })
    window.addEventListener('resize', updateHeaderState)

    return () => {
      window.removeEventListener('scroll', updateHeaderState)
      window.removeEventListener('resize', updateHeaderState)
    }
  }, [])

  return (
    <section className="hero-section" id="hero">
      <div className="hero-frame">
        <HeroVideo />
        <div className="hero-overlay" />
        <Header isFloating={isHeaderFloating} language={language} onLanguageChange={onLanguageChange} copy={header} />
        <div className="hero-content">
          <div className="hero-copy">
            <div className="hero-kicker">
              {hero.kicker.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <h1>
              {hero.headline}
              <span>{hero.headlineLine}</span>
            </h1>
            <p>
              <strong>{person.name}</strong>
              {person.title}
            </p>
            <div className="hero-actions">
              <a className="primary-action" href="#projects">
                <span className="play-icon">
                  <Play size={20} fill="currentColor" aria-hidden="true" />
                </span>
                <span>{hero.primaryAction}</span>
              </a>
              <a className="secondary-action" href={`mailto:${portfolioContent.contact.email}`}>
                <Mail size={18} aria-hidden="true" />
                <span>{hero.secondaryAction}</span>
              </a>
            </div>
          </div>
        </div>

        <aside className="hero-info-card" aria-label={hero.infoAriaLabel}>
          <h2>{person.name}</h2>
          <p>{person.intro}</p>
        </aside>

        <aside className="hero-side-rail" aria-label={hero.sideAriaLabel}>
          <span>01</span>
          <i aria-hidden="true" />
          <span>05</span>
        </aside>

        <div className="hero-socials" aria-label={hero.socialsAriaLabel}>
          <a href={`mailto:${portfolioContent.contact.email}`}>{hero.socials.email}</a>
          <a href={portfolioContent.contact.site} target="_blank" rel="noreferrer">
            {hero.socials.website}
          </a>
        </div>

        <div className="hero-metrics" aria-label={hero.metricsAriaLabel}>
          {stats.slice(0, 3).map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Experience({ copy }) {
  const { person, experience, stats, timeline } = copy
  const { contact } = portfolioContent

  return (
    <section className="section experience-section" id="experience">
      <div className="section-heading">
        <span>{experience.eyebrow}</span>
        <h2>{experience.heading}</h2>
      </div>
      <div className="experience-layout">
        <figure className="portrait-frame">
          <img src={portfolioContent.person.profileImage} alt={person.profileAlt} />
          <figcaption>
            <span>{person.name}</span>
            <small>{person.location}</small>
          </figcaption>
        </figure>

        <div className="profile-copy">
          <p>{person.intro}</p>
          <div className="contact-strip" aria-label={experience.contactAriaLabel}>
            <a href={`tel:${contact.phone}`}>
              <Phone size={18} aria-hidden="true" />
              <span>{contact.phone}</span>
            </a>
            <a href={`mailto:${contact.email}`}>
              <Mail size={18} aria-hidden="true" />
              <span>{contact.email}</span>
            </a>
          </div>
          <div className="stat-grid">
            {stats.map((stat) => (
              <div className="stat-item" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="timeline" aria-label={experience.timelineAriaLabel}>
          {timeline.map((item) => (
            <article key={`${item.period}-${item.title}`}>
              <time>{item.period}</time>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects({ copy }) {
  const { projects, projectsSection } = copy

  return (
    <section className="section projects-section" id="projects">
      <div className="section-heading wide-heading">
        <span>{projectsSection.eyebrow}</span>
        <h2>{projectsSection.heading}</h2>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => {
          const projectAsset = portfolioContent.projects[index]

          return (
            <article className={`project-card project-card-${index + 1}`} key={project.title}>
              <div className="project-image-wrap">
                <img src={projectAsset.image} alt={`${project.title}${projectsSection.altSuffix}`} />
              </div>
              <div className="project-info">
                <span>{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                {projectAsset.link ? (
                  <a
                    href={projectAsset.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${projectsSection.openProject}${project.title}`}
                  >
                    <ArrowUpRight size={20} aria-hidden="true" />
                  </a>
                ) : (
                  <span className="project-index">{String(index + 1).padStart(2, '0')}</span>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function Strengths({ copy }) {
  const { strengths, strengthsSection } = copy

  return (
    <section className="section strengths-section" id="strengths">
      <div className="section-heading">
        <span>{strengthsSection.eyebrow}</span>
        <h2>{strengthsSection.heading}</h2>
      </div>
      <div className="strength-grid">
        {strengths.map((strength, index) => {
          const Icon = strengthIcons[index % strengthIcons.length]
          return (
            <article className="strength-card" key={strength.title}>
              <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
              <h3>{strength.title}</h3>
              <p>{strength.description}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}

function ContactSection({ copy }) {
  const { person, contactSection } = copy
  const { contact } = portfolioContent

  return (
    <section className="contact-section" id="contact">
      <div className="contact-content">
        <span>{contactSection.eyebrow}</span>
        <h2>{contactSection.heading}</h2>
        <div className="contact-actions">
          <a href={`mailto:${contact.email}`}>
            <Mail size={22} aria-hidden="true" />
            <span>{contact.email}</span>
          </a>
          <a href={`tel:${contact.phone}`}>
            <Phone size={22} aria-hidden="true" />
            <span>{contact.phone}</span>
          </a>
        </div>
        <footer>
          <span>{person.name}</span>
          <span>{person.title}</span>
        </footer>
      </div>
    </section>
  )
}

export default function App() {
  const [language, setLanguage] = useState(getInitialLanguage)
  const copy = copyByLanguage[language]

  useEffect(() => {
    window.localStorage.setItem('portfolio-language', language)
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en'
  }, [language])

  return (
    <main lang={language === 'zh' ? 'zh-CN' : 'en'}>
      <Hero copy={copy} language={language} onLanguageChange={setLanguage} />
      <Experience copy={copy} />
      <Projects copy={copy} />
      <Strengths copy={copy} />
      <ContactSection copy={copy} />
    </main>
  )
}
