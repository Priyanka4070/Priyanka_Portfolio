import {
  Atom,
  Boxes,
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode2,
  FileType2,
  GitBranch,
  GitFork,
  Globe,
  HardDrive,
  MonitorSmartphone,
  Network,
  Palette,
  SearchCode,
  SquareTerminal,
  Table2,
  Terminal,
  Webhook,
  Wind,
  Workflow,
  Zap,
} from 'lucide-react'
import { GitHubIcon } from './SocialIcons'

const ICON_MAP = {
  Atom,
  Boxes,
  Braces,
  Code2,
  Cpu,
  Database,
  FileCode2,
  FileType2,
  GitBranch,
  GitFork,
  Github: GitHubIcon,
  Globe,
  HardDrive,
  MonitorSmartphone,
  Network,
  Palette,
  SearchCode,
  SquareTerminal,
  Table2,
  Terminal,
  Webhook,
  Wind,
  Workflow,
  Zap,
}

// Tasteful, muted authentic brand tints for quick visual scanning
const SKILL_ACCENTS = {
  C: { color: '#33557A', bg: '#EEF3F8', border: '#D4E0EC' },
  Python: { color: '#35618A', bg: '#EFF4F9', border: '#D3E0EC' },
  JavaScript: { color: '#9A6D0A', bg: '#FBF6E9', border: '#ECE0C1' },
  TypeScript: { color: '#2B5EA3', bg: '#EEF3FA', border: '#CFDDEF' },
  HTML5: { color: '#A84E32', bg: '#FAF1ED', border: '#EAD5CC' },
  CSS3: { color: '#2E6299', bg: '#EEF4FA', border: '#CFE0F0' },
  'React.js': { color: '#1F7A8C', bg: '#ECF6F8', border: '#CBE3E8' },
  'Tailwind CSS': { color: '#1C7C85', bg: '#ECF6F7', border: '#CAE2E4' },
  'Node.js': { color: '#3F6F3D', bg: '#EFF5EE', border: '#D1E2CE' },
  'Express.js': { color: '#2F3B4C', bg: '#F1F3F6', border: '#D3D9E2' },
  MongoDB: { color: '#2F6E44', bg: '#EDF5F0', border: '#CCE0D3' },
  MySQL: { color: '#2C6384', bg: '#EEF4F8', border: '#CFDDE7' },
  SQL: { color: '#475585', bg: '#F0F2F8', border: '#D5DAE9' },
  DSA: { color: '#1F3A5F', bg: '#EEF2F7', border: '#CFD9E5' },
  OOP: { color: '#3A4E7A', bg: '#F0F3F8', border: '#D4DCEB' },
  Networking: { color: '#2F5D7C', bg: '#EEF4F7', border: '#CFE0E8' },
}

const DEFAULT_ACCENT = { color: '#355C8A', bg: '#F1F4F8', border: '#D6DFEA' }

export default function SkillItem({ skill }) {
  const Icon = ICON_MAP[skill.icon] || Code2
  const accent = SKILL_ACCENTS[skill.name] || DEFAULT_ACCENT

  return (
    <span className="group/item inline-flex items-center gap-2 sm:gap-2.5 pl-1.5 pr-3 sm:pl-2 sm:pr-3.5 py-1.5 text-[0.82rem] sm:text-[0.875rem] font-medium text-navy bg-paper border border-line-strong/80 rounded-full whitespace-nowrap transition-all duration-200 hover:bg-surface hover:border-accent/55 hover:shadow-[0_6px_16px_-12px_rgba(21,34,56,0.3)] hover:-translate-y-px">
      <span
        className="w-6.5 h-6.5 sm:w-7 sm:h-7 rounded-full inline-flex items-center justify-center shrink-0 border transition-transform duration-200 group-hover/item:scale-105"
        style={{
          color: accent.color,
          backgroundColor: accent.bg,
          borderColor: accent.border,
        }}
        aria-hidden="true"
      >
        <Icon className="w-3.5 h-3.5" strokeWidth={1.9} />
      </span>
      <span>{skill.name}</span>
    </span>
  )
}
