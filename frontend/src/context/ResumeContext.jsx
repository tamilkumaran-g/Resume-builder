import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'

const STORAGE_KEY = 'resume_builder_data_v1'
const UI_STORAGE_KEY = 'resume_builder_ui_v1'

const createId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID()
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

const defaultResumeData = {
  personal: {
    fullName: 'Your Name',
    email: 'you@email.com',
    phone: '+1 000 000 0000',
    location: 'City, Country',
    linkedin: 'linkedin.com/in/yourname',
    website: 'yourportfolio.com',
  },
  summary:
    'Results-driven professional with a passion for solving business problems through technology and collaboration.',
  education: [
    {
      id: createId(),
      institution: 'University Name',
      degree: 'Bachelor of Science in Computer Science',
      startYear: '2019',
      endYear: '2023',
    },
  ],
  experience: [
    {
      id: createId(),
      company: 'Company Name',
      position: 'Software Engineer',
      duration: '2023 - Present',
      description: 'Built scalable web applications, improved performance, and collaborated with cross-functional teams.',
    },
  ],
  skills: ['React', 'FastAPI', 'Tailwind CSS', 'REST APIs'],
  projects: [
    {
      id: createId(),
      title: 'Resume Builder',
      description: 'Developed a resume builder with live preview and PDF export.',
      technologies: 'React, FastAPI, Tailwind',
    },
  ],
  certifications: [
    {
      id: createId(),
      name: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      year: '2024',
    },
  ],
  languages: [
    {
      id: createId(),
      name: 'English',
      proficiency: 'Professional',
    },
  ],
  template: 'minimal',
  themeColor: 'slate',
}

const defaultUIState = {
  darkMode: false,
}

const sectionTemplates = {
  education: { institution: '', degree: '', startYear: '', endYear: '' },
  experience: { company: '', position: '', duration: '', description: '' },
  projects: { title: '', description: '', technologies: '' },
  certifications: { name: '', issuer: '', year: '' },
  languages: { name: '', proficiency: '' },
}

const ResumeContext = createContext(null)

const readStoredData = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultResumeData
    return { ...defaultResumeData, ...JSON.parse(raw) }
  } catch {
    return defaultResumeData
  }
}

const readStoredUI = () => {
  try {
    const raw = localStorage.getItem(UI_STORAGE_KEY)
    if (!raw) return defaultUIState
    return { ...defaultUIState, ...JSON.parse(raw) }
  } catch {
    return defaultUIState
  }
}

export const ResumeProvider = ({ children }) => {
  const [resumeData, setResumeData] = useState(readStoredData)
  const [darkMode, setDarkMode] = useState(() => readStoredUI().darkMode)

  // Debounce localStorage writes — no main-thread blocking on every keystroke
  const saveTimer = useRef(null)
  useEffect(() => {
    clearTimeout(saveTimer.current)
    saveTimer.current = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(resumeData))
    }, 700)
    return () => clearTimeout(saveTimer.current)
  }, [resumeData])

  useEffect(() => {
    localStorage.setItem(UI_STORAGE_KEY, JSON.stringify({ darkMode }))
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  const updatePersonal = useCallback((field, value) => {
    setResumeData((prev) => ({
      ...prev,
      personal: { ...prev.personal, [field]: value },
    }))
  }, [])

  const updateSummary = useCallback((value) => {
    setResumeData((prev) => ({ ...prev, summary: value }))
  }, [])

  const addSectionItem = useCallback((section) => {
    const template = sectionTemplates[section]
    if (!template) return
    setResumeData((prev) => ({
      ...prev,
      [section]: [...prev[section], { id: createId(), ...template }],
    }))
  }, [])

  const updateSectionItem = useCallback((section, id, field, value) => {
    setResumeData((prev) => ({
      ...prev,
      [section]: prev[section].map((item) =>
        item.id === id ? { ...item, [field]: value } : item,
      ),
    }))
  }, [])

  const removeSectionItem = useCallback((section, id) => {
    setResumeData((prev) => ({
      ...prev,
      [section]: prev[section].filter((item) => item.id !== id),
    }))
  }, [])

  const addSkill = useCallback((skill) => {
    if (!skill.trim()) return
    setResumeData((prev) => {
      const normalized = skill.trim()
      if (prev.skills.includes(normalized)) return prev
      return { ...prev, skills: [...prev.skills, normalized] }
    })
  }, [])

  const removeSkill = useCallback((skill) => {
    setResumeData((prev) => ({
      ...prev,
      skills: prev.skills.filter((item) => item !== skill),
    }))
  }, [])

  const setTemplate = useCallback((template) => {
    setResumeData((prev) => ({ ...prev, template }))
  }, [])

  const setThemeColor = useCallback((themeColor) => {
    setResumeData((prev) => ({ ...prev, themeColor }))
  }, [])

  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev) => !prev)
  }, [])

  const completion = useMemo(() => {
    const checks = [
      Boolean(resumeData.personal.fullName.trim()),
      Boolean(resumeData.personal.email.trim()),
      Boolean(resumeData.personal.phone.trim()),
      Boolean(resumeData.summary.trim()),
      resumeData.education.length > 0,
      resumeData.experience.length > 0,
      resumeData.skills.length > 0,
      resumeData.projects.length > 0,
    ]

    const completed = checks.filter(Boolean).length
    return Math.round((completed / checks.length) * 100)
  }, [resumeData])

  const value = {
    resumeData,
    darkMode,
    completion,
    updatePersonal,
    updateSummary,
    addSectionItem,
    updateSectionItem,
    removeSectionItem,
    addSkill,
    removeSkill,
    setTemplate,
    setThemeColor,
    toggleDarkMode,
  }

  return <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>
}

export const useResume = () => {
  const context = useContext(ResumeContext)
  if (!context) {
    throw new Error('useResume must be used within a ResumeProvider')
  }
  return context
}
