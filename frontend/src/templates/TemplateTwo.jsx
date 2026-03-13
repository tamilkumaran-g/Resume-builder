const SidebarSection = ({ title, children, accent }) => (
  <section className="mb-5">
    <h3 className="mb-2 text-xs font-bold uppercase tracking-[0.2em]" style={{ color: accent }}>
      {title}
    </h3>
    {children}
  </section>
)

const TemplateTwo = ({ data, accent }) => {
  return (
    <article data-resume-paper="true" className="resume-paper mx-auto grid grid-cols-[220px_1fr] overflow-hidden bg-white text-slate-800">
      <aside className="p-6 text-white" style={{ backgroundColor: accent }}>
        <h1 className="text-2xl font-black leading-tight">{data.personal.fullName}</h1>
        <p className="mt-4 text-xs opacity-90">{data.personal.email}</p>
        <p className="text-xs opacity-90">{data.personal.phone}</p>
        <p className="text-xs opacity-90">{data.personal.location}</p>
        <p className="mt-2 text-xs opacity-90">{data.personal.linkedin}</p>
        <p className="text-xs opacity-90">{data.personal.website}</p>

        <SidebarSection title="Skills" accent="#ffffff">
          <div className="flex flex-wrap gap-2 text-xs">
            {data.skills.map((skill) => (
              <span key={skill} className="rounded-full border border-white/60 px-2 py-1">
                {skill}
              </span>
            ))}
          </div>
        </SidebarSection>

        <SidebarSection title="Languages" accent="#ffffff">
          <div className="space-y-1 text-xs">
            {data.languages.map((language) => (
              <p key={language.id}>
                {language.name} - {language.proficiency}
              </p>
            ))}
          </div>
        </SidebarSection>
      </aside>

      <main className="p-8">
        <section className="mb-6">
          <h2 className="mb-2 text-xs font-bold uppercase tracking-[0.2em]" style={{ color: accent }}>
            Professional Summary
          </h2>
          <p className="text-sm leading-relaxed text-slate-700">{data.summary}</p>
        </section>

        <section className="mb-6">
          <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.2em]" style={{ color: accent }}>
            Experience
          </h2>
          <div className="space-y-4">
            {data.experience.map((item) => (
              <div key={item.id}>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-bold">{item.position}</h3>
                  <span className="text-xs text-slate-500">{item.duration}</span>
                </div>
                <p className="text-sm font-medium text-slate-700">{item.company}</p>
                <p className="text-sm text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-6">
          <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.2em]" style={{ color: accent }}>
            Education
          </h2>
          <div className="space-y-3">
            {data.education.map((item) => (
              <div key={item.id}>
                <h3 className="text-sm font-semibold">{item.degree}</h3>
                <p className="text-sm text-slate-700">{item.institution}</p>
                <p className="text-xs text-slate-500">
                  {item.startYear} - {item.endYear}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.2em]" style={{ color: accent }}>
            Projects
          </h2>
          <div className="space-y-3">
            {data.projects.map((item) => (
              <div key={item.id}>
                <h3 className="text-sm font-semibold">{item.title}</h3>
                <p className="text-sm text-slate-600">{item.description}</p>
                <p className="text-xs text-slate-500">{item.technologies}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </article>
  )
}

export default TemplateTwo
