const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

class ApiClient {
    constructor(baseUrl) {
        this.baseUrl = baseUrl;
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseUrl}${endpoint}`;
        const config = {
            headers: { 'Content-Type': 'application/json', ...options.headers },
            ...options,
        };

        if (config.body && typeof config.body === 'object') {
            config.body = JSON.stringify(config.body);
        }

        const response = await fetch(url, config);
        const data = await response.json();

        if (!response.ok) {
            const error = new Error(data.error || 'API request failed');
            error.status = response.status;
            error.data = data;
            throw error;
        }

        return data;
    }

    get(endpoint) { return this.request(endpoint); }
    post(endpoint, body) { return this.request(endpoint, { method: 'POST', body }); }
    put(endpoint, body) { return this.request(endpoint, { method: 'PUT', body }); }
    patch(endpoint, body) { return this.request(endpoint, { method: 'PATCH', body }); }
    delete(endpoint) { return this.request(endpoint, { method: 'DELETE' }); }
}

const api = new ApiClient(BASE);

// ─── Project ────────────────────────────────────────────
export const projectApi = {
    get: (id) => api.get(`/projects/${id}`),
    update: (id, data) => api.put(`/projects/${id}`, data),
    dashboard: (id) => api.get(`/projects/${id}/dashboard`),
};

// ─── Scenes ─────────────────────────────────────────────
export const sceneApi = {
    list: (projectId, params = '') => api.get(`/scenes/project/${projectId}${params ? '?' + params : ''}`),
    get: (id) => api.get(`/scenes/${id}`),
    create: (projectId, data) => api.post(`/scenes/project/${projectId}`, data),
    update: (id, data) => api.put(`/scenes/${id}`, data),
    delete: (id) => api.delete(`/scenes/${id}`),
    bulkDelete: (ids) => api.post('/scenes/bulk-delete', { ids }),
    analyze: (id) => api.post(`/scenes/${id}/analyze`),
    breakdown: (text) => api.post('/scenes/breakdown', { text }),
};

// ─── Shoot Days ─────────────────────────────────────────
export const shootDayApi = {
    list: (projectId, params = '') => api.get(`/shoot-days/project/${projectId}${params ? '?' + params : ''}`),
    get: (id) => api.get(`/shoot-days/${id}`),
    create: (projectId, data) => api.post(`/shoot-days/project/${projectId}`, data),
    update: (id, data) => api.put(`/shoot-days/${id}`, data),
    delete: (id) => api.delete(`/shoot-days/${id}`),
    reorder: (id, sceneIds) => api.patch(`/shoot-days/${id}/reorder`, { sceneIds }),
    assignScene: (id, sceneId) => api.post(`/shoot-days/${id}/assign`, { sceneId }),
    unassignScene: (id, sceneId) => api.post(`/shoot-days/${id}/unassign`, { sceneId }),
    optimize: (id) => api.post(`/shoot-days/${id}/optimize`),
    detectConflicts: (projectId) => api.post(`/shoot-days/project/${projectId}/conflicts`),
};

// ─── Call Sheets ────────────────────────────────────────
export const callSheetApi = {
    list: (projectId) => api.get(`/call-sheets/project/${projectId}`),
    get: (id) => api.get(`/call-sheets/${id}`),
    create: (projectId, data) => api.post(`/call-sheets/project/${projectId}`, data),
    update: (id, data) => api.put(`/call-sheets/${id}`, data),
    delete: (id) => api.delete(`/call-sheets/${id}`),
    send: (id) => api.post(`/call-sheets/${id}/send`),
    generateSummary: (id) => api.post(`/call-sheets/${id}/ai-summary`),
};

// ─── Cast ───────────────────────────────────────────────
export const castApi = {
    list: (projectId, params = '') => api.get(`/cast/project/${projectId}${params ? '?' + params : ''}`),
    get: (id) => api.get(`/cast/${id}`),
    create: (projectId, data) => api.post(`/cast/project/${projectId}`, data),
    update: (id, data) => api.put(`/cast/${id}`, data),
    delete: (id) => api.delete(`/cast/${id}`),
};

// ─── Crew ───────────────────────────────────────────────
export const crewApi = {
    list: (projectId, params = '') => api.get(`/crew/project/${projectId}${params ? '?' + params : ''}`),
    get: (id) => api.get(`/crew/${id}`),
    create: (projectId, data) => api.post(`/crew/project/${projectId}`, data),
    update: (id, data) => api.put(`/crew/${id}`, data),
    delete: (id) => api.delete(`/crew/${id}`),
};

// ─── Locations ──────────────────────────────────────────
export const locationApi = {
    list: (projectId) => api.get(`/locations/project/${projectId}`),
    get: (id) => api.get(`/locations/${id}`),
    create: (projectId, data) => api.post(`/locations/project/${projectId}`, data),
    update: (id, data) => api.put(`/locations/${id}`, data),
    delete: (id) => api.delete(`/locations/${id}`),
};

export default api;
