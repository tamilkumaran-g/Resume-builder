const DividerTitle = ({ children, accent }) => (
  <div className="mb-3 flex items-center gap-2">
    <div className="h-px flex-1" style={{ backgroundColor: `${accent}66` }} />
    <h3 className="text-xs font-bold uppercase tracking-[0.25em]" style={{ color: accent }}>
      {children}
    </h3>
    <div className="h-px flex-1" style={{ backgroundColor: `${accent}66` }} />
  </div>
)

const TemplateThree = ({ data, accent }) => {
  return (
    <article data-resume-paper="true" className="resume-paper mx-auto bg-white p-9 text-slate-800">
      <header className="mb-6 rounded-2xl p-6 text-white" style={{ background: `linear-gradient(135deg, ${accent}, #0f172a)` }}>
        <h1 className="text-3xl font-black tracking-tight">{data.personal.fullName}</h1>
        <p className="mt-2 text-sm opacity-90">
          {data.personal.email} | {data.personal.phone} | {data.personal.location}
        </p>
        <p className="text-sm opacity-90">
          {data.personal.linkedin} | {data.personal.website}
        </p>
      </header>

      <section className="mb-5">
        <DividerTitle accent={accent}>Summary</DividerTitle>
        <p className="text-sm text-slate-700">{data.summary}</p>
      </section>

      <section className="mb-5 grid gap-4 sm:grid-cols-2">
        <div>
          <DividerTitle accent={accent}>Experience</DividerTitle>
          <div className="space-y-3">
            {data.experience.map((item) => (
              <div key={item.id}>
                <h4 className="text-sm font-bold">{item.position}</h4>
                <p className="text-sm text-slate-700">{item.company}</p>
                <p className="text-xs text-slate-500">{item.duration}</p>
                <p className="text-sm text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <DividerTitle accent={accent}>Education</DividerTitle>
          <div className="space-y-3">
            {data.education.map((item) => (
              <div key={item.id}>
                <h4 className="text-sm font-bold">{item.degree}</h4>
                <p className="text-sm text-slate-700">{item.institution}</p>
                <p className="text-xs text-slate-500">
                  {item.startYear} - {item.endYear}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mb-5">
        <DividerTitle accent={accent}>Projects</DividerTitle>
        <div className="space-y-3">
          {data.projects.map((item) => (
            <div key={item.id}>
              <h4 className="text-sm font-semibold">{item.title}</h4>
              <p className="text-sm text-slate-600">{item.description}</p>
              <p className="text-xs text-slate-500">{item.technologies}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <DividerTitle accent={accent}>Skills</DividerTitle>
        <div className="flex flex-wrap gap-2">
          {data.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-md px-2.5 py-1 text-xs font-bold text-white"
              style={{ backgroundColor: accent }}
            >
              {skill}
            </span>
          ))}
        </div>
      </section>
    </article>
  )
}

export default TemplateThree
