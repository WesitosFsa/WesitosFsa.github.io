import { useEffect, useRef, useState } from 'react'
import { MobileDrawer } from '../components/MobileDrawer'
import { ProjectCard } from '../components/ProjectCard'
import { SkillsPipeline } from '../components/SkillsPipeline'
import { Win98ExperienceDialog } from '../components/Win98ExperienceDialog'
import { educationProject, projects, type ProjectCategory } from '../data/projects'
import { certifications, skills } from '../data/skills'
import { translations, type Lang } from '../i18n/translations'

type FilterOption = 'all' | ProjectCategory

export function Home() {
  const [lang, setLang] = useState<Lang>('en')
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all')
  const [navVisible, setNavVisible] = useState(true)
  const [navScrolled, setNavScrolled] = useState(false)
  const lastScrollRef = useRef(0)

  const t = translations[lang]
  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'es' : 'en'))

  const navLinks = [
    { href: '#perfil', label: t.nav.about },
    { href: '#habilidades', label: t.nav.skills },
    { href: '#proyectoss', label: t.nav.projects },
    { href: '#experiencia', label: t.nav.experience },
    { href: '#certificaciones', label: t.nav.certifications },
  ]

  const filteredProjects =
    activeFilter === 'all' ? projects : projects.filter((p) => p.category === activeFilter)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  useEffect(() => {
    let lastY = lastScrollRef.current || window.scrollY || 0
    lastScrollRef.current = lastY
    let lastToggle = 0
    let touchStartY = 0
    const now = () => Date.now()

    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset || 0
      const delta = y - lastY
      setNavScrolled(y > 20)

      if (Math.abs(delta) < 8 || now() - lastToggle < 200) {
        lastY = y
        return
      }
      if (delta > 0 && y > 50) {
        setNavVisible(false)
        lastToggle = now()
      } else if (delta < 0) {
        setNavVisible(true)
        lastToggle = now()
      }
      lastY = y
    }

    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches?.[0]?.clientY ?? 0
    }

    const onTouchMove = (e: TouchEvent) => {
      const y = e.touches?.[0]?.clientY ?? 0
      const delta = touchStartY - y
      if (Math.abs(delta) < 8 || now() - lastToggle < 200) return
      if (delta > 0 && window.scrollY > 50) {
        setNavVisible(false)
        lastToggle = now()
      } else if (delta < 0) {
        setNavVisible(true)
        lastToggle = now()
      }
      touchStartY = y
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchmove', onTouchMove, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchmove', onTouchMove)
    }
  }, [])

  const whatsappUrl = `https://wa.me/+593962893787?text=${encodeURIComponent(t.footer.whatsappText)}`

  return (
    <div className="bg-[#07120E] text-[#EDF2EE] min-h-screen">
      {/* ==================== NAVBAR ==================== */}
      <header>
        <nav
          className={`fixed top-0 w-full z-50 transform transition-all duration-300 ${
            navVisible ? 'translate-y-0' : '-translate-y-full'
          } ${
            navScrolled
              ? 'bg-[#07120E]/90 backdrop-blur-md border-b border-[#1E352C]'
              : 'bg-transparent'
          }`}
        >
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center py-4">
              <a
                className="relative z-[10001] text-2xl font-bold tracking-tight flex items-center gap-2 text-[#EDF2EE]"
                href="#"
              >
                <img
                  src="/cubo.png"
                  width={28}
                  height={28}
                  className="inline-block align-top rounded"
                  alt=""
                />
                <span>
                  Wesitos<span className="text-[#10B981]">Dev</span>
                </span>
              </a>

              <div className="hidden md:flex items-center space-x-6 text-sm font-medium">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-[#9CB0A6] hover:text-[#EDF2EE] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}

                <button
                  type="button"
                  onClick={toggleLang}
                  aria-label="Toggle language"
                  className="px-3 py-1.5 rounded-full border border-[#1E352C] bg-[#0F211B] text-xs font-semibold tracking-wider text-[#EDF2EE] hover:border-[#10B981] transition cursor-pointer"
                >
                  {lang === 'en' ? 'EN | es' : 'ES | en'}
                </button>
              </div>

              <MobileDrawer navLinks={navLinks} lang={lang} onToggleLang={toggleLang} />
            </div>
          </div>
        </nav>

        <div
          aria-hidden="true"
          className={`w-full transition-[height] duration-300 ${navVisible ? 'h-16' : 'h-0'} md:h-16`}
        />
      </header>

      <main>
        {/* ==================== HERO / PERFIL ==================== */}
        <section id="perfil" className="pt-14 pb-20 min-h-[85vh] relative isolate flex items-center">
          <div className="absolute inset-0 bg-[url('/cotopaxi.png')] bg-cover bg-center -z-20 opacity-60 filter blur-[1.5px]" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#07120E]/30 via-[#07120E]/55 to-[#07120E] -z-10" />

          <div className="container mx-auto px-4 relative z-10">
            <div className="flex flex-wrap items-center">
              <div className="w-full md:w-3/4 p-4">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#0F211B] text-[#EDF2EE] border border-[#1E352C] mb-4">
                  <span className="inline-block w-2 h-2 rounded-full bg-[#10B981] mr-2 align-middle" />
                  {t.hero.badge}
                </span>

                <h1 className="text-4xl sm:text-5xl font-extrabold text-[#EDF2EE] tracking-tight">
                  {t.hero.greeting}
                </h1>
                <p className="text-base sm:text-lg text-[#9CB0A6] mt-4 leading-relaxed max-w-3xl">
                  {t.hero.summary}
                </p>

                <div className="flex flex-wrap mt-10 gap-y-6">
                  <div className="w-full md:w-1/2 pr-4">
                    <h2 className="text-lg font-bold text-[#EDF2EE] border-b border-[#1E352C] pb-2 mb-3">
                      {t.hero.detailsTitle}
                    </h2>
                    <ul className="space-y-1.5 text-sm sm:text-base text-[#9CB0A6]">
                      <li>
                        <span className="text-[#EDF2EE] font-semibold">{t.hero.countryLabel}:</span>{' '}
                        {t.hero.countryValue}
                      </li>
                      <li>
                        <span className="text-[#EDF2EE] font-semibold">
                          {t.hero.languagesLabel}:
                        </span>{' '}
                        {t.hero.languagesValue}
                      </li>
                      <li>
                        <span className="text-[#EDF2EE] font-semibold">{t.hero.phoneLabel}:</span>{' '}
                        +593 96 289 3787
                      </li>
                      <li>
                        <span className="text-[#EDF2EE] font-semibold">{t.hero.emailLabel}:</span>{' '}
                        mateogarzonfsa@gmail.com
                      </li>
                      <li>
                        <span className="text-[#EDF2EE] font-semibold">{t.hero.githubLabel}:</span>{' '}
                        <a
                          href="https://github.com/WesitosFsa"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#EDF2EE] underline decoration-[#10B981] underline-offset-4 hover:text-[#10B981] transition"
                        >
                          {t.hero.githubLinkText}
                        </a>
                      </li>
                    </ul>
                  </div>

                  <div className="w-full md:w-1/2">
                    <h2 className="text-lg font-bold text-[#EDF2EE] border-b border-[#1E352C] pb-2 mb-3">
                      {t.hero.moreInfoTitle}
                    </h2>
                    <div className="mt-4">
                      <a
                        href={lang === 'en' ? '/CV_MATEO_GARZON_EN.pdf' : '/CV_MATEO_GARZON_ES.pdf'}
                        download={
                          lang === 'en' ? 'CV_MATEO_GARZON_EN.pdf' : 'CV_MATEO_GARZON_ES.pdf'
                        }
                        className="group relative inline-flex items-center gap-3 overflow-hidden rounded-xl bg-[#10B981] text-[#07120E] py-3.5 px-6 font-bold shadow-[0_8px_20px_rgba(16,185,129,0.2)] hover:bg-[#34D399] hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(16,185,129,0.42)] active:translate-y-0 transition-all duration-300"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:translate-x-full transition-transform duration-700 ease-out"
                        />
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover:translate-y-0.5"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 4v11m0 0l-4-4m4 4l4-4M4 19h16"
                          />
                        </svg>
                        <span className="relative z-10 text-xs sm:text-sm uppercase tracking-wide">
                          {t.hero.downloadCv}
                        </span>
                        <span className="relative z-10 text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-[#07120E]/15 border border-[#07120E]/20">
                          {lang.toUpperCase()}
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Profile Card */}
              <div className="w-full md:w-1/4 p-4">
                <div className="relative w-60 mx-auto group">
                  <div className="w-full bg-[#0F211B]/90 border border-[#1E352C] group-hover:border-[#10B981]/50 rounded-2xl overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.45)] transition-colors duration-300">
                    <div className="p-4">
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[#9CB0A6] text-[11px] font-semibold uppercase tracking-wider">
                          {t.hero.cardRole}
                        </span>
                        <span className="w-2 h-2 rounded-full bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                      </div>

                      <div className="relative w-full aspect-[3/4] bg-[#07120E] rounded-xl overflow-hidden border border-[#1E352C]">
                        <img
                          src="/wesos.png"
                          className="w-full h-full object-cover object-top brightness-95 contrast-105 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                          alt="Mateo Garzón"
                        />
                        {/* Soft vignette so photo blends cleanly into dark editorial card */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07120E]/85 via-transparent to-[#07120E]/15"
                        />

                        {/* Sleek bottom glassmorphic social dock on hover (never covers face) */}
                        <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-center gap-2.5 py-2 px-3 rounded-xl bg-[#07120E]/80 backdrop-blur-md border border-white/10 opacity-0 translate-y-2 transition-all duration-300 ease-out group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0">
                          <a
                            href="https://www.linkedin.com/in/mateo-garzon-fsa"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/95 hover:bg-white hover:scale-110 transition-all shadow-sm"
                            aria-label="LinkedIn"
                          >
                            <img src="/linkedin.svg" alt="LinkedIn" className="w-4 h-4" />
                          </a>
                          <a
                            href="https://www.youtube.com/@WesitosDev"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-8 h-8 rounded-lg flex items-center justify-center bg-white/95 hover:bg-white hover:scale-110 transition-all shadow-sm"
                            aria-label="YouTube"
                          >
                            <img src="/youtube.svg" alt="YouTube" className="w-4 h-4" />
                          </a>
                          <a
                            href="https://github.com/WesitosFsa"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#0F211B] border border-white/20 hover:border-[#10B981] hover:scale-110 transition-all shadow-sm"
                            aria-label="GitHub"
                          >
                            <img src="/github.svg" alt="GitHub" className="w-4 h-4" />
                          </a>
                        </div>
                      </div>

                      <div className="text-center mt-3.5">
                        <p className="text-lg font-bold text-[#EDF2EE] tracking-tight">
                          Mateo Garzón
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== SKILLS ==================== */}
        <section id="habilidades" className="py-24 bg-[#07120E] border-t border-[#1E352C]/60">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#EDF2EE]">
                {t.skills.title}
              </h2>
              <p className="text-sm sm:text-base text-[#9CB0A6] mt-2">{t.skills.subtitle}</p>
            </div>

            <SkillsPipeline skills={skills} lang={lang} />
          </div>
        </section>

        {/* ==================== PROJECTS ==================== */}
        <section
          id="proyectoss"
          className="py-20 sm:py-28 bg-[#0A1813] border-t border-[#1E352C] w-full"
        >
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#EDF2EE]">
                {t.projects.title}
              </h2>
              <p className="text-sm sm:text-base text-[#9CB0A6] mt-2">{t.projects.subtitle}</p>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap justify-center gap-2.5 mt-8">
              {(['all', 'web', 'mobile', 'games'] as FilterOption[]).map((filter) => {
                const isActive = activeFilter === filter
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                      isActive
                        ? 'bg-[#10B981] text-[#07120E] border-[#10B981]'
                        : 'bg-[#0F211B] text-[#9CB0A6] border-[#1E352C] hover:border-[#10B981]'
                    }`}
                  >
                    {t.projects.filters[filter]}
                  </button>
                )
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.title}
                  title={project.title}
                  description={project.description[lang]}
                  imageUrl={project.imageUrl}
                  githubUrl={project.githubUrl}
                  pageUrl={project.pageUrl}
                  tags={project.tags}
                  visitLabel={t.projects.visitPage}
                  codeLabel={t.projects.viewCode}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ==================== EXPERIENCE & EDUCATION ==================== */}
        <section id="experiencia" className="bg-[#07120E] py-20 border-t border-[#1E352C]">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row md:justify-around md:space-x-8 gap-10">
              {/* Education */}
              <div className="w-full md:w-1/2">
                <h2 className="text-3xl font-bold text-center text-[#EDF2EE] mb-6 tracking-tight">
                  {t.experience.educationTitle}
                </h2>
                <div className="grid grid-cols-1 gap-6 p-6 rounded-2xl border border-[#1E352C] bg-[#0F211B] w-full max-w-2xl mx-auto">
                  <ProjectCard
                    title="Escuela Politécnica Nacional"
                    description=""
                    imageUrl={educationProject.imageUrl}
                    pageUrl={educationProject.pageUrl}
                    visitLabel={t.experience.visitUniversity}
                    variant="estudios"
                  />
                  <div className="text-center space-y-1">
                    <p className="text-[#EDF2EE] text-lg font-bold">
                      {t.experience.educationDegree}
                    </p>
                    <p className="text-sm text-[#9CB0A6]">{t.experience.educationSchool}</p>
                  </div>
                </div>
              </div>

              {/* Work Experience */}
              <div className="w-full md:w-1/2">
                <h2 className="text-3xl font-bold text-center text-[#EDF2EE] mb-6 tracking-tight">
                  {t.experience.workTitle}
                </h2>
                <Win98ExperienceDialog lang={lang} />
              </div>
            </div>
          </div>
        </section>

        {/* ==================== CERTIFICATIONS ==================== */}
        <section id="certificaciones" className="py-16 bg-[#0A1813] border-t border-[#1E352C]">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-[#EDF2EE] mb-8 tracking-tight">
              {t.experience.certificationsTitle}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto">
              {certifications.map((cert) => (
                <a
                  key={cert.title}
                  href="https://www.linkedin.com/in/mateo-garzon-fsa/details/certifications/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group p-5 rounded-xl bg-[#0F211B] border ${cert.cardBorderClass} transition flex flex-col justify-between gap-3 cursor-pointer`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-10 h-10 rounded-md overflow-hidden border shrink-0 flex items-center justify-center ${cert.logoBoxClass}`}
                    >
                      <img
                        src={cert.logo}
                        alt={cert.issuer}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#10B981] truncate">
                          {cert.issuer}
                        </p>
                        <span className="text-xs text-[#9CB0A6] group-hover:text-[#10B981] transition-colors shrink-0">
                          ↗
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-[#EDF2EE] group-hover:text-white mt-1">
                        {cert.title}
                      </h3>
                      {cert.credentialId && (
                        <p className="text-[11px] text-[#9CB0A6]/75 mt-1.5 font-mono truncate">
                          ID: {cert.credentialId}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs text-[#F59E0B] font-medium">{cert.date[lang]}</p>
                    <span className="text-[11px] text-[#9CB0A6]/70 group-hover:text-[#EDF2EE] transition-colors">
                      LinkedIn
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
        {/* ==================== THANK YOU CHARACTER & SOCIALS ==================== */}
        <section className="pt-12 pb-0 bg-[#07120E] border-t border-[#1E352C] overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
              {/* Left: Speech Bubble + Credit + Character */}
              <div className="flex flex-col items-start max-w-xs sm:max-w-sm">
                <div className="relative mb-3 ml-4 bg-[#0F211B] border border-[#10B981]/50 rounded-2xl px-4 py-3 shadow-[0_10px_25px_rgba(0,0,0,0.35)]">
                  <p className="text-sm sm:text-base font-bold text-[#EDF2EE]">
                    {t.footer.thanksBubble}
                  </p>
                  <p className="text-xs text-[#9CB0A6] mt-0.5">{t.footer.thanksSub}</p>
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-2 left-8 w-3.5 h-3.5 bg-[#0F211B] border-r border-b border-[#10B981]/50 rotate-45"
                  />
                </div>

                <a
                  href="https://www.instagram.com/yuverly_hidokun/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-6 mb-1.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#0F211B]/90 border border-[#1E352C] hover:border-[#10B981]/70 text-[11px] font-medium text-[#9CB0A6] hover:text-[#EDF2EE] transition-colors"
                >
                  <span>{t.footer.artCredit}</span>
                  <span className="text-[#10B981] font-semibold">@yuverly_hidokun</span>
                </a>

                <img
                  src="/wesos2.png"
                  alt="Wesitos character render by @yuverly_hidokun"
                  className="w-44 sm:w-52 h-auto object-contain select-none drop-shadow-[0_10px_24px_rgba(0,0,0,0.65)]"
                />
              </div>

              {/* Center: Social Links (LinkedIn, GitHub, YouTube) */}
              <div className="w-full lg:w-auto lg:flex-1 max-w-xl pb-6 lg:pb-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#EDF2EE] tracking-tight text-center lg:text-left">
                  {t.footer.connectTitle}
                </h2>
                <p className="text-sm text-[#9CB0A6] mt-1 mb-5 text-center lg:text-left">
                  {t.footer.connectSub}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <a
                    href="https://www.linkedin.com/in/mateo-garzon-fsa"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 p-4 rounded-xl bg-[#0F211B] border border-[#1E352C] hover:border-[#0A66C2]/80 transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center shrink-0">
                      <img src="/linkedin.svg" alt="LinkedIn" className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-[#EDF2EE] group-hover:text-white">
                        LinkedIn
                      </p>
                      <p className="text-[11px] text-[#9CB0A6] truncate">mateo-garzon-fsa</p>
                    </div>
                    <span className="text-xs text-[#9CB0A6] group-hover:text-[#38BDF8] transition-colors">
                      ↗
                    </span>
                  </a>

                  <a
                    href="https://github.com/WesitosFsa"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 p-4 rounded-xl bg-[#0F211B] border border-[#1E352C] hover:border-[#10B981]/80 transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#07120E] border border-white/15 flex items-center justify-center shrink-0">
                      <img src="/github.svg" alt="GitHub" className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-[#EDF2EE] group-hover:text-white">
                        GitHub
                      </p>
                      <p className="text-[11px] text-[#9CB0A6] truncate">@WesitosFsa</p>
                    </div>
                    <span className="text-xs text-[#9CB0A6] group-hover:text-[#10B981] transition-colors">
                      ↗
                    </span>
                  </a>

                  <a
                    href="https://www.youtube.com/@WesitosDev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 p-4 rounded-xl bg-[#0F211B] border border-[#1E352C] hover:border-[#EF4444]/80 transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center shrink-0">
                      <img src="/youtube.svg" alt="YouTube" className="w-5 h-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-[#EDF2EE] group-hover:text-white">
                        YouTube
                      </p>
                      <p className="text-[11px] text-[#9CB0A6] truncate">@WesitosDev</p>
                    </div>
                    <span className="text-xs text-[#9CB0A6] group-hover:text-[#EF4444] transition-colors">
                      ↗
                    </span>
                  </a>
                </div>
              </div>

              {/* Right: Speech Bubble + Credit + Character wesos3 */}
              <div className="flex flex-col items-end self-end max-w-xs sm:max-w-sm">
                <div className="relative mb-3 mr-4 bg-[#0F211B] border border-[#10B981]/50 rounded-2xl px-4 py-3 shadow-[0_10px_25px_rgba(0,0,0,0.35)]">
                  <p className="text-sm sm:text-base font-bold text-[#EDF2EE]">
                    {t.footer.followBubble}
                  </p>
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-2 right-8 w-3.5 h-3.5 bg-[#0F211B] border-r border-b border-[#10B981]/50 rotate-45"
                  />
                </div>

                <a
                  href="https://www.instagram.com/yuverly_hidokun/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mr-6 mb-1.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#0F211B]/90 border border-[#1E352C] hover:border-[#10B981]/70 text-[11px] font-medium text-[#9CB0A6] hover:text-[#EDF2EE] transition-colors"
                >
                  <span>{t.footer.artCredit}</span>
                  <span className="text-[#10B981] font-semibold">@yuverly_hidokun</span>
                </a>

                <img
                  src="/wesos3.png"
                  alt="Wesitos character render by @yuverly_hidokun"
                  className="w-44 sm:w-52 h-auto object-contain select-none drop-shadow-[0_10px_24px_rgba(0,0,0,0.65)]"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ==================== FOOTER ==================== */}
      <footer className="bg-[#040A08] text-[#EDF2EE] py-8 border-t border-[#1E352C]">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-center md:text-left text-[#9CB0A6]">
            © {new Date().getFullYear()} {t.footer.rights}
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#proyectoss" className="hover:text-[#10B981] transition duration-200">
              {t.nav.projects}
            </a>
            <a href="#perfil" className="hover:text-[#10B981] transition duration-200">
              {t.nav.about}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#10B981] transition duration-200"
            >
              {t.footer.contact}
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
