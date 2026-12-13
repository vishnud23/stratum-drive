/**
 * Stratum Drive API Service
 * Centralized layer for all backend communications.
 * Includes a Simulation Mode for manual testing without a backend.
 */

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
const USE_SIMULATION = true; // Toggle this to false to connect to real backend

// Simulated delay to mimic network latency
const simulateNetwork = (data, delay = 500) => 
  new Promise((resolve) => setTimeout(() => resolve(data), delay));

// --- Mock Database Logic ---
const getStorage = (key, defaultVal = []) => JSON.parse(localStorage.getItem(key) || JSON.stringify(defaultVal));
const setStorage = (key, data) => localStorage.setItem(key, JSON.stringify(data));

const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'An unknown error occurred' }));
    throw new Error(error.message || `HTTP error! status: ${response.status}`);
  }
  return response.json();
};

export const apiService = {
  // Authentication
  login: async (email, password) => {
    if (USE_SIMULATION) {
      const users = getStorage('stratum_users');
      const user = users.find(u => u.email === email && u.password === password);
      if (!user) throw new Error('Invalid email or password');
      const { password: _, ...userSafe } = user;
      return simulateNetwork(userSafe);
    }
    return fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    }).then(handleResponse);
  },

  register: async (userData) => {
    if (USE_SIMULATION) {
      const users = getStorage('stratum_users');
      if (users.find(u => u.email === userData.email)) throw new Error('User already exists');
      const newUser = { ...userData, id: `u-${Date.now()}` };
      users.push(newUser);
      setStorage('stratum_users', users);
      const { password: _, ...userSafe } = newUser;
      return simulateNetwork(userSafe);
    }
    return fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    }).then(handleResponse);
  },

  // Files
  getFiles: async (userId, folderId = null) => {
    if (USE_SIMULATION) {
      const allFiles = getStorage('stratum_files');
      let filtered = allFiles.filter(f => f.userId === userId && !f.isDeleted);
      if (folderId) {
        filtered = filtered.filter(f => f.parentId === folderId);
      } else {
        filtered = filtered.filter(f => !f.parentId);
      }
      return simulateNetwork(filtered);
    }
    const url = folderId 
      ? `${BASE_URL}/files?userId=${userId}&folderId=${folderId}`
      : `${BASE_URL}/files?userId=${userId}`;
    return fetch(url).then(handleResponse);
  },

  uploadFile: async (userId, folderId, fileObject) => {
    if (USE_SIMULATION) {
      const allFiles = getStorage('stratum_files');
      const newFile = {
        id: `f-${Date.now()}`,
        name: fileObject.name,
        type: fileObject.type.includes('image') ? 'image' : 
              fileObject.type.includes('pdf') ? 'pdf' : 
              fileObject.type.includes('video') ? 'video' : 'document',
        size: `${(fileObject.size / (1024 * 1024)).toFixed(1)} MB`,
        updatedAt: 'Just now',
        userId,
        parentId: folderId,
        isDeleted: false,
        isRecent: true,
        shared: false
      };
      allFiles.push(newFile);
      setStorage('stratum_files', allFiles);
      return simulateNetwork(newFile);
    }
    const formData = new FormData();
    formData.append('file', fileObject);
    formData.append('userId', userId);
    if (folderId) formData.append('parentId', folderId);

    return fetch(`${BASE_URL}/files/upload`, {
      method: 'POST',
      body: formData,
    }).then(handleResponse);
  },

  deleteFile: async (fileId) => {
    if (USE_SIMULATION) {
      const allFiles = getStorage('stratum_files');
      const updated = allFiles.map(f => f.id === fileId ? { ...f, isDeleted: true, deletedAt: new Date().toISOString() } : f);
      setStorage('stratum_files', updated);
      return simulateNetwork({ success: true });
    }
    return fetch(`${BASE_URL}/files/${fileId}`, {
      method: 'DELETE',
    }).then(handleResponse);
  },

  renameFile: async (fileId, newName) => {
    if (USE_SIMULATION) {
      const allFiles = getStorage('stratum_files');
      const updated = allFiles.map(f => f.id === fileId ? { ...f, name: newName } : f);
      setStorage('stratum_files', updated);
      return simulateNetwork({ success: true });
    }
    return fetch(`${BASE_URL}/files/${fileId}/rename`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: newName }),
    }).then(handleResponse);
  },

  moveFile: async (fileId, targetFolderId) => {
    if (USE_SIMULATION) {
      const allFiles = getStorage('stratum_files');
      const updated = allFiles.map(f => f.id === fileId ? { ...f, parentId: targetFolderId } : f);
      setStorage('stratum_files', updated);
      return simulateNetwork({ success: true });
    }
    return fetch(`${BASE_URL}/files/${fileId}/move`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ targetFolderId }),
    }).then(handleResponse);
  },

  getTrash: async (userId) => {
    if (USE_SIMULATION) {
      const allFiles = getStorage('stratum_files');
      const trash = allFiles.filter(f => f.userId === userId && f.isDeleted);
      return simulateNetwork(trash);
    }
    return fetch(`${BASE_URL}/trash?userId=${userId}`).then(handleResponse);
  },

  restoreFile: async (fileId) => {
    if (USE_SIMULATION) {
      const allFiles = getStorage('stratum_files');
      const updated = allFiles.map(f => f.id === fileId ? { ...f, isDeleted: false } : f);
      setStorage('stratum_files', updated);
      return simulateNetwork({ success: true });
    }
    return fetch(`${BASE_URL}/files/${fileId}/restore`, {
      method: 'POST',
    }).then(handleResponse);
  },

  emptyTrash: async (userId) => {
    if (USE_SIMULATION) {
      const allFiles = getStorage('stratum_files');
      const updated = allFiles.filter(f => !(f.userId === userId && f.isDeleted));
      setStorage('stratum_files', updated);
      return simulateNetwork({ success: true });
    }
    return fetch(`${BASE_URL}/trash/empty?userId=${userId}`, {
      method: 'POST',
    }).then(handleResponse);
  }
};
