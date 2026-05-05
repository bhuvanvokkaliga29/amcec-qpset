import React, { createContext, useContext, useState, useCallback } from 'react';
import { Assignment, Notification, Course, SchemeEntry, User, users as seedUsers, initialAssignments, initialNotifications, initialCourses, initialSchemes } from '@/data/mockData';

interface AppContextType {
  assignments: Assignment[];
  notifications: Notification[];
  courses: Course[];
  schemes: SchemeEntry[];
  allUsers: User[];
  addUser: (u: Omit<User, 'id'>) => User;
  addAssignment: (a: Assignment) => void;
  updateAssignment: (id: string, updates: Partial<Assignment>) => void;
  addSuggestion: (id: string, from: string, fromRole: 'controller' | 'hod', message: string) => void;
  addNotification: (n: Omit<Notification, 'id'>) => void;
  markNotificationRead: (id: number) => void;
  getAssignmentsForFaculty: (facultyId: number) => Assignment[];
  getAssignmentsForHod: (hodId: number) => Assignment[];
  getNotificationsForUser: (userId: number) => Notification[];
  addCourse: (c: Omit<Course, 'id'>) => void;
  updateCourse: (id: number, updates: Partial<Course>) => void;
  deleteCourse: (id: number) => void;
  addScheme: (s: Omit<SchemeEntry, 'id'>) => void;
  updateScheme: (id: number, updates: Partial<SchemeEntry>) => void;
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
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [schemes, setSchemes] = useState<SchemeEntry[]>(initialSchemes);
  const [allUsers, setAllUsers] = useState<User[]>(seedUsers);

  const addUser = useCallback((u: Omit<User, 'id'>) => {
    const newUser: User = { ...u, id: Date.now() };
    setAllUsers(prev => [...prev, newUser]);
    seedUsers.push(newUser); // keep AuthContext in sync (it reads `users` directly)
    return newUser;
  }, []);

  const addAssignment = useCallback((a: Assignment) => {
    setAssignments(prev => [...prev, a]);
  }, []);

  const updateAssignment = useCallback((id: string, updates: Partial<Assignment>) => {
    setAssignments(prev => prev.map(a => a.id === id ? { ...a, ...updates } : a));
  }, []);

  const addSuggestion = useCallback((id: string, from: string, fromRole: 'controller' | 'hod', message: string) => {
    setAssignments(prev => prev.map(a => {
      if (a.id !== id) return a;
      const next = [...(a.suggestions || []), { id: (a.suggestions?.length || 0) + 1, from, fromRole, message, date: new Date().toISOString().split('T')[0] }];
      return { ...a, suggestions: next };
    }));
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

  const getAssignmentsForHod = useCallback((hodId: number) => {
    return assignments.filter(a => a.hodId === hodId);
  }, [assignments]);

  const getNotificationsForUser = useCallback((userId: number) => {
    return notifications.filter(n => n.userId === userId);
  }, [notifications]);

  const addCourse = useCallback((c: Omit<Course, 'id'>) => {
    setCourses(prev => [...prev, { ...c, id: prev.length + 1 }]);
  }, []);

  const updateCourse = useCallback((id: number, updates: Partial<Course>) => {
    setCourses(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
  }, []);

  const deleteCourse = useCallback((id: number) => {
    setCourses(prev => prev.filter(c => c.id !== id));
  }, []);

  const addScheme = useCallback((s: Omit<SchemeEntry, 'id'>) => {
    setSchemes(prev => [...prev, { ...s, id: prev.length + 1 }]);
  }, []);

  const updateScheme = useCallback((id: number, updates: Partial<SchemeEntry>) => {
    setSchemes(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  }, []);

  return (
    <AppContext.Provider value={{
      assignments, notifications, courses, schemes, allUsers, addUser,
      addAssignment, updateAssignment, addSuggestion, addNotification, markNotificationRead,
      getAssignmentsForFaculty, getAssignmentsForHod, getNotificationsForUser,
      addCourse, updateCourse, deleteCourse, addScheme, updateScheme
    }}>
      {children}
    </AppContext.Provider>
  );
};
