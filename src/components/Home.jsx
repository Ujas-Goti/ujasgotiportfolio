import React from "react";
import {
  name,
  techStack,
  experiences,
  projects,
  leadership,
  education,
  certifications,
  workshops,
  intro,
  availability,
  contact,
} from "../constants";
import Reveal from "./Reveal";
import ScrollProgress from "./ScrollProgress";
import portrait from "../assets/me.jpg";

const stackLabels = {
  languages: "Languages",
  backend: "Backend and data",
  ai: "AI",
  frontend: "Frontend",
  observability: "Observability",
  infrastructure: "Infrastructure",
};

const Section = ({ id, kicker, title, children }) => (
  <section id={id} className="max-w-5xl mx-auto px-5 py-14 sm:py-20">
    <Reveal>
      <p className="kicker">{kicker}</p>
      <h2 className="display text-4xl sm:text-5xl mt-2 mb-8">{title}</h2>
    </Reveal>
    {children}
  </section>
);

const BulletList = ({ points }) => (
  <ul className="mt-4 space-y-2">
    {points.map((point) => (
      <li key={point} className="text-[15px] leading-relaxed pl-4 relative" style={{ color: "var(--ink)" }}>
        <span className="absolute left-0 top-[0.55rem] w-1.5 h-1.5 rounded-full" style={{ background: "var(--green)" }} />
        {point}
      </li>
    ))}
  </ul>
);

const Home = () => {
  return (
    <div id="top">
      <ScrollProgress />

      <header className="max-w-5xl mx-auto px-5 pt-12 pb-6 sm:pt-20">
        <div className="grid md:grid-cols-[1fr_280px] gap-10 items-center">
          <div>
            <p className="kicker">Software engineer</p>
            <h1 className="display text-5xl sm:text-7xl mt-3">{name}</h1>
            <p className="mt-5 text-lg leading-relaxed max-w-xl" style={{ color: "var(--muted)" }}>
              {intro}
            </p>
            <p className="mt-4 text-sm font-medium">{availability}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a className="btn btn-ghost" href={contact.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a className="btn btn-ghost" href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a className="btn btn-ghost" href={`mailto:${contact.email}`}>
                Email
              </a>
            </div>
          </div>
          <img src={portrait} alt="Ujas Goti" className="portrait mx-auto" />
        </div>
      </header>

      <Section id="work" kicker="Work" title="Experience">
        <div className="space-y-5">
          {experiences.map((job, i) => (
            <Reveal key={job.company} delay={i * 60}>
              <article className="card p-6 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div className="flex items-center gap-3">
                    {job.icon && (
                      <img src={job.icon} alt="" className="w-10 h-10 rounded-lg object-cover" />
                    )}
                    <div>
                      <h3 className="text-xl font-semibold">{job.role}</h3>
                      {job.url ? (
                        <a href={job.url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--green)" }}>
                          {job.company}
                        </a>
                      ) : (
                        <p style={{ color: "var(--green)" }}>{job.company}</p>
                      )}
                    </div>
                  </div>
                  <p className="text-sm sm:text-right" style={{ color: "var(--muted)" }}>
                    {job.duration}
                    <br />
                    {job.location}
                  </p>
                </div>
                <BulletList points={job.points} />
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="projects" kicker="Projects" title="Things I built">
        <div className="space-y-5">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 50}>
              <article className="card p-6 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
                  <h3 className="display text-2xl sm:text-3xl">{project.title}</h3>
                  <p className="text-sm shrink-0" style={{ color: "var(--muted)" }}>
                    {project.when}
                  </p>
                </div>
                <p className="mt-1 text-sm" style={{ color: "var(--copper)" }}>
                  {project.stack}
                </p>
                <p className="mt-3 leading-relaxed">{project.summary}</p>
                <BulletList points={project.points} />
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((tag) => (
                    <span key={tag} className="chip">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex gap-3">
                  {project.live && (
                    <a className="btn btn-primary !py-2 !px-4 !text-sm" href={project.live} target="_blank" rel="noopener noreferrer">
                      Live
                    </a>
                  )}
                  {project.git && (
                    <a className="btn btn-ghost !py-2 !px-4 !text-sm" href={project.git} target="_blank" rel="noopener noreferrer">
                      GitHub
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <section id="skills" className="max-w-5xl mx-auto px-5 pb-6">
        <Reveal>
          <div className="card p-6 sm:p-7">
            <p className="kicker">Skills</p>
            <div className="mt-5 space-y-4">
              {Object.entries(techStack).map(([key, items]) => (
                <div key={key} className="grid sm:grid-cols-[160px_1fr] gap-2 sm:gap-4">
                  <p className="font-semibold">{stackLabels[key]}</p>
                  <p style={{ color: "var(--muted)" }}>{items.join(" · ")}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      <Section id="workshops" kicker="Teaching" title="Workshops">
        <div className="space-y-5">
          {workshops.map((workshop, i) => (
            <Reveal key={workshop.title} delay={i * 60}>
              <article className="card p-6 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <h3 className="text-xl font-semibold">{workshop.title}</h3>
                  <p className="text-sm" style={{ color: "var(--muted)" }}>
                    {workshop.date}
                  </p>
                </div>
                <p className="mt-1" style={{ color: "var(--green)" }}>
                  {workshop.org}
                </p>
                <BulletList points={workshop.points} />
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="leadership" kicker="Leadership" title="Outside of class">
        <div className="space-y-5">
          {leadership.map((item, i) => (
            <Reveal key={item.company} delay={i * 60}>
              <article className="card p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <img src={item.icon} alt="" className="w-12 h-12 rounded-xl object-cover" />
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <div>
                        <h3 className="text-xl font-semibold">{item.role}</h3>
                        <a href={item.url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--green)" }}>
                          {item.company}
                        </a>
                      </div>
                      <p className="text-sm" style={{ color: "var(--muted)" }}>
                        {item.duration}
                      </p>
                    </div>
                    {item.points.length > 0 && <BulletList points={item.points} />}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="education" kicker="Education" title="School">
        <div className="grid md:grid-cols-2 gap-5">
          {education.map((school) => (
            <Reveal key={school.name}>
              <article className="card p-6 h-full">
                <h3 className="text-xl font-semibold">{school.name}</h3>
                <p className="mt-1" style={{ color: "var(--muted)" }}>
                  {school.place}
                </p>
                <p className="mt-3 font-medium">{school.degree}</p>
                <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
                  {school.dates}
                </p>
                <p className="mt-3" style={{ color: "var(--green)" }}>
                  {school.gpa}
                </p>
                {school.note && (
                  <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
                    {school.note}
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        <div className="mt-5 space-y-5">
          {certifications.map((cert) => (
            <Reveal key={cert.title}>
              <article className="card p-6">
                <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <h3 className="text-lg font-semibold">{cert.title}</h3>
                  <p className="text-sm" style={{ color: "var(--muted)" }}>
                    {cert.date}
                  </p>
                </div>
                <p className="mt-1" style={{ color: "var(--green)" }}>
                  {cert.issuer}
                </p>
                {cert.courses?.length > 0 && (
                  <ul className="mt-3 space-y-1 text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
                    {cert.courses.map((course) => (
                      <li key={course}>{course}</li>
                    ))}
                  </ul>
                )}
                {(cert.file || cert.verify) && (
                  <div className="mt-4 flex flex-wrap gap-3">
                    {cert.file && (
                      <a className="btn btn-ghost !py-2 !px-4 !text-sm" href={cert.file} target="_blank" rel="noopener noreferrer">
                        Certificate
                      </a>
                    )}
                    {cert.verify && (
                      <a className="btn btn-ghost !py-2 !px-4 !text-sm" href={cert.verify} target="_blank" rel="noopener noreferrer">
                        Verify
                      </a>
                    )}
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </Section>
    </div>
  );
};

export default Home;
