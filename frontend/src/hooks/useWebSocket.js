import { useEffect, useRef, useState } from 'react'

export default function useWebSocket({ url, onMessage }) {
	const wsRef = useRef(null)
	const [connected, setConnected] = useState(false)

	useEffect(() => {
		let ws
		try {
			ws = new WebSocket(url)
			ws.onopen = () => setConnected(true)
			ws.onmessage = (ev) => {
				try {
					const data = ev.data
					if (onMessage) onMessage(data)
				} catch (e) {
					console.error('ws message parse', e)
				}
			}
			ws.onclose = () => setConnected(false)
			ws.onerror = () => setConnected(false)
			wsRef.current = ws
		} catch (e) {
			console.error('WebSocket init error', e)
		}

		return () => {
			try {
				ws && ws.close()
			} catch (e) {}
		}
	}, [url])

	function send(payload) {
		try {
			if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
				wsRef.current.send(payload)
			}
		} catch (e) {
			console.error('ws send error', e)
		}
	}

	return { send, connected }
}

