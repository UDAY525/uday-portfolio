import type { IconType } from 'react-icons'
import {
  SiTypescript,
  SiJavascript,
  SiPython,
  SiCplusplus,
  SiC,
  SiReact,
  SiNextdotjs,
  SiShopify,
  SiRemix,
  SiRedux,
  SiTailwindcss,
  SiPosthog,
  SiNodedotjs,
  SiExpress,
  SiGraphql,
  SiFastapi,
  SiSpringboot,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiRedis,
  SiApachekafka,
  SiRabbitmq,
  SiDocker,
  SiGooglecloud,
  SiGit,
  SiGithub,
} from 'react-icons/si'
import {
  FaJava,
  FaAws,
} from 'react-icons/fa6'
import {
  Webhook,
  Network,
  Sparkles,
  Boxes,
  Terminal,
} from 'lucide-react'

const TECH_ICON_MAP: Record<string, { Icon: IconType; color: string }> = {
  TypeScript: { Icon: SiTypescript, color: '#3178C6' },
  JavaScript: { Icon: SiJavascript, color: '#F7DF1E' },
  Java: { Icon: FaJava, color: '#F89820' },
  Python: { Icon: SiPython, color: '#3776AB' },
  'C++': { Icon: SiCplusplus, color: '#659AD2' },
  C: { Icon: SiC, color: '#A8B9CC' },

  'React.js': { Icon: SiReact, color: '#61DAFB' },
  'Next.js': { Icon: SiNextdotjs, color: '#FFFFFF' },
  'Shopify Hydrogen': { Icon: SiShopify, color: '#95BF47' },
  Remix: { Icon: SiRemix, color: '#E8F2FF' },
  Redux: { Icon: SiRedux, color: '#764ABC' },
  'Tailwind CSS': { Icon: SiTailwindcss, color: '#38BDF8' },
  PostHog: { Icon: SiPosthog, color: '#F9BD2B' },

  'Node.js': { Icon: SiNodedotjs, color: '#5FA04E' },
  'Express.js': { Icon: SiExpress, color: '#E2E8F0' },
  GraphQL: { Icon: SiGraphql, color: '#E10098' },
  'REST APIs': { Icon: Network, color: '#3CE8FF' },
  Webhooks: { Icon: Webhook, color: '#F2B749' },
  FastAPI: { Icon: SiFastapi, color: '#05998B' },
  'Spring Boot': { Icon: SiSpringboot, color: '#6DB33F' },
  Microservices: { Icon: Boxes, color: '#FF6B81' },

  MongoDB: { Icon: SiMongodb, color: '#47A248' },
  PostgreSQL: { Icon: SiPostgresql, color: '#4169E1' },
  MySQL: { Icon: SiMysql, color: '#4479A1' },
  Redis: { Icon: SiRedis, color: '#FF4438' },
  'Apache Kafka': { Icon: SiApachekafka, color: '#E2E8F0' },
  RabbitMQ: { Icon: SiRabbitmq, color: '#FF6600' },

  Docker: { Icon: SiDocker, color: '#2496ED' },
  AWS: { Icon: FaAws, color: '#FF9900' },
  GCP: { Icon: SiGooglecloud, color: '#4285F4' },
  Git: { Icon: SiGit, color: '#F05032' },
  GitHub: { Icon: SiGithub, color: '#F8FAFC' },
  'OpenAI Codex': { Icon: Terminal, color: '#10A37F' },
  'Agentic AI': { Icon: Sparkles, color: '#F2B749' },
}

export function TechIcon({ name, className = 'h-3.5 w-3.5' }: { name: string; className?: string }) {
  const entry = TECH_ICON_MAP[name]
  if (!entry) return null
  const { Icon, color } = entry
  return <Icon className={`${className} shrink-0`} style={{ color }} aria-hidden />
}
