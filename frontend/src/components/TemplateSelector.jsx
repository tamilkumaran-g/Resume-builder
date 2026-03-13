const templates = [
  { id: 'minimal', title: 'Minimal Professional' },
  { id: 'sidebar', title: 'Modern Sidebar' },
  { id: 'accent', title: 'Creative Accent' },
]

const themeColors = [
  { id: 'slate', name: 'Slate', swatch: '#334155' },
  { id: 'teal', name: 'Teal', swatch: '#0f766e' },
  { id: 'blue', name: 'Blue', swatch: '#1d4ed8' },
  { id: 'emerald', name: 'Emerald', swatch: '#047857' },
  { id: 'rose', name: 'Rose', swatch: '#be123c' },
]

const TemplateSelector = ({ activeTemplate, activeTheme, onTemplateChange, onThemeChange }) => {
  return (
    <div
      className="grid gap-4 rounded-2xl p-4 lg:grid-cols-2"
      style={{ border: '1px solid #D0DFF0', backgroundColor: '#FFFFFF', boxShadow: '0 2px 12px rgba(15,31,53,0.07)' }}
    >
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: '#4A7FA5' }}>Templates</p>
        <div className="grid gap-2 sm:grid-cols-3">
          {templates.map((template) => (
            <button
              key={template.id}
              type="button"
              onClick={() => onTemplateChange(template.id)}
              className="rounded-xl border p-3 text-left text-sm font-medium transition"
              style={activeTemplate === template.id
                ? { borderColor: '#1E3A5F', backgroundColor: '#1E3A5F', color: '#FFFFFF' }
                : { borderColor: '#D0DFF0', backgroundColor: '#F5F8FC', color: '#1E3A5F' }
              }
            >
              {template.title}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: '#4A7FA5' }}>Theme Color</p>
        <div className="flex flex-wrap gap-2">
          {themeColors.map((theme) => (
            <button
              key={theme.id}
              type="button"
              onClick={() => onThemeChange(theme.id)}
              className="flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition"
              style={activeTheme === theme.id
                ? { borderColor: '#1E3A5F', backgroundColor: '#1E3A5F', color: '#FFFFFF' }
                : { borderColor: '#D0DFF0', backgroundColor: '#FFFFFF', color: '#1E3A5F' }
              }
            >
              <span
                aria-hidden="true"
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: theme.swatch }}
              />
              {theme.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TemplateSelector
