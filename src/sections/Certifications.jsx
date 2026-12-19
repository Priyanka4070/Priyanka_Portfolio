import { useState } from 'react'
import { motion } from 'framer-motion'
import { CERTIFICATIONS_DATA } from '../data/portfolioData'
import SectionHeading from '../components/SectionHeading'
import CertificationCard from '../components/CertificationCard'
import CertificateModal from '../components/CertificateModal'

export default function Certifications() {
  const [selectedCertificate, setSelectedCertificate] = useState(null)

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="section-rule relative py-12 sm:py-14 lg:py-16 bg-paper-alt overflow-x-clip"
    >
      {/* Subtle quiet radial tint echoing About, Education, and Skills */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 w-1/2 h-full bg-[radial-gradient(circle_at_bottom_left,rgba(53,92,138,0.06)_0%,transparent_65%)]"
        aria-hidden="true"
      />

      <div className="container-editorial relative">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 sm:mb-9">
          <div id="certifications-heading">
            <SectionHeading
              eyebrow="Certifications"
              heading="Credentials and continuous learning."
              description="Certifications earned across Python programming, cybersecurity, and data analysis. Click any plate to inspect the full-size view."
            />
          </div>

          <p className="font-mono text-[0.76rem] uppercase tracking-widest text-ink-muted shrink-0 flex items-center gap-2.5 md:pb-1">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
            <span>
              {CERTIFICATIONS_DATA.length}{' '}
              {CERTIFICATIONS_DATA.length === 1 ? 'Certificate' : 'Certificates'}
            </span>
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {CERTIFICATIONS_DATA.map((certificate, idx) => (
            <div
              key={certificate.id}
              className={
                CERTIFICATIONS_DATA.length === 3 && idx === 2
                  ? 'h-full md:col-span-2 md:max-w-[calc(50%-0.75rem)] md:w-full md:mx-auto lg:col-span-1 lg:max-w-none'
                  : 'h-full'
              }
            >
              <CertificationCard
                certificate={certificate}
                onPreview={setSelectedCertificate}
              />
            </div>
          ))}
        </motion.div>
      </div>

      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </section>
  )
}
