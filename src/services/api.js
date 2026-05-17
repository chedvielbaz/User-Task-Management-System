import axios from 'axios'

export const API_BASE = 'https://jsonplaceholder.typicode.com'

const usersUrl = `${API_BASE}/users`

export const fetchUsers = async () => {
  const response = await axios.get(usersUrl)
  return response.data
}

export const fetchUserById = async (id) => {
  const response = await axios.get(`${API_BASE}/users/${id}`)
  return response.data
}

export const createUser = async ({ name, email }) => {
  const response = await axios.post(usersUrl, { name, email })
  return response.data
}

export const fetchTodos = async () => {
  const response = await axios.get(`${API_BASE}/todos`)
  return response.data
}
