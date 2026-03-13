import { useState } from 'react'

const SkillInput = ({ skills, onAdd, onRemove }) => {
  const [skill, setSkill] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    onAdd(skill)
    setSkill('')
  }

  return (
    <div className="space-y-3">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="text"
          value={skill}
          onChange={(event) => setSkill(event.target.value)}
          className="form-input"
          placeholder="Add skill and press Enter"
        />
        <button type="submit" className="btn-secondary whitespace-nowrap">
          Add
        </button>
      </form>
      <div className="flex flex-wrap gap-2">
        {skills.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onRemove(item)}
            className="rounded-full border border-slate-300 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 transition hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700"
            title="Remove skill"
          >
            {item} x
          </button>
        ))}
      </div>
    </div>
  )
}

export default SkillInput
