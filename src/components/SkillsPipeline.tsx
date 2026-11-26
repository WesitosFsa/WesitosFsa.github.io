import type { SkillItem } from '../data/skills'
import type { Lang } from '../i18n/translations'

interface SkillsPipelineProps {
  skills: SkillItem[]
  lang: Lang
}

interface BrandLogo {
  name: string
  slug?: string
  custom?: 'aws' | 'windows'
}

const brandLogos: Record<string, BrandLogo[]> = {
  'JS / TS / React': [
    { name: 'JavaScript', slug: 'javascript' },
    { name: 'TypeScript', slug: 'typescript' },
    { name: 'React', slug: 'react' },
  ],
  'Spring Boot / Node / NestJS / PHP': [
    { name: 'Spring Boot', slug: 'springboot' },
    { name: 'Node.js', slug: 'nodedotjs' },
    { name: 'NestJS', slug: 'nestjs' },
    { name: 'PHP', slug: 'php' },
  ],
  'Flutter & Ionic (Mobile / AR)': [
    { name: 'Flutter', slug: 'flutter' },
    { name: 'Ionic', slug: 'ionic' },
  ],
  'MySQL, MongoDB, SQLite & Supabase': [
    { name: 'MySQL', slug: 'mysql' },
    { name: 'MongoDB', slug: 'mongodb' },
    { name: 'SQLite', slug: 'sqlite' },
    { name: 'Supabase', slug: 'supabase' },
  ],
  'AWS, Docker & CI/CD': [
    { name: 'AWS', custom: 'aws' },
    { name: 'Docker', slug: 'docker' },
    { name: 'GitHub Actions', slug: 'githubactions' },
  ],
  'Linux, Windows Server & Monitoring': [
    { name: 'Linux', slug: 'linux' },
    { name: 'Windows Server', custom: 'windows' },
    { name: 'Grafana', slug: 'grafana' },
    { name: 'Prometheus', slug: 'prometheus' },
  ],
  'Java, Python, Kotlin & C++': [
    { name: 'Java', slug: 'openjdk' },
    { name: 'Python', slug: 'python' },
    { name: 'Kotlin', slug: 'kotlin' },
    { name: 'C++', slug: 'cplusplus' },
  ],
  'Git & Agile / TDD': [
    { name: 'Git', slug: 'git' },
    { name: 'GitHub', slug: 'github' },
  ],
  'Godot Engine (GDScript)': [{ name: 'Godot Engine', slug: 'godotengine' }],
}

function LogoIcon({ logo }: { logo: BrandLogo }) {
  if (logo.custom === 'windows') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-label={logo.name}
        className="w-6 h-6 text-[#CBD5E1]"
      >
        <path d="M2 3.5L10.5 2.3V11.2H2V3.5ZM11.8 2.1L22 0.7V11.2H11.8V2.1ZM2 12.5H10.5V21.5L2 20.3V12.5ZM11.8 12.5H22V23L11.8 21.6V12.5Z" />
      </svg>
    )
  }

  if (logo.custom === 'aws') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-label={logo.name}
        className="w-7 h-7 text-[#CBD5E1]"
      >
        <path d="M6.8 13.3c0 .4 0 .7.1.9.1.2.2.5.4.7.1.1.1.2.1.3 0 .1-.1.2-.2.3l-.7.5c-.1.1-.2.1-.3.1-.1 0-.2-.1-.3-.2-.2-.2-.3-.4-.4-.6-.1-.2-.2-.4-.3-.7-.8.9-1.7 1.4-2.9 1.4-.8 0-1.5-.2-2-.7-.5-.5-.7-1.1-.7-1.9 0-.8.3-1.5.9-2 .6-.5 1.4-.7 2.4-.7.3 0 .7 0 1 .1.4.1.7.1 1.1.2v-.7c0-.7-.2-1.2-.5-1.5-.3-.3-.8-.5-1.6-.5-.4 0-.7 0-1.1.1-.4.1-.7.2-1 .4-.2.1-.3.1-.4.2h-.2c-.1 0-.2-.1-.2-.3v-.5c0-.2 0-.3.1-.4.1-.1.2-.2.3-.3.3-.2.7-.3 1.2-.4.5-.1 1-.2 1.6-.2 1.2 0 2.1.3 2.7.8.6.6.9 1.4.9 2.5v3.3zm-3.6 1.2c.3 0 .7-.1 1-.2.4-.1.7-.4.9-.7.2-.2.3-.4.3-.7.1-.2.1-.5.1-.9v-.4c-.3-.1-.6-.1-.9-.2-.3 0-.6-.1-.9-.1-.7 0-1.2.1-1.5.4-.3.3-.5.6-.5 1.1 0 .5.1.8.4 1.1.2.4.6.6 1.1.6zm7.4 1.2c-.2 0-.3 0-.4-.1-.1-.1-.2-.2-.2-.4l-2.3-7.6c-.1-.2-.1-.3-.1-.4 0-.2.1-.3.3-.3h1.1c.2 0 .3 0 .4.1.1.1.2.2.2.4l1.6 6.4 1.5-6.4c0-.2.1-.3.2-.4.1-.1.2-.1.4-.1h.9c.2 0 .3 0 .4.1.1.1.2.2.2.4l1.5 6.5 1.7-6.5c.1-.2.1-.3.2-.4.1-.1.2-.1.4-.1h1c.2 0 .3.1.3.3v.2l-.1.2-2.4 7.6c-.1.2-.1.3-.2.4-.1.1-.2.1-.4.1h-1c-.2 0-.3 0-.4-.1-.1-.1-.2-.2-.2-.4l-1.5-6.3-1.5 6.3c0 .2-.1.3-.2.4-.1.1-.2.1-.4.1h-.9zm9.5.3c-.5 0-1-.1-1.5-.2-.5-.1-.9-.3-1.2-.4-.2-.1-.3-.2-.3-.3-.1-.1-.1-.2-.1-.3v-.5c0-.2.1-.3.2-.3h.2l.3.1c.4.2.8.3 1.2.4.4.1.8.1 1.2.1.6 0 1.1-.1 1.5-.3.3-.2.5-.5.5-.9 0-.3-.1-.5-.3-.7-.2-.2-.5-.4-1.1-.5l-1.5-.5c-.8-.2-1.3-.6-1.7-1-.3-.4-.5-.9-.5-1.5 0-.4.1-.8.3-1.1.2-.3.5-.6.8-.8.3-.2.7-.4 1.1-.5.4-.1.9-.2 1.3-.2h.7l.7.1c.2.1.4.1.6.2.2.1.3.1.4.2.2.1.3.2.3.3.1.1.1.2.1.4v.5c0 .2-.1.3-.2.3-.1 0-.2 0-.4-.1-.6-.3-1.2-.4-1.9-.4-.6 0-1 .1-1.3.3-.3.2-.5.5-.5.8 0 .3.1.5.3.7.2.2.6.4 1.2.6l1.5.5c.7.2 1.3.6 1.6 1 .3.4.5.9.5 1.4 0 .4-.1.8-.3 1.2-.2.3-.5.6-.8.9-.4.2-.8.4-1.2.5-.5 0-1 .1-1.5.1z" />
        <path d="M21.3 18.6c-2.6 1.9-6.3 2.9-9.5 2.9-4.5 0-8.6-1.7-11.7-4.5-.2-.2 0-.5.3-.3 3.3 1.9 7.4 3.1 11.7 3.1 2.9 0 6-.6 8.9-1.8.4-.2.8.3.3.6z" />
        <path d="M22.4 17.4c-.3-.4-2.2-.2-3-.1-.3 0-.3-.2-.1-.4 1.5-1 3.9-.7 4.2-.4.3.4-.1 2.8-1.5 3.9-.2.2-.4.1-.3-.1.3-.8 1-2.5.7-2.9z" />
      </svg>
    )
  }

  return (
    <img
      src={`https://cdn.simpleicons.org/${logo.slug}/cbd5e1`}
      alt={logo.name}
      title={logo.name}
      loading="lazy"
      className="w-6 h-6 object-contain"
    />
  )
}

function SkillNode({
  skill,
  lang,
  nodeColor,
  isLastInRow,
  showVerticalConnector,
  offsetDown,
}: {
  skill: SkillItem
  lang: Lang
  nodeColor: 'emerald' | 'cyan'
  isLastInRow?: boolean
  showVerticalConnector?: boolean
  offsetDown?: boolean
}) {
  const logos = brandLogos[skill.title] ?? []
  const dotClass =
    nodeColor === 'emerald'
      ? 'bg-[#34D399]/85 shadow-[0_0_10px_rgba(52,211,153,0.5)] group-hover:bg-[#34D399] group-hover:shadow-[0_0_16px_rgba(52,211,153,0.9)]'
      : 'bg-[#38BDF8]/85 shadow-[0_0_10px_rgba(56,189,248,0.5)] group-hover:bg-[#38BDF8] group-hover:shadow-[0_0_16px_rgba(56,189,248,0.9)]'

  return (
    <div
      className={`group relative pl-8 lg:pl-0 pb-10 lg:pb-0 ${offsetDown ? 'lg:mt-6' : ''}`}
    >
      {/* Mobile / Tablet vertical timeline line */}
      {showVerticalConnector && (
        <span
          aria-hidden="true"
          className="lg:hidden absolute left-[5px] top-10 bottom-0 w-px bg-white/10 group-hover:bg-white/25 transition-colors duration-300"
        />
      )}

      {/* Monochromatic Brand Logos floating above */}
      <div className="flex items-center gap-3.5 mb-3.5 min-h-[28px] opacity-75 group-hover:opacity-100 transition-opacity duration-300">
        {logos.map((logo) => (
          <LogoIcon key={logo.name} logo={logo} />
        ))}
      </div>

      {/* Bullet + Title + Horizontal Pipeline Line */}
      <div className="flex items-center gap-2.5 mb-2">
        <span
          aria-hidden="true"
          className={`absolute left-0 top-[42px] lg:static w-2.5 h-2.5 rounded-full shrink-0 transition-all duration-300 ${dotClass}`}
        />
        <h3 className="text-[15px] font-semibold text-[#EDF2EE] group-hover:text-white transition-colors duration-300 leading-snug">
          {skill.title}
        </h3>
        {!isLastInRow && (
          <div
            aria-hidden="true"
            className="hidden lg:block flex-1 h-px bg-white/10 group-hover:bg-white/30 transition-colors duration-300 min-w-[20px]"
          />
        )}
      </div>

      {/* Muted description below */}
      <p className="text-[13px] leading-relaxed text-[#9CB0A6]/80 group-hover:text-[#EDF2EE]/85 pr-3 transition-all duration-300 group-hover:translate-x-0.5 lg:group-hover:translate-x-0 lg:group-hover:-translate-y-0.5">
        {skill.description[lang]}
      </p>
    </div>
  )
}

export function SkillsPipeline({ skills, lang }: SkillsPipelineProps) {
  const row1 = skills.slice(0, 5)
  const row2 = skills.slice(5)

  return (
    <div className="relative mt-16 max-w-6xl mx-auto">
      {/* Row 1: 5 nodes flowing left-to-right */}
      <div className="grid grid-cols-1 lg:grid-cols-5 lg:gap-x-6 items-start">
        {row1.map((skill, idx) => (
          <SkillNode
            key={skill.title}
            skill={skill}
            lang={lang}
            nodeColor={idx % 2 === 0 ? 'cyan' : 'emerald'}
            isLastInRow={idx === row1.length - 1}
            showVerticalConnector={true}
            offsetDown={idx === 1}
          />
        ))}
      </div>

      {/* Smooth rounded-corner pipeline connector from Row 1 end to Row 2 start (Desktop) */}
      <div aria-hidden="true" className="hidden lg:block relative h-16 my-1">
        <svg viewBox="0 0 1200 64" fill="none" preserveAspectRatio="none" className="w-full h-full">
          <path
            d="M 1140 0 L 1140 16 Q 1140 32 1124 32 L 76 32 Q 60 32 60 48 L 60 64"
            stroke="rgba(255, 255, 255, 0.12)"
            strokeWidth="1"
          />
          <circle cx="600" cy="32" r="2.5" fill="rgba(52, 211, 153, 0.55)" />
        </svg>
      </div>

      {/* Row 2: 4 nodes flowing left-to-right */}
      <div className="grid grid-cols-1 lg:grid-cols-4 lg:gap-x-10 lg:pl-6 items-start">
        {row2.map((skill, idx) => (
          <SkillNode
            key={skill.title}
            skill={skill}
            lang={lang}
            nodeColor={idx % 2 === 0 ? 'emerald' : 'cyan'}
            isLastInRow={idx === row2.length - 1}
            showVerticalConnector={idx < row2.length - 1}
          />
        ))}
      </div>
    </div>
  )
}
