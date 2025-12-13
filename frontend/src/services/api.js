import axios from 'axios'

const api = axios.create({
	baseURL: 'http://localhost:8000/api',
	timeout: 5000,
})

export async function startSimulation(config) {
	const res = await api.post('/simulation/start', config)
	return res.data
}

export async function getStatus() {
	const res = await api.get('/simulation/status')
	return res.data
}

export default api
