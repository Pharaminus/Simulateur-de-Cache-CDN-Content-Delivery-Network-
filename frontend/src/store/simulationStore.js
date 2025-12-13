import { create } from 'zustand'

const useSimulationStore = create((set, get) => ({
	config: {
		cache_size: 100,
		algorithm: 'LRU',
		traffic_pattern: 'uniform',
	},
	status: 'idle',
	metrics: [],
	events: [],
	// sample nodes representing origin and edge servers
	nodes: [
		{ id: 'origin-1', type: 'origin', location: 'datacenter', resources: 1000 },
		{ id: 'edge-1', type: 'edge', location: 'paris', cache_size: 100, cache_entries: [], hits: 0, misses: 0 },
		{ id: 'edge-2', type: 'edge', location: 'lyon', cache_size: 80, cache_entries: [], hits: 0, misses: 0 },
		{ id: 'edge-3', type: 'edge', location: 'marseille', cache_size: 120, cache_entries: [], hits: 0, misses: 0 },
	],

	setConfig: (patch) => set({ config: { ...get().config, ...patch } }),
	setStatus: (s) => set({ status: s }),
	pushEvent: (e) => set({ events: [...get().events.slice(-199), typeof e === 'string' ? e : JSON.stringify(e)] }),
	pushMetric: (m) => set({ metrics: [...get().metrics.slice(-499), m] }),
	// nodes helpers
	setNodes: (nodes) => set({ nodes }),
	updateNode: (id, patch) => set({ nodes: get().nodes.map(n => n.id === id ? { ...n, ...patch } : n) }),
	getNode: (id) => get().nodes.find(n => n.id === id),

	clear: () => set({ metrics: [], events: [], status: 'idle' }),
}))

export default useSimulationStore
