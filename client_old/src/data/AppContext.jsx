import { createContext, useContext, useReducer, useCallback, useEffect, useState } from 'react';
import {
    sampleProject, sampleScenes, sampleCast, sampleCrew,
    sampleLocations, sampleShootDays, sampleCallSheets, generateId
} from './seedData';
import { projectApi, sceneApi, shootDayApi, callSheetApi, castApi, crewApi, locationApi } from '../services/api';

const AppContext = createContext(null);

// Check if backend is available
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const initialState = {
    project: sampleProject,
    scenes: sampleScenes,
    cast: sampleCast,
    crew: sampleCrew,
    locations: sampleLocations,
    shootDays: sampleShootDays,
    callSheets: sampleCallSheets,
};

function reducer(state, action) {
    switch (action.type) {
        // Full data load from API
        case 'LOAD_ALL':
            return { ...state, ...action.payload };
        case 'SET_PROJECT':
            return { ...state, project: action.payload };
        // Scenes
        case 'SET_SCENES':
            return { ...state, scenes: action.payload };
        case 'ADD_SCENE':
            return { ...state, scenes: [...state.scenes, action.payload] };
        case 'UPDATE_SCENE':
            return { ...state, scenes: state.scenes.map(s => (s._id || s.id) === (action.payload._id || action.payload.id) ? { ...s, ...action.payload } : s) };
        case 'DELETE_SCENE':
            return { ...state, scenes: state.scenes.filter(s => (s._id || s.id) !== action.payload) };
        // Shoot Days
        case 'SET_SHOOT_DAYS':
            return { ...state, shootDays: action.payload };
        case 'ADD_SHOOT_DAY':
            return { ...state, shootDays: [...state.shootDays, action.payload] };
        case 'UPDATE_SHOOT_DAY':
            return { ...state, shootDays: state.shootDays.map(d => (d._id || d.id) === (action.payload._id || action.payload.id) ? { ...d, ...action.payload } : d) };
        case 'DELETE_SHOOT_DAY':
            return { ...state, shootDays: state.shootDays.filter(d => (d._id || d.id) !== action.payload) };
        // Call Sheets
        case 'SET_CALL_SHEETS':
            return { ...state, callSheets: action.payload };
        case 'ADD_CALL_SHEET':
            return { ...state, callSheets: [...state.callSheets, action.payload] };
        case 'UPDATE_CALL_SHEET':
            return { ...state, callSheets: state.callSheets.map(cs => (cs._id || cs.id) === (action.payload._id || action.payload.id) ? { ...cs, ...action.payload } : cs) };
        case 'DELETE_CALL_SHEET':
            return { ...state, callSheets: state.callSheets.filter(cs => (cs._id || cs.id) !== action.payload) };
        // Cast
        case 'SET_CAST':
            return { ...state, cast: action.payload };
        case 'ADD_CAST':
            return { ...state, cast: [...state.cast, action.payload] };
        case 'UPDATE_CAST':
            return { ...state, cast: state.cast.map(c => (c._id || c.id) === (action.payload._id || action.payload.id) ? { ...c, ...action.payload } : c) };
        case 'DELETE_CAST':
            return { ...state, cast: state.cast.filter(c => (c._id || c.id) !== action.payload) };
        // Crew
        case 'SET_CREW':
            return { ...state, crew: action.payload };
        case 'ADD_CREW':
            return { ...state, crew: [...state.crew, action.payload] };
        case 'UPDATE_CREW':
            return { ...state, crew: state.crew.map(c => (c._id || c.id) === (action.payload._id || action.payload.id) ? { ...c, ...action.payload } : c) };
        case 'DELETE_CREW':
            return { ...state, crew: state.crew.filter(c => (c._id || c.id) !== action.payload) };
        // Locations
        case 'SET_LOCATIONS':
            return { ...state, locations: action.payload };
        case 'ADD_LOCATION':
            return { ...state, locations: [...state.locations, action.payload] };
        case 'UPDATE_LOCATION':
            return { ...state, locations: state.locations.map(l => (l._id || l.id) === (action.payload._id || action.payload.id) ? { ...l, ...action.payload } : l) };
        case 'DELETE_LOCATION':
            return { ...state, locations: state.locations.filter(l => (l._id || l.id) !== action.payload) };
        default:
            return state;
    }
}

export function AppProvider({ children }) {
    const [state, dispatch] = useReducer(reducer, initialState);
    const [apiMode, setApiMode] = useState(false);
    const [loading, setLoading] = useState(true);
    const [projectId, setProjectId] = useState(null);

    // Try to connect to backend on mount
    useEffect(() => {
        async function init() {
            try {
                const health = await fetch(`${API_URL}/health`);
                if (health.ok) {
                    setApiMode(true);
                    // Load project list / first project
                    // For now, we load from seed data and transition when project ID is available
                    console.log('[App] Backend connected — API mode active');
                }
            } catch {
                console.log('[App] Backend not available — using local data');
            }
            setLoading(false);
        }
        init();
    }, []);

    // Load from API when projectId is set
    useEffect(() => {
        if (!apiMode || !projectId) return;
        async function loadProject() {
            try {
                const [
                    { data: scenes },
                    { data: shootDays },
                    { data: callSheets },
                    { data: cast },
                    { data: crew },
                    { data: locations },
                    { data: project },
                ] = await Promise.all([
                    sceneApi.list(projectId),
                    shootDayApi.list(projectId),
                    callSheetApi.list(projectId),
                    castApi.list(projectId),
                    crewApi.list(projectId),
                    locationApi.list(projectId),
                    projectApi.get(projectId),
                ]);
                dispatch({ type: 'LOAD_ALL', payload: { project, scenes, shootDays, callSheets, cast, crew, locations } });
            } catch (err) {
                console.error('[App] Failed to load project data:', err);
            }
        }
        loadProject();
    }, [apiMode, projectId]);

    // Helper: get entity ID (supports both _id and id)
    const getId = (entity) => entity._id || entity.id;

    // ─── CRUD Actions ─────────────────────────────────────────────
    const addScene = useCallback(async (scene) => {
        if (apiMode && projectId) {
            try {
                const { data } = await sceneApi.create(projectId, scene);
                dispatch({ type: 'ADD_SCENE', payload: data });
                return data;
            } catch (err) { console.error(err); }
        } else {
            const newScene = { ...scene, id: generateId('sc') };
            dispatch({ type: 'ADD_SCENE', payload: newScene });
            return newScene;
        }
    }, [apiMode, projectId]);

    const updateScene = useCallback(async (scene) => {
        const id = getId(scene);
        if (apiMode) {
            try {
                const { data } = await sceneApi.update(id, scene);
                dispatch({ type: 'UPDATE_SCENE', payload: data });
                return data;
            } catch (err) { console.error(err); }
        } else {
            dispatch({ type: 'UPDATE_SCENE', payload: scene });
        }
    }, [apiMode]);

    const deleteScene = useCallback(async (id) => {
        if (apiMode) {
            try { await sceneApi.delete(id); } catch (err) { console.error(err); }
        }
        dispatch({ type: 'DELETE_SCENE', payload: id });
    }, [apiMode]);

    const addShootDay = useCallback(async (day) => {
        if (apiMode && projectId) {
            try {
                const { data } = await shootDayApi.create(projectId, day);
                dispatch({ type: 'ADD_SHOOT_DAY', payload: data });
                return data;
            } catch (err) { console.error(err); }
        } else {
            const newDay = { ...day, id: generateId('sd') };
            dispatch({ type: 'ADD_SHOOT_DAY', payload: newDay });
            return newDay;
        }
    }, [apiMode, projectId]);

    const updateShootDay = useCallback(async (day) => {
        const id = getId(day);
        if (apiMode) {
            try {
                const { data } = await shootDayApi.update(id, day);
                dispatch({ type: 'UPDATE_SHOOT_DAY', payload: data });
                return data;
            } catch (err) { console.error(err); }
        } else {
            dispatch({ type: 'UPDATE_SHOOT_DAY', payload: day });
        }
    }, [apiMode]);

    const deleteShootDay = useCallback(async (id) => {
        if (apiMode) {
            try { await shootDayApi.delete(id); } catch (err) { console.error(err); }
        }
        dispatch({ type: 'DELETE_SHOOT_DAY', payload: id });
    }, [apiMode]);

    const addCallSheet = useCallback(async (sheet) => {
        if (apiMode && projectId) {
            try {
                const { data } = await callSheetApi.create(projectId, sheet);
                dispatch({ type: 'ADD_CALL_SHEET', payload: data });
                return data;
            } catch (err) { console.error(err); }
        } else {
            const newSheet = { ...sheet, id: generateId('cs') };
            dispatch({ type: 'ADD_CALL_SHEET', payload: newSheet });
            return newSheet;
        }
    }, [apiMode, projectId]);

    const updateCallSheet = useCallback(async (sheet) => {
        const id = getId(sheet);
        if (apiMode) {
            try {
                const { data } = await callSheetApi.update(id, sheet);
                dispatch({ type: 'UPDATE_CALL_SHEET', payload: data });
                return data;
            } catch (err) { console.error(err); }
        } else {
            dispatch({ type: 'UPDATE_CALL_SHEET', payload: sheet });
        }
    }, [apiMode]);

    const deleteCallSheet = useCallback(async (id) => {
        if (apiMode) {
            try { await callSheetApi.delete(id); } catch (err) { console.error(err); }
        }
        dispatch({ type: 'DELETE_CALL_SHEET', payload: id });
    }, [apiMode]);

    const addCast = useCallback(async (member) => {
        if (apiMode && projectId) {
            try {
                const { data } = await castApi.create(projectId, member);
                dispatch({ type: 'ADD_CAST', payload: data });
                return data;
            } catch (err) { console.error(err); }
        } else {
            const newMember = { ...member, id: generateId('cast') };
            dispatch({ type: 'ADD_CAST', payload: newMember });
            return newMember;
        }
    }, [apiMode, projectId]);

    const updateCast = useCallback(async (member) => {
        const id = getId(member);
        if (apiMode) {
            try {
                const { data } = await castApi.update(id, member);
                dispatch({ type: 'UPDATE_CAST', payload: data });
            } catch (err) { console.error(err); }
        } else {
            dispatch({ type: 'UPDATE_CAST', payload: member });
        }
    }, [apiMode]);

    const deleteCast = useCallback(async (id) => {
        if (apiMode) {
            try { await castApi.delete(id); } catch (err) { console.error(err); }
        }
        dispatch({ type: 'DELETE_CAST', payload: id });
    }, [apiMode]);

    const addCrew = useCallback(async (member) => {
        if (apiMode && projectId) {
            try {
                const { data } = await crewApi.create(projectId, member);
                dispatch({ type: 'ADD_CREW', payload: data });
                return data;
            } catch (err) { console.error(err); }
        } else {
            const newMember = { ...member, id: generateId('crew') };
            dispatch({ type: 'ADD_CREW', payload: newMember });
            return newMember;
        }
    }, [apiMode, projectId]);

    const updateCrew = useCallback(async (member) => {
        const id = getId(member);
        if (apiMode) {
            try {
                const { data } = await crewApi.update(id, member);
                dispatch({ type: 'UPDATE_CREW', payload: data });
            } catch (err) { console.error(err); }
        } else {
            dispatch({ type: 'UPDATE_CREW', payload: member });
        }
    }, [apiMode]);

    const deleteCrew = useCallback(async (id) => {
        if (apiMode) {
            try { await crewApi.delete(id); } catch (err) { console.error(err); }
        }
        dispatch({ type: 'DELETE_CREW', payload: id });
    }, [apiMode]);

    const addLocation = useCallback(async (loc) => {
        if (apiMode && projectId) {
            try {
                const { data } = await locationApi.create(projectId, loc);
                dispatch({ type: 'ADD_LOCATION', payload: data });
                return data;
            } catch (err) { console.error(err); }
        } else {
            const newLoc = { ...loc, id: generateId('loc') };
            dispatch({ type: 'ADD_LOCATION', payload: newLoc });
            return newLoc;
        }
    }, [apiMode, projectId]);

    const updateLocation = useCallback(async (loc) => {
        const id = getId(loc);
        if (apiMode) {
            try {
                const { data } = await locationApi.update(id, loc);
                dispatch({ type: 'UPDATE_LOCATION', payload: data });
            } catch (err) { console.error(err); }
        } else {
            dispatch({ type: 'UPDATE_LOCATION', payload: loc });
        }
    }, [apiMode]);

    const deleteLocation = useCallback(async (id) => {
        if (apiMode) {
            try { await locationApi.delete(id); } catch (err) { console.error(err); }
        }
        dispatch({ type: 'DELETE_LOCATION', payload: id });
    }, [apiMode]);

    // ─── Getters (compatible with both _id and id) ────────────────
    const getSceneById = useCallback((id) => state.scenes.find(s => (s._id || s.id) === id), [state.scenes]);
    const getCastById = useCallback((id) => state.cast.find(c => (c._id || c.id) === id), [state.cast]);
    const getCrewById = useCallback((id) => state.crew.find(c => (c._id || c.id) === id), [state.crew]);
    const getLocationById = useCallback((id) => state.locations.find(l => (l._id || l.id) === id), [state.locations]);
    const getShootDayById = useCallback((id) => state.shootDays.find(d => (d._id || d.id) === id), [state.shootDays]);
    const getCallSheetById = useCallback((id) => state.callSheets.find(cs => (cs._id || cs.id) === id), [state.callSheets]);
    const getScenesForDay = useCallback((dayId) => {
        const day = state.shootDays.find(d => (d._id || d.id) === dayId);
        if (!day) return [];
        // If scenes are populated objects, return them directly
        if (day.scenes?.length && typeof day.scenes[0] === 'object') return day.scenes;
        // Otherwise map by ID
        return (day.scenes || []).map(sid => state.scenes.find(s => (s._id || s.id) === sid)).filter(Boolean);
    }, [state.shootDays, state.scenes]);
    const getCastForScene = useCallback((sceneId) => {
        const scene = state.scenes.find(s => (s._id || s.id) === sceneId);
        if (!scene) return [];
        if (scene.cast?.length && typeof scene.cast[0] === 'object') return scene.cast;
        return (scene.cast || []).map(cid => state.cast.find(c => (c._id || c.id) === cid)).filter(Boolean);
    }, [state.scenes, state.cast]);
    const getCallSheetsForDay = useCallback((dayId) => {
        return state.callSheets.filter(cs => {
            const csDay = cs.shootDayId?._id || cs.shootDayId || cs.shootDay;
            return csDay === dayId;
        });
    }, [state.callSheets]);

    const value = {
        ...state,
        loading,
        apiMode,
        projectId,
        setProjectId,
        dispatch,
        // Scene CRUD
        addScene, updateScene, deleteScene,
        // Shoot Day CRUD
        addShootDay, updateShootDay, deleteShootDay,
        // Call Sheet CRUD
        addCallSheet, updateCallSheet, deleteCallSheet,
        // Cast CRUD
        addCast, updateCast, deleteCast,
        // Crew CRUD
        addCrew, updateCrew, deleteCrew,
        // Location CRUD
        addLocation, updateLocation, deleteLocation,
        // Getters
        getSceneById, getCastById, getCrewById, getLocationById,
        getShootDayById, getCallSheetById,
        getScenesForDay, getCastForScene, getCallSheetsForDay,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
    const context = useContext(AppContext);
    if (!context) throw new Error('useApp must be used within an AppProvider');
    return context;
}

export default AppContext;
