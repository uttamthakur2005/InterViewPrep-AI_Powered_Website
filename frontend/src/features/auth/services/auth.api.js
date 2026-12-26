import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL ?? ''

export async function registerUser(formData) {
  try {

    const response = await axios.post(`${API_URL}/users/register`, formData, { withCredentials: true })
    return response.data

  } catch (error) {
    throw new Error(error.response?.data?.message || error.response?.data?.errors || error.message)
  }
}

export async function loginUser(formData) {
  try {

    const response = await axios.post(`${API_URL}/users/login`, formData, { withCredentials: true })
    return response.data

  } catch (error) {
    throw new Error(error.response?.data?.message || error.response?.data?.errors || error.message)
  }
}

export async function logoutUser() {
  try {
    const response = await axios.get(`${API_URL}/users/logout`, { withCredentials: true })
    return response.data
  } catch (error) {
    throw new Error(error.response?.data?.message || error.response?.data?.errors || error.message)
  }
}

export async function getMe() {
  try {
    const response = await axios.get(`${API_URL}/users/get-me`, { withCredentials: true })
    return response.data
  } catch (error) {
    throw new Error(error.response?.data?.message || error.response?.data?.errors || error.message)
  }
}
