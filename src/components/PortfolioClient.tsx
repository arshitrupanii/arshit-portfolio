"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { ArrowUp } from "lucide-react";
import { PORTFOLIO_DATA } from "@/data/portfolio";
import { ExpandableText } from "@/components/ExpandableText";
import { ProjectPreviewSvg } from "@/components/ProjectPreviewSvg";
import { TechBadge } from "@/components/TechBadge";
import styles from "@/app/vignette.module.css";

const NAV_LINKS = [
  { href: "#about", label: "Professional Summary" },
  { href: "#work", label: "Projects" },
  { href: "#experience", label: "Work Experiences" },
  { href: "#profiles", label: "Profiles" },
];

export function PortfolioClient() {
  const [wantedLevel, setWantedLevel] = useState(0);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [activeSkillTab, setActiveSkillTab] = useState(0);

  useEffect(() => {
    const updateWanted = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0 || scrollY < 180) {
        setWantedLevel(0);
        return;
      }
      const ratio = Math.min(1, Math.max(0, scrollY / docHeight));
      const stars = Math.min(5, Math.max(1, Math.ceil(ratio * 5)));
      setWantedLevel(stars);
    };

    updateWanted();
    window.addEventListener("scroll", updateWanted, { passive: true });
    window.addEventListener("resize", updateWanted, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateWanted);
      window.removeEventListener("resize", updateWanted);
    };
  }, []);

  const visibleProjects = showAllProjects
    ? PORTFOLIO_DATA.projects
    : PORTFOLIO_DATA.projects.slice(0, 4);
  const hiddenCount = PORTFOLIO_DATA.projects.length - 4;
  const activeGroup = PORTFOLIO_DATA.skillGroups[activeSkillTab];

  return (
    <div
      id="vignette-top"
      className={`@container min-w-0 w-full overflow-x-clip [&_h1]:text-inherit [&_h2]:text-inherit [&_h3]:text-inherit [&_h4]:text-inherit [&_h5]:text-inherit [&_h6]:text-inherit ${styles.root} relative min-h-screen selection:bg-[var(--lf-accent)] selection:text-white`}
      style={{ "--lf-accent": PORTFOLIO_DATA.accentColor } as CSSProperties}
    >
      {/* Sticky Top Navigation */}
      <div className="sticky top-0 z-50 h-0">
        <div
          className={`${styles.navScrim} flex items-center gap-3 px-4 pb-8 pt-3 @md:gap-4 @md:px-6`}
        >
          <a
            href="#vignette-top"
            aria-label={PORTFOLIO_DATA.fullName}
            className={`${styles.miniMono} shrink-0 text-3xl`}
          >
            {PORTFOLIO_DATA.monogram}
          </a>

          <nav className="sticky top-0 z-30 w-full max-w-full scrollbar-none min-w-0 flex-1 border-0 bg-transparent backdrop-blur-none @md:flex @md:justify-end">
            <div className="flex w-full max-w-full items-center gap-1.5 p-1.5 scrollbar-none @md:gap-2 @md:p-2 flex-nowrap overflow-x-auto justify-start @md:justify-center @lg:w-max">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="px-2.5 py-1.5 text-sm font-medium text-white/75 transition-colors hover:text-white shrink-0 whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>

          <div className={styles.wanted} aria-hidden="true">
            {Array.from({ length: 5 }, (_, idx) => (
              <svg
                key={idx}
                className={styles.wantedStar}
                viewBox="0 0 24 24"
                data-on={idx < wantedLevel ? "true" : undefined}
                aria-hidden="true"
              >
                <path d="M12 2.2 14.85 9.1l7.35.7-5.55 4.85 1.65 7.15L12 17.9l-6.3 3.9 1.65-7.15L1.8 9.8l7.35-.7L12 2.2z" />
              </svg>
            ))}
          </div>
        </div>
      </div>

      {/* Hero Header */}
      <header className={styles.cover}>
        <div
          className={`${styles.tile} ${styles.keyTile} flex min-h-[620px] flex-col justify-between`}
        >
          <img
            src="/templates/vignette/keyart.jpg"
            alt=""
            className={styles.tileImg}
          />
          <div className={styles.keyScrim} aria-hidden="true" />

          <div
            className={`${styles.lockup} ${styles.titleLockup} relative gap-4 pt-16 @md:px-10`}
          >
            <div className={styles.titleCluster}>
              <div className={styles.viMark} aria-hidden="true">
                <span className={styles.viGlow}>{PORTFOLIO_DATA.monogram}</span>
                <span className={styles.viOutline}>
                  {PORTFOLIO_DATA.monogram}
                </span>
                <span className={styles.viKeyline}>
                  {PORTFOLIO_DATA.monogram}
                </span>
                <span className={styles.viFill}>{PORTFOLIO_DATA.monogram}</span>
              </div>
              <h1 className={`${styles.titleStack} mt-20`}>
                <span>{PORTFOLIO_DATA.firstName}</span>
                <span>{PORTFOLIO_DATA.lastName}</span>
              </h1>
            </div>
            <p className={`${styles.neon} ${styles.titleNeon} z-10 relative`}>
              <span>{PORTFOLIO_DATA.location}</span>
            </p>
          </div>

          <div className="relative px-5 pb-6 @md:px-10 @md:pb-9">
            <p className="max-w-[34ch] text-lg font-medium leading-snug text-[var(--vg-cream)] @md:text-xl">
              <span>{PORTFOLIO_DATA.headline}</span>
            </p>
            <div className="mt-5 flex flex-col items-start gap-3">
              <div className="flex min-w-0 flex-col @sm:flex-row @sm:flex-wrap gap-2">
                <span className="rounded-none border border-white/20 bg-[rgba(12,13,27,0.6)] px-3 py-1.5 text-sm text-white backdrop-blur-md max-w-full min-w-0 [overflow-wrap:anywhere]">
                  {PORTFOLIO_DATA.location}
                </span>
                <span className="rounded-none border border-white/20 bg-[rgba(12,13,27,0.6)] px-3 py-1.5 text-sm text-white backdrop-blur-md max-w-full min-w-0 [overflow-wrap:anywhere]">
                  {PORTFOLIO_DATA.email}
                </span>
                <span className="rounded-none border border-white/20 bg-[rgba(12,13,27,0.6)] px-3 py-1.5 text-sm text-white backdrop-blur-md max-w-full min-w-0 [overflow-wrap:anywhere]">
                  {PORTFOLIO_DATA.phone}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${PORTFOLIO_DATA.email}`}
                  className="bg-[var(--vg-cream)] px-4 py-2.5 text-sm font-semibold text-[var(--vg-abyss)] transition-colors hover:bg-white"
                >
                  Get in touch
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Scrollable Middle Sections over Fixed Night Skyline */}
      <div className="relative">
        <div className={styles.backdrop} aria-hidden="true">
          <img src="/templates/vignette/night.jpg" alt="" />
        </div>

        <main className="relative z-10 mx-auto flex max-w-6xl flex-col gap-24 px-5 py-20 @md:gap-32 @md:px-10 @md:py-28">
          {/* Professional Summary */}
          <section id="about" className="scroll-mt-24">
            <div className="mb-8 flex items-end justify-between gap-6 @md:mb-12">
              <h2
                className={`${styles.heading} min-w-0 text-5xl text-[var(--vg-cream)] @md:text-7xl @4xl:text-8xl [overflow-wrap:anywhere]`}
              >
                Professional Summary
              </h2>
            </div>

            <div className={`${styles.postcard} p-6 @md:p-10`}>
              <div className="grid gap-8 @3xl:grid-cols-[minmax(0,1fr)_1px_200px] @3xl:gap-10">
                <div className="min-w-0">
                  <p className={`${styles.postScript} text-4xl @md:text-5xl`}>
                    Greetings from
                  </p>
                  <p className="mt-1 text-5xl font-black uppercase leading-[0.85] @md:text-6xl [overflow-wrap:anywhere]">
                    <span>{PORTFOLIO_DATA.location}</span>
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className="hidden bg-[var(--vg-paper-ink)]/20 @3xl:block"
                />

                <div className="hidden flex-col gap-8 @3xl:flex">
                  <div className="self-end">
                    <div className={styles.stamp}>
                      <img src="/templates/vignette/beach.jpg" alt="" />
                    </div>
                  </div>
                  <div className="mt-auto space-y-7 pb-2" aria-hidden="true">
                    <div className={styles.addressLine} />
                    <div className={`${styles.addressLine} w-4/5`} />
                    <div className={`${styles.addressLine} w-3/5`} />
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <ExpandableText buttonClassName="mt-2 text-xs font-semibold uppercase tracking-wider text-[var(--vg-paper-ink)]/70 hover:text-[var(--vg-paper-ink)] transition-colors cursor-pointer">
                  <p className="text-[17px] leading-[1.75] text-[var(--vg-paper-ink)]/85">
                    {PORTFOLIO_DATA.summary}
                  </p>
                </ExpandableText>
              </div>
            </div>
          </section>

          {/* Projects */}
          <section id="work" className="scroll-mt-24">
            <div className="mb-8 flex items-end justify-between gap-6 @md:mb-12">
              <h2
                className={`${styles.heading} min-w-0 text-5xl text-[var(--vg-cream)] @md:text-7xl @4xl:text-8xl [overflow-wrap:anywhere]`}
              >
                Projects
              </h2>
              <span className="pb-1 text-3xl font-bold tabular-nums text-[var(--vg-cream-3)]">
                {PORTFOLIO_DATA.projects.length}
              </span>
            </div>

            <div className={`${styles.vignettes} ${styles.pair}`}>
              {visibleProjects.map((project, index) => (
                <article
                  key={project.id}
                  className={`min-w-0 overflow-hidden ${styles.vignette} group`}
                >
                  <div className={styles.vignetteMedia}>
                    <div className="relative w-full min-h-0 shrink-0 overflow-hidden aspect-[16/10] bg-[var(--vg-ink)]">
                      <div className="absolute inset-0">
                        <ProjectPreviewSvg
                          title={project.title}
                          variant={project.mockupVariant}
                          gradientId={`bg-gradient-${index}`}
                        />
                      </div>
                    </div>
                    <div className={styles.vignetteCaption}>
                      <h3
                        className={`min-w-0 text-balance [overflow-wrap:anywhere] ${styles.vignetteTitle} text-3xl @md:text-4xl`}
                      >
                        <span>{project.title}</span>
                      </h3>
                    </div>
                  </div>

                  <div className="min-w-0 p-5 @sm:p-6 flex flex-1 flex-col gap-5">
                    <ExpandableText>
                      <div className="space-y-2">
                        {project.paragraphs?.map((para, pIdx) => (
                          <p
                            key={pIdx}
                            className="text-[15px] leading-relaxed text-[var(--vg-cream-2)]"
                          >
                            {para}
                          </p>
                        ))}
                        {project.bullets && (
                          <ul className="list-outside list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-[var(--vg-cream-2)] marker:text-[var(--lf-accent)]">
                            {project.bullets.map((bullet, bIdx) => (
                              <li key={bIdx}>{bullet}</li>
                            ))}
                          </ul>
                        )}
                        {project.technologiesLine && (
                          <p className="text-[15px] leading-relaxed text-[var(--vg-cream-2)]">
                            {project.technologiesLine}
                          </p>
                        )}
                      </div>
                    </ExpandableText>

                    <div className="flex flex-wrap gap-x-4 gap-y-2">
                      {project.techStack.map((tech) => (
                        <TechBadge
                          key={tech}
                          name={tech}
                          size="sm"
                          className="text-[13px] text-[var(--vg-cream-3)]"
                        />
                      ))}
                    </div>

                    <div className="mt-auto pt-1">
                      {(project.liveUrl || project.sourceUrl) && (
                        <div className="flex flex-wrap items-center gap-2">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap transition-all duration-150 outline-none active:scale-[0.98] h-auto font-sans rounded-none bg-[var(--vg-cream)] px-4 py-2.5 text-sm font-semibold text-[var(--vg-abyss)] hover:bg-white hover:text-[var(--vg-abyss)]"
                            >
                              Live Demo
                            </a>
                          )}
                          {project.sourceUrl && (
                            <a
                              href={project.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap transition-all duration-150 outline-none active:scale-[0.98] bg-transparent h-auto font-sans rounded-none border border-[var(--vg-rule)] px-4 py-2.5 text-sm font-medium text-[var(--vg-cream)] hover:border-[var(--vg-cream)] hover:bg-transparent hover:text-[var(--vg-cream)]"
                            >
                              Source
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {hiddenCount > 0 && (
              <button
                type="button"
                onClick={() => setShowAllProjects((prev) => !prev)}
                className="w-fit cursor-pointer items-center justify-center mx-auto mt-8 block border border-[var(--vg-rule)] bg-[var(--vg-abyss)]/70 px-6 py-3 text-sm font-medium text-[var(--vg-cream-2)] transition-colors hover:border-[var(--vg-cream)] hover:text-[var(--vg-cream)] col-span-full"
              >
                {showAllProjects ? "Show less" : `Show ${hiddenCount} more`}
              </button>
            )}
          </section>

          {/* Work Experiences */}
          <section id="experience" className="scroll-mt-24">
            <div className="mb-8 flex items-end justify-between gap-6 @md:mb-12">
              <h2
                className={`${styles.heading} min-w-0 text-5xl text-[var(--vg-cream)] @md:text-7xl @4xl:text-8xl [overflow-wrap:anywhere]`}
              >
                Work Experiences
              </h2>
            </div>

            <div className={`${styles.menu} px-5 @md:px-8`}>
              {PORTFOLIO_DATA.experiences.map((exp) => (
                <article key={exp.id} className={styles.mission}>
                  <p className={`${styles.status} text-[var(--vg-amber)]`}>
                    {exp.status}
                  </p>
                  <div className="min-w-0">
                    <h3 className="text-3xl font-extrabold leading-[0.95] text-[var(--vg-cream)] [overflow-wrap:anywhere]">
                      <span>{exp.role}</span>
                    </h3>
                    <p className="mt-2 text-[15px] font-medium text-[var(--vg-cream)]">
                      <span>{exp.company}</span>
                      <span className="font-normal text-[var(--vg-cream-3)]">
                        , <span>{exp.location}</span>
                      </span>
                    </p>
                    <div className="mt-3">
                      <ExpandableText>
                        <div className="space-y-2">
                          <ul className="list-outside max-w-[68ch] list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-[var(--vg-cream-2)] marker:text-[var(--lf-accent)]">
                            {exp.bullets.map((b, bIdx) => (
                              <li key={bIdx}>{b}</li>
                            ))}
                          </ul>
                          <p className="max-w-[68ch] text-[15px] leading-relaxed text-[var(--vg-cream-2)]">
                            {exp.technologiesLine}
                          </p>
                        </div>
                      </ExpandableText>
                    </div>
                  </div>
                  <p className="text-sm tabular-nums text-[var(--vg-cream-3)] @2xl:pt-1 @2xl:text-right">
                    {exp.period}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Skills */}
          <section id="skills" className="scroll-mt-24">
            <div className="mb-8 flex items-end justify-between gap-6 @md:mb-12">
              <h2
                className={`${styles.heading} min-w-0 text-5xl text-[var(--vg-cream)] @md:text-7xl @4xl:text-8xl [overflow-wrap:anywhere]`}
              >
                Skills
              </h2>
            </div>

            <div className={styles.menu}>
              <div
                className={`${styles.tabs} px-3 pt-3 @md:px-5 @md:pt-5`}
                role="tablist"
              >
                {PORTFOLIO_DATA.skillGroups.map((group, idx) => {
                  const isActive = idx === activeSkillTab;
                  return (
                    <button
                      key={group.category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      data-on={isActive ? "true" : undefined}
                      onClick={() => setActiveSkillTab(idx)}
                      className={styles.tab}
                    >
                      {group.category}
                    </button>
                  );
                })}
              </div>

              <div
                className={`${styles.statGrid} px-5 pb-4 pt-2 @md:px-8 @md:pb-6`}
                role="tabpanel"
              >
                {activeGroup.items.map((skill) => (
                  <div key={skill} className={styles.statRow}>
                    <TechBadge
                      name={skill}
                      size="md"
                      className="text-[15px] font-medium text-[var(--vg-cream)]"
                    />
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Educations */}
          <section className="scroll-mt-24">
            <div className="mb-8 flex items-end justify-between gap-6 @md:mb-12">
              <h2
                className={`${styles.heading} min-w-0 text-5xl text-[var(--vg-cream)] @md:text-7xl @4xl:text-8xl [overflow-wrap:anywhere]`}
              >
                Educations
              </h2>
            </div>

            <div className={`${styles.menu} px-5 @md:px-8`}>
              {PORTFOLIO_DATA.educations.map((edu) => (
                <article
                  key={edu.id}
                  className={`${styles.mission} ${styles.educationRow}`}
                >
                  <p className={`${styles.status} text-[var(--vg-cream-3)]`}>
                    {edu.period}
                  </p>
                  <div className="min-w-0">
                    <h3 className="text-3xl font-extrabold leading-[0.95] text-[var(--vg-cream)] [overflow-wrap:anywhere]">
                      <span>{edu.degree}</span>
                    </h3>
                    <p className="mt-2 text-[15px] font-medium text-[var(--vg-cream-2)]">
                      <span>{edu.institution}</span>
                    </p>
                  </div>
                  <p className="text-sm tabular-nums text-[var(--vg-cream-3)] @2xl:pt-1 @2xl:text-right">
                    {edu.gpa}
                  </p>
                </article>
              ))}
            </div>
          </section>

          {/* Profiles & Phone Contacts */}
          <section id="profiles" className="scroll-mt-24">
            <div className="grid items-center gap-10 @3xl:grid-cols-[minmax(0,1fr)_300px] @3xl:gap-16">
              <div className="min-w-0">
                <div className="mb-8 flex items-end justify-between gap-6 @md:mb-12">
                  <h2
                    className={`${styles.heading} min-w-0 text-5xl text-[var(--vg-cream)] @md:text-7xl @4xl:text-8xl [overflow-wrap:anywhere]`}
                  >
                    Profiles
                  </h2>
                </div>
                <a
                  href={`mailto:${PORTFOLIO_DATA.email}`}
                  className={`${styles.emailMark} block text-2xl leading-[0.95] tracking-wide text-[var(--vg-cream)] transition-colors hover:text-[var(--lf-accent)] @md:text-3xl @4xl:text-4xl [overflow-wrap:anywhere]`}
                >
                  {PORTFOLIO_DATA.email}
                </a>
              </div>

              <div className={`${styles.phone} mx-auto @3xl:mx-0`}>
                <div className={styles.screen}>
                  <img src="/templates/vignette/motel.jpg" alt="" />
                  <div className="flex flex-col gap-6 px-5 pb-7 pt-12">
                    <p className="text-4xl font-extrabold leading-none text-white">
                      Contacts
                    </p>
                    <div className="space-y-5">
                      <div>
                        <p className="text-[13px] font-semibold text-white">
                          Reach out
                        </p>
                        <p className="mt-2 text-[13px] leading-snug text-white/70">
                          Use these links to connect, collaborate, or explore
                          more work.
                        </p>
                      </div>
                      <div className="flex min-w-0 flex-col @sm:flex-row @sm:flex-wrap gap-2">
                        <span className="block w-full rounded-2xl border border-white/15 bg-[rgba(12,13,27,0.62)] px-4 py-3 text-sm text-white backdrop-blur-md max-w-full min-w-0 [overflow-wrap:anywhere]">
                          {PORTFOLIO_DATA.location}
                        </span>
                        <span className="block w-full rounded-2xl border border-white/15 bg-[rgba(12,13,27,0.62)] px-4 py-3 text-sm text-white backdrop-blur-md max-w-full min-w-0 [overflow-wrap:anywhere]">
                          {PORTFOLIO_DATA.email}
                        </span>
                        <span className="block w-full rounded-2xl border border-white/15 bg-[rgba(12,13,27,0.62)] px-4 py-3 text-sm text-white backdrop-blur-md max-w-full min-w-0 [overflow-wrap:anywhere]">
                          {PORTFOLIO_DATA.phone}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Languages */}
          <section className="scroll-mt-24">
            <div className="mb-8 flex items-end justify-between gap-6 @md:mb-12">
              <h2
                className={`${styles.heading} min-w-0 text-5xl text-[var(--vg-cream)] @md:text-7xl @4xl:text-8xl [overflow-wrap:anywhere]`}
              >
                Languages
              </h2>
            </div>

            <div className={`${styles.menu} p-6 @md:p-8`}>
              <div className="space-y-3">
                {PORTFOLIO_DATA.languages.map((lang) => (
                  <div key={lang} className="space-y-1">
                    <p className="text-2xl font-extrabold leading-tight text-[var(--vg-cream)]">
                      {lang}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Footer */}
      <footer
        className={`${styles.finale} flex min-h-[420px] flex-col items-center justify-end px-5 pb-12 text-center`}
      >
        <img src="/templates/vignette/swamp.jpg" alt="" />
        <p className={`${styles.miniMono} text-7xl @md:text-8xl`} aria-hidden="true">
          {PORTFOLIO_DATA.monogram}
        </p>
        <p className="mt-3 text-base font-medium text-[var(--vg-cream)]">
          {PORTFOLIO_DATA.fullName}
        </p>
        <a
          href={`mailto:${PORTFOLIO_DATA.email}`}
          className={`${styles.emailMark} mt-4 text-2xl tracking-wide text-[var(--vg-cream)] transition-colors hover:text-[var(--lf-accent)] @md:text-3xl [overflow-wrap:anywhere]`}
        >
          {PORTFOLIO_DATA.email}
        </a>
        <a
          href="#vignette-top"
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--vg-cream-2)] transition-colors hover:text-[var(--vg-cream)]"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
          Back to top
        </a>
      </footer>
    </div>
  );
}
