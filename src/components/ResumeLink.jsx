import { Download } from 'lucide-react'
import { PERSONAL_INFO } from '../data/portfolioData'

export default function ResumeLink({
  variant = 'outline',
  size = 'md',
  label = 'Download Resume',
  className = '',
  onClick,
}) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 font-medium rounded-sm transition-colors duration-200 whitespace-nowrap cursor-pointer'

  const sizeStyles =
    size === 'sm' ? 'px-3.5 py-2 text-[0.8125rem]' : 'px-5 py-2.5 text-[0.875rem]'

  const variantStyles = {
    solid: 'bg-navy text-paper hover:bg-navy-soft border border-navy',
    outline:
      'bg-transparent text-navy border border-line-strong hover:border-navy hover:bg-navy/5',
    subtle:
      'bg-surface text-navy border border-line-strong hover:border-navy hover:bg-paper-alt',
  }

  return (
    <a
      href={PERSONAL_INFO.resumePath}
      download={PERSONAL_INFO.resumeFilename}
      onClick={onClick}
      className={`${baseStyles} ${sizeStyles} ${variantStyles[variant] || variantStyles.outline} ${className}`}
    >
      <Download className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
      <span>{label}</span>
    </a>
  )
}
