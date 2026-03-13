import SkillInput from './SkillInput'
import Stepper, { Step } from './Stepper'

const IconUser = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#1E3A5F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
  </svg>
)
const IconEdit = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#1E3A5F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
)
const IconGrad = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#1E3A5F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z" /><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
  </svg>
)
const IconBriefcase = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#1E3A5F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
  </svg>
)
const IconBolt = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#1E3A5F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
)
const IconRocket = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#1E3A5F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
  </svg>
)
const IconAward = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#1E3A5F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
    <circle cx="12" cy="8" r="6" /><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
  </svg>
)

const StepHeading = ({ Icon, title, subtitle }) => (
  <div className="mb-3 flex items-center gap-3">
    <div
      className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl"
      style={{ backgroundColor: '#EAF2FB' }}
    >
      <Icon />
    </div>
    <div>
      <h2 className="text-base font-bold" style={{ color: '#0F1F35' }}>{title}</h2>
      {subtitle && <p className="text-xs" style={{ color: '#4A7FA5' }}>{subtitle}</p>}
    </div>
  </div>
)

const InputGroup = ({ label, children }) => (
  <label className="flex flex-col gap-1 text-sm font-semibold" style={{ color: '#1E3A5F' }}>
    <span>{label}</span>
    {children}
  </label>
)

const ResumeForm = ({ resume, actions }) => {
  return (
    <Stepper backButtonText="Back" nextButtonText="Continue">

      {/* Step 1: Personal Information */}
      <Step label="Personal">
        <StepHeading Icon={IconUser} title="Personal Information" subtitle="Your contact details and online presence" />
        <div className="grid gap-2 sm:grid-cols-2">
          <InputGroup label="Full Name">
            <input className="form-input" value={resume.personal.fullName}
              onChange={(e) => actions.updatePersonal('fullName', e.target.value)} />
          </InputGroup>
          <InputGroup label="Email">
            <input className="form-input" type="email" value={resume.personal.email}
              onChange={(e) => actions.updatePersonal('email', e.target.value)} />
          </InputGroup>
          <InputGroup label="Phone">
            <input className="form-input" value={resume.personal.phone}
              onChange={(e) => actions.updatePersonal('phone', e.target.value)} />
          </InputGroup>
          <InputGroup label="Location">
            <input className="form-input" value={resume.personal.location}
              onChange={(e) => actions.updatePersonal('location', e.target.value)} />
          </InputGroup>
          <InputGroup label="LinkedIn">
            <input className="form-input" value={resume.personal.linkedin}
              onChange={(e) => actions.updatePersonal('linkedin', e.target.value)} />
          </InputGroup>
          <InputGroup label="Portfolio / Website">
            <input className="form-input" value={resume.personal.website}
              onChange={(e) => actions.updatePersonal('website', e.target.value)} />
          </InputGroup>
        </div>
      </Step>

      {/* Step 2: Professional Summary */}
      <Step label="Summary">
        <StepHeading Icon={IconEdit} title="Professional Summary" subtitle="A short pitch about yourself" />
        <textarea
          className="form-input min-h-28 w-full"
          value={resume.summary}
          onChange={(e) => actions.updateSummary(e.target.value)}
          placeholder="Write a concise professional summary highlighting your expertise and goals..."
        />
      </Step>

      {/* Step 3: Education */}
      <Step label="Education">
        <StepHeading Icon={IconGrad} title="Education" subtitle="Your academic background" />
        <div className="space-y-2">
          {resume.education.map((item) => (
            <div key={item.id} className="rounded-xl p-2.5" style={{ border: '1px solid #D0DFF0', backgroundColor: '#F8FBFF' }}>
              <div className="mb-1.5 grid gap-1.5 sm:grid-cols-2">
                <input className="form-input" value={item.institution} placeholder="Institution"
                  onChange={(e) => actions.updateSectionItem('education', item.id, 'institution', e.target.value)} />
                <input className="form-input" value={item.degree} placeholder="Degree"
                  onChange={(e) => actions.updateSectionItem('education', item.id, 'degree', e.target.value)} />
                <input className="form-input" value={item.startYear} placeholder="Start Year"
                  onChange={(e) => actions.updateSectionItem('education', item.id, 'startYear', e.target.value)} />
                <input className="form-input" value={item.endYear} placeholder="End Year"
                  onChange={(e) => actions.updateSectionItem('education', item.id, 'endYear', e.target.value)} />
              </div>
              <button type="button" className="text-xs font-semibold text-rose-500 hover:text-rose-700"
                onClick={() => actions.removeSectionItem('education', item.id)}>Remove</button>
            </div>
          ))}
          <button type="button" className="btn-secondary" onClick={() => actions.addSectionItem('education')}>
            + Add Education
          </button>
        </div>
      </Step>

      {/* Step 4: Work Experience */}
      <Step label="Experience">
        <StepHeading Icon={IconBriefcase} title="Work Experience" subtitle="Your employment history" />
        <div className="space-y-2">
          {resume.experience.map((item) => (
            <div key={item.id} className="rounded-xl p-2.5" style={{ border: '1px solid #D0DFF0', backgroundColor: '#F8FBFF' }}>
              <div className="mb-1.5 grid gap-1.5 sm:grid-cols-2">
                <input className="form-input" value={item.company} placeholder="Company"
                  onChange={(e) => actions.updateSectionItem('experience', item.id, 'company', e.target.value)} />
                <input className="form-input" value={item.position} placeholder="Position"
                  onChange={(e) => actions.updateSectionItem('experience', item.id, 'position', e.target.value)} />
                <input className="form-input sm:col-span-2" value={item.duration} placeholder="Duration (e.g. Jan 2022 - Present)"
                  onChange={(e) => actions.updateSectionItem('experience', item.id, 'duration', e.target.value)} />
                <textarea className="form-input min-h-20 sm:col-span-2" value={item.description} placeholder="Key responsibilities and achievements"
                  onChange={(e) => actions.updateSectionItem('experience', item.id, 'description', e.target.value)} />
              </div>
              <button type="button" className="text-xs font-semibold text-rose-500 hover:text-rose-700"
                onClick={() => actions.removeSectionItem('experience', item.id)}>Remove</button>
            </div>
          ))}
          <button type="button" className="btn-secondary" onClick={() => actions.addSectionItem('experience')}>
            + Add Experience
          </button>
        </div>
      </Step>

      {/* Step 5: Skills */}
      <Step label="Skills">
        <StepHeading Icon={IconBolt} title="Skills" subtitle="Technologies, tools and competencies" />
        <SkillInput skills={resume.skills} onAdd={actions.addSkill} onRemove={actions.removeSkill} />
      </Step>

      {/* Step 6: Projects */}
      <Step label="Projects">
        <StepHeading Icon={IconRocket} title="Projects" subtitle="Personal or professional projects" />
        <div className="space-y-2">
          {resume.projects.map((item) => (
            <div key={item.id} className="rounded-xl p-2.5" style={{ border: '1px solid #D0DFF0', backgroundColor: '#F8FBFF' }}>
              <div className="mb-1.5 grid gap-1.5">
                <input className="form-input" value={item.title} placeholder="Project Title"
                  onChange={(e) => actions.updateSectionItem('projects', item.id, 'title', e.target.value)} />
                <textarea className="form-input min-h-20" value={item.description} placeholder="What did you build and what impact did it have?"
                  onChange={(e) => actions.updateSectionItem('projects', item.id, 'description', e.target.value)} />
                <input className="form-input" value={item.technologies} placeholder="Technologies Used (e.g. React, Node.js, PostgreSQL)"
                  onChange={(e) => actions.updateSectionItem('projects', item.id, 'technologies', e.target.value)} />
              </div>
              <button type="button" className="text-xs font-semibold text-rose-500 hover:text-rose-700"
                onClick={() => actions.removeSectionItem('projects', item.id)}>Remove</button>
            </div>
          ))}
          <button type="button" className="btn-secondary" onClick={() => actions.addSectionItem('projects')}>
            + Add Project
          </button>
        </div>
      </Step>

      {/* Step 7: Certifications & Languages */}
      <Step label="Extras">
        <StepHeading Icon={IconAward} title="Certifications & Languages" subtitle="Optional extras to stand out" />

        <p className="mb-2 text-xs font-bold uppercase tracking-widest" style={{ color: '#4A7FA5' }}>Certifications</p>
        <div className="mb-3 space-y-2">
          {resume.certifications.map((item) => (
            <div key={item.id} className="rounded-xl p-2.5" style={{ border: '1px solid #D0DFF0', backgroundColor: '#F8FBFF' }}>
              <div className="mb-1.5 grid gap-1.5 sm:grid-cols-3">
                <input className="form-input" value={item.name} placeholder="Certification"
                  onChange={(e) => actions.updateSectionItem('certifications', item.id, 'name', e.target.value)} />
                <input className="form-input" value={item.issuer} placeholder="Issuer"
                  onChange={(e) => actions.updateSectionItem('certifications', item.id, 'issuer', e.target.value)} />
                <input className="form-input" value={item.year} placeholder="Year"
                  onChange={(e) => actions.updateSectionItem('certifications', item.id, 'year', e.target.value)} />
              </div>
              <button type="button" className="text-xs font-semibold text-rose-500 hover:text-rose-700"
                onClick={() => actions.removeSectionItem('certifications', item.id)}>Remove</button>
            </div>
          ))}
          <button type="button" className="btn-secondary" onClick={() => actions.addSectionItem('certifications')}>
            + Add Certification
          </button>
        </div>

        <p className="mb-2 text-xs font-bold uppercase tracking-widest" style={{ color: '#4A7FA5' }}>Languages</p>
        <div className="space-y-2">
          {resume.languages.map((item) => (
            <div key={item.id} className="rounded-xl p-2.5" style={{ border: '1px solid #D0DFF0', backgroundColor: '#F8FBFF' }}>
              <div className="mb-1.5 grid gap-1.5 sm:grid-cols-2">
                <input className="form-input" value={item.name} placeholder="Language"
                  onChange={(e) => actions.updateSectionItem('languages', item.id, 'name', e.target.value)} />
                <input className="form-input" value={item.proficiency} placeholder="Proficiency (e.g. Native, Fluent)"
                  onChange={(e) => actions.updateSectionItem('languages', item.id, 'proficiency', e.target.value)} />
              </div>
              <button type="button" className="text-xs font-semibold text-rose-500 hover:text-rose-700"
                onClick={() => actions.removeSectionItem('languages', item.id)}>Remove</button>
            </div>
          ))}
          <button type="button" className="btn-secondary" onClick={() => actions.addSectionItem('languages')}>
            + Add Language
          </button>
        </div>
      </Step>

    </Stepper>
  )
}

export default ResumeForm