import { EDUCATION_DATA } from "../data/portfolioData";
import SectionHeading from "../components/SectionHeading";
import { motion } from "framer-motion";
import EducationCard from "../components/EducationCard";

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="section-rule relative py-12 sm:py-14 lg:py-16 bg-paper-alt overflow-x-clip"
    >
      {/* Subtle quiet radial tint echoing the About section */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 w-1/2 h-full bg-[radial-gradient(circle_at_bottom_left,rgba(53,92,138,0.06)_0%,transparent_65%)]"
        aria-hidden="true"
      />

      <div className="container-editorial relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <div id="education-heading">
              <SectionHeading
                eyebrow="Education"
                heading="Academic background."
                description="My formal undergraduate training in computer science and engineering, building the technical foundations behind my work."
              />
            </div>

            {EDUCATION_DATA[0] && (
              <div className="mt-8 pt-6 border-t border-line-strong/80 flex items-center gap-4">
                <div
                  className="w-1 h-11 rounded-full bg-linear-to-b from-navy via-accent to-[#83A6CE]"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-mono text-[0.72rem] uppercase tracking-[0.12em] text-accent">
                    Timeline
                  </p>
                  <p className="mt-0.5 text-[0.95rem] font-semibold text-navy">
                    {EDUCATION_DATA[0].duration} ·{" "}
                    {EDUCATION_DATA[0].programLength}
                  </p>
                </div>
              </div>
            )}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 relative"
          >
            {/* Refined vertical gradient timeline spine */}
            <span
              className="absolute left-3.25 sm:left-3.75 top-5 bottom-5 w-0.5 rounded-full bg-linear-to-b from-navy via-accent/65 to-line-strong/30"
              aria-hidden="true"
            />
            <div className="space-y-6">
              {EDUCATION_DATA.map((item) => (
                <EducationCard key={item.id} item={item} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
