const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000'

const formatFastApiError = (payload) => {
  if (!payload || !Array.isArray(payload.detail)) return null

  const firstIssue = payload.detail[0]
  if (!firstIssue) return null

  const path = Array.isArray(firstIssue.loc) ? firstIssue.loc.join('.') : 'request body'
  const message = firstIssue.msg || 'Invalid request payload'
  return `${path}: ${message}`
}

const request = async (path, options = {}) => {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  })

  if (!response.ok) {
    let details = ''
    try {
      const errorPayload = await response.json()
      details = formatFastApiError(errorPayload) || errorPayload?.message || ''
    } catch {
      details = ''
    }

    const suffix = details ? ` - ${details}` : ''
    throw new Error(`API request failed: ${response.status}${suffix}`)
  }

  const contentType = response.headers.get('content-type') || ''
  if (contentType.includes('application/json')) {
    return response.json()
  }
  return response.blob()
}

export const fetchTemplates = () => request('/templates')

export const generateResume = (payload) =>
  request('/generate-resume', {
    method: 'POST',
    body: JSON.stringify(payload),
  })

export const exportResumePdf = (payload) =>
  request('/export-pdf', {
    method: 'POST',
    body: JSON.stringify(payload),
    headers: { Accept: 'application/pdf' },
  })
