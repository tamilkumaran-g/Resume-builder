import { memo } from 'react'
import TemplateOne from '../templates/TemplateOne'
import TemplateTwo from '../templates/TemplateTwo'
import TemplateThree from '../templates/TemplateThree'

const themeMap = {
  slate: '#334155',
  teal: '#0f766e',
  blue: '#1d4ed8',
  emerald: '#047857',
  rose: '#be123c',
}

const templateMap = {
  minimal: TemplateOne,
  sidebar: TemplateTwo,
  accent: TemplateThree,
}

const ResumePreview = memo(({ data }) => {
  const SelectedTemplate = templateMap[data.template] || TemplateOne
  const accent = themeMap[data.themeColor] || themeMap.slate

  return (
    <div className="preview-shell rounded-3xl p-4">
      <SelectedTemplate data={data} accent={accent} />
    </div>
  )
})

ResumePreview.displayName = 'ResumePreview'

export default ResumePreview
