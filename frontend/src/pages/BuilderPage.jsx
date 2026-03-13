import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import ResumeForm from '../components/ResumeForm'
import ResumePreview from '../components/ResumePreview'
import TemplateSelector from '../components/TemplateSelector'
import { useResume } from '../context/ResumeContext'
import { exportResumePdf, generateResume } from '../services/api'

const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((value || '').trim())

const validateBeforeBackend = (resumeData) => {
  const fullName = resumeData?.personal?.fullName?.trim()
  const phone = resumeData?.personal?.phone?.trim()
  const email = resumeData?.personal?.email?.trim()

  if (!fullName) return 'Please enter your full name before syncing or exporting from backend.'
  if (!phone) return 'Please enter your phone number before syncing or exporting from backend.'
  if (!email) return 'Please enter your email before syncing or exporting from backend.'
  if (!isValidEmail(email)) return 'Please enter a valid email address (example: name@example.com).'

  return null
}

const PX_PER_MM = 96 / 25.4
const PAGE_WIDTH_MM = 210
const PAGE_HEIGHT_MM = 297
const PAGE_MARGIN_MM = 10
const PRINTABLE_WIDTH_PX = (PAGE_WIDTH_MM - PAGE_MARGIN_MM * 2) * PX_PER_MM
const PRINTABLE_HEIGHT_PX = (PAGE_HEIGHT_MM - PAGE_MARGIN_MM * 2) * PX_PER_MM

const BuilderPage = () => {
  const previewRef = useRef(null)
  const [isSyncing, setIsSyncing] = useState(false)
  const [statusMessage, setStatusMessage] = useState('All changes auto-saved locally.')

  const {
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
  } = useResume()

  const [previewData, setPreviewData] = useState(resumeData)
  useEffect(() => {
    const timer = setTimeout(() => setPreviewData(resumeData), 250)
    return () => clearTimeout(timer)
  }, [resumeData])

  const formActions = {
    updatePersonal,
    updateSummary,
    addSectionItem,
    updateSectionItem,
    removeSectionItem,
    addSkill,
    removeSkill,
  }

  const downloadResume = () => {
    const source = document.querySelector('[data-resume-paper="true"]')
    if (!source) {
      setStatusMessage('Preview not ready - please wait a moment and try again.')
      return
    }

    const existing = document.getElementById('resume-print-target')
    if (existing) existing.remove()

    const printTarget = document.createElement('div')
    printTarget.id = 'resume-print-target'

    const printFrame = document.createElement('div')
    printFrame.className = 'resume-print-frame'

    const clone = source.cloneNode(true)
    clone.style.width = `${PRINTABLE_WIDTH_PX}px`
    clone.style.minHeight = '0'
    clone.style.height = 'auto'
    clone.style.boxShadow = 'none'
    clone.style.transformOrigin = 'top center'

    printFrame.appendChild(clone)
    printTarget.appendChild(printFrame)
    document.body.appendChild(printTarget)

    const contentHeight = clone.scrollHeight
    const scale = Math.min(1, PRINTABLE_HEIGHT_PX / contentHeight)
    clone.style.transform = `scale(${scale})`
    printFrame.style.width = `${PRINTABLE_WIDTH_PX}px`
    printFrame.style.height = `${Math.min(contentHeight * scale, PRINTABLE_HEIGHT_PX)}px`

    setStatusMessage('Opening print dialog - choose Save as PDF. The resume is scaled to one page.')

    const afterPrint = () => {
      document.getElementById('resume-print-target')?.remove()
      window.removeEventListener('afterprint', afterPrint)
      setStatusMessage('All changes auto-saved locally.')
    }
    window.addEventListener('afterprint', afterPrint)

    setTimeout(() => window.print(), 120)
  }

  const syncWithBackend = async () => {
    const validationMessage = validateBeforeBackend(resumeData)
    if (validationMessage) {
      setStatusMessage(validationMessage)
      return
    }

    setIsSyncing(true)
    setStatusMessage('Syncing resume with backend...')
    try {
      await generateResume(resumeData)
      setStatusMessage('Resume synced successfully.')
    } catch (error) {
      setStatusMessage(error?.message || 'Sync failed. Check if backend is running on port 8000.')
    } finally {
      setIsSyncing(false)
    }
  }

  const downloadServerPdf = async () => {
    const validationMessage = validateBeforeBackend(resumeData)
    if (validationMessage) {
      setStatusMessage(validationMessage)
      return
    }

    setIsSyncing(true)
    setStatusMessage('Generating server PDF...')

    try {
      const blob = await exportResumePdf(resumeData)
      const url = window.URL.createObjectURL(blob)
      const anchor = document.createElement('a')
      anchor.href = url
      anchor.download = `${resumeData.personal.fullName || 'resume'}-server.pdf`
      anchor.click()
      window.URL.revokeObjectURL(url)
      setStatusMessage('Server PDF downloaded successfully.')
    } catch (error) {
      setStatusMessage(error?.message || 'Server PDF failed. Check backend dependencies.')
    } finally {
      setIsSyncing(false)
    }
  }

  return (
    <main
      className="min-h-screen"
      style={darkMode ? { backgroundColor: '#0A1628', color: '#E2EBF5' } : { backgroundColor: '#F5F8FC', color: '#0F1F35' }}
    >
      <div className="mx-auto max-w-375 px-4 py-6 sm:px-6 lg:px-8">
        <header
          className="mb-6 rounded-3xl p-5 shadow-sm"
          style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #D0DFF0',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <Link
                to="/"
                className="text-xs font-semibold uppercase tracking-[0.2em] transition"
                style={{ color: '#4A7FA5' }}
              >
                ← Back to Home
              </Link>
              <h1 className="text-2xl font-black" style={{ color: '#0F1F35' }}>Resume Builder Workspace</h1>
            </div>
            <button type="button" className="btn-secondary" onClick={toggleDarkMode}>
              {darkMode ? 'Light Mode' : 'Dark Mode'}
            </button>
          </div>

          <div className="mt-4">
            <div className="mb-1 flex items-center justify-between text-xs font-semibold" style={{ color: '#4A7FA5' }}>
              <span>Profile Completion</span>
              <span>{completion}%</span>
            </div>
            <div className="h-2 rounded-full" style={{ backgroundColor: '#D0DFF0' }}>
              <div className="h-2 rounded-full" style={{ width: `${completion}%`, backgroundColor: '#1E3A5F' }} />
            </div>
          </div>
        </header>

        <TemplateSelector
          activeTemplate={resumeData.template}
          activeTheme={resumeData.themeColor}
          onTemplateChange={setTemplate}
          onThemeChange={setThemeColor}
        />

        <div className="mt-5 grid gap-6 xl:grid-cols-[1.05fr_1fr]">
          <section className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <button type="button" className="btn-primary" onClick={downloadResume}>
                Download Resume
              </button>
              <button type="button" className="btn-secondary" disabled={isSyncing} onClick={syncWithBackend}>
                {isSyncing ? 'Syncing...' : 'Sync Resume'}
              </button>
              <button type="button" className="btn-secondary" disabled={isSyncing} onClick={downloadServerPdf}>
                Backend PDF
              </button>
            </div>
            <p className="text-xs" style={{ color: '#4A7FA5' }}>{statusMessage}</p>
            <ResumeForm resume={resumeData} actions={formActions} />
          </section>

          <section ref={previewRef} className="rounded-3xl p-3" style={{ border: '1px solid #D0DFF0' }}>
            <ResumePreview data={previewData} />
          </section>
        </div>
      </div>
    </main>
  )
}

export default BuilderPage
