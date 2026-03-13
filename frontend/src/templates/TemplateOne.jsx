const Section = ({ title, children, accent }) => (
  <section className="mb-5">
    <h3 className="mb-2 border-b pb-1 text-xs font-bold uppercase tracking-[0.25em]" style={{ color: accent, borderColor: `${accent}33` }}>
      {title}
    </h3>
    {children}
  </section>
)

const TemplateOne = ({ data, accent }) => {
  return (
    <article data-resume-paper="true" className="resume-paper mx-auto bg-white p-10 text-slate-800">
      <header className="mb-6 border-b border-slate-200 pb-4">
        <h1 className="text-3xl font-black tracking-tight" style={{ color: accent }}>
          {data.personal.fullName}
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          {data.personal.email} | {data.personal.phone} | {data.personal.location}
        </p>
        <p className="text-sm text-slate-500">
          {data.personal.linkedin} | {data.personal.website}
        </p>
      </header>

      <Section title="Professional Summary" accent={accent}>
        <p className="text-sm leading-relaxed text-slate-700">{data.summary}</p>
      </Section>

      <Section title="Experience" accent={accent}>
        <div className="space-y-4">
          {data.experience.map((item) => (
            <div key={item.id}>
              <div className="flex items-start justify-between gap-2">
                <h4 className="text-sm font-bold text-slate-900">{item.position}</h4>
                <span className="text-xs text-slate-500">{item.duration}</span>
              </div>
              <p className="text-sm font-medium text-slate-700">{item.company}</p>
              <p className="text-sm text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Education" accent={accent}>
        <div className="space-y-3">
          {data.education.map((item) => (
            <div key={item.id}>
              <h4 className="text-sm font-semibold text-slate-900">{item.degree}</h4>
              <p className="text-sm text-slate-700">{item.institution}</p>
              <p className="text-xs text-slate-500">
                {item.startYear} - {item.endYear}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Projects" accent={accent}>
        <div className="space-y-3">
          {data.projects.map((item) => (
            <div key={item.id}>
              <h4 className="text-sm font-semibold text-slate-900">{item.title}</h4>
              <p className="text-sm text-slate-600">{item.description}</p>
              <p className="text-xs text-slate-500">{item.technologies}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Skills" accent={accent}>
        <div className="flex flex-wrap gap-2">
          {data.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-full px-3 py-1 text-xs font-semibold"
              style={{ backgroundColor: `${accent}1a`, color: accent }}
            >
              {skill}
            </span>
          ))}
        </div>
      </Section>
    </article>
  )
}

export default TemplateOne
