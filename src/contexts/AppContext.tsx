import React, { createContext, useContext, useState, useCallback } from 'react';
import { Assignment, Notification, initialAssignments, initialNotifications } from '@/data/mockData';

interface AppContextType {
  assignments: Assignment[];
  notifications: Notification[];
  addAssignment: (a: Omit<Assignment, 'id'>) => void;
  updateAssignment: (id: number, updates: Partial<Assignment>) => void;
  addNotification: (n: Omit<Notification, 'id'>) => void;
  markNotificationRead: (id: number) => void;
  getAssignmentsForFaculty: (facultyId: number) => Assignment[];
  getNotificationsForUser: (userId: number) => Notification[];
}

const AppContext = createContext<AppContextType | null>(null);

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [assignments, setAssignments] = useState<Assignment[]>(initialAssignments);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);

  const addAssignment = useCallback((a: Omit<Assignment, 'id'>) => {
    setAssignments(prev => [...prev, { ...a, id: prev.length + 1 }]);
  }, []);

  const updateAssignment = useCallback((id: number, updates: Partial<Assignment>) => {
    setAssignments(prev => prev.map(a => a.id === id ? { ...a, ...updates } : a));
  }, []);

  const addNotification = useCallback((n: Omit<Notification, 'id'>) => {
    setNotifications(prev => [{ ...n, id: prev.length + 1 }, ...prev]);
  }, []);

  const markNotificationRead = useCallback((id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }, []);

  const getAssignmentsForFaculty = useCallback((facultyId: number) => {
    return assignments.filter(a => a.facultyId === facultyId);
  }, [assignments]);

  const getNotificationsForUser = useCallback((userId: number) => {
    return notifications.filter(n => n.userId === userId);
  }, [notifications]);

  return (
    <AppContext.Provider value={{ assignments, notifications, addAssignment, updateAssignment, addNotification, markNotificationRead, getAssignmentsForFaculty, getNotificationsForUser }}>
      {children}
    </AppContext.Provider>
  );
};
