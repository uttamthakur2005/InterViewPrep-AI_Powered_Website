import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL ?? ''

function getRequestError(error) {
  if (error.response?.status === 401) {
    return new Error('Please log in to access your interview reports.')
  }

  return new Error(error.response?.data?.message || error.response?.data?.error || error.message)
}

export async function generateInterviewReport(formData) {
  try {
    const response = await axios.post(`${API_URL}/interview/generate`, formData, {
      withCredentials: true
    })
    return response.data.interViewReport
  } catch (error) {
    throw getRequestError(error)
  }
}

export async function getMyInterviewReports(page = 1, limit = 10) {
  try {
    const response = await axios.get(`${API_URL}/interview/reports`, {
      params: { page, limit },
      withCredentials: true
    })
    return response.data
  } catch (error) {
    throw getRequestError(error)
  }
}

export async function getInterviewReport(reportId) {
  try {
    const response = await axios.get(`${API_URL}/interview/reports/${reportId}`, {
      withCredentials: true
    })
    return response.data.report
  } catch (error) {
    throw getRequestError(error)
  }
}
