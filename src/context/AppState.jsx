import React, { createContext, useContext, useState, useCallback } from 'react';

const AppStateContext = createContext();

export const useAppState = () => useContext(AppStateContext);

export const AppStateProvider = ({ children }) => {
  const [user, setUser] = useState(null); // { fullname, email, role }
  const [activeRole, setActiveRole] = useState('freelancer'); // 'client' | 'freelancer'
  const [projects, setProjects] = useState([
    { id: '1', title: 'Neural Interface UI', budget: 5000, deadline: '2026-10-12', category: 'Design', status: 'open', pos: [5, 2, -10] },
    { id: '2', title: 'Quantum Encryption Protocol', budget: 12000, deadline: '2026-11-05', category: 'Security', status: 'open', pos: [-8, -4, -15] },
    { id: '3', title: 'Cybernetic Limb Firmware', budget: 8500, deadline: '2026-09-30', category: 'Hardware', status: 'open', pos: [2, -6, -8] },
    { id: '4', title: 'Satellite Mesh Network', budget: 15000, deadline: '2026-12-01', category: 'DevOps', status: 'open', pos: [-10, 8, -20] },
    { id: '5', title: 'Bio-Digital Sync API', budget: 4200, deadline: '2026-08-15', category: 'Backend', status: 'open', pos: [12, -2, -12] },
  ]);
  const [applications, setApplications] = useState([]);
  const [messages, setMessages] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  const login = useCallback((userData) => {
    setUser(userData);
    setActiveRole(userData.role);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setActiveRole('freelancer');
  }, []);

  const toggleRole = useCallback(() => {
    setActiveRole((prev) => (prev === 'client' ? 'freelancer' : 'client'));
  }, []);

  const addProject = useCallback((project) => {
    setProjects((prev) => [...prev, { ...project, id: Date.now().toString(), status: 'open' }]);
  }, []);

  const submitApplication = useCallback((application) => {
    setApplications((prev) => [...prev, { ...application, id: Date.now().toString(), timestamp: Date.now() }]);
  }, []);

  const sendMessage = useCallback((message) => {
    setMessages((prev) => [...prev, { ...message, id: Date.now().toString(), timestamp: Date.now() }]);
  }, []);

  const value = {
    user,
    activeRole,
    projects,
    applications,
    messages,
    selectedProjectId,
    setSelectedProjectId,
    login,
    logout,
    toggleRole,
    addProject,
    submitApplication,
    sendMessage,
  };

  return (
    <AppStateContext.Provider value={value}>
      {children}
    </AppStateContext.Provider>
  );
};
