
"use client";

import { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import { plannerUsers } from '@/lib/data';
import type { PlannerDepartment } from '@/lib/types';

const AUTH_STORAGE_KEY = 'vivahaGuestAuthenticated';
const GUEST_ID_KEY = 'vivahaGuestId';
const PLANNER_ID_KEY = 'vivahaPlannerId';
const PLANNER_DEPT_KEY = 'vivahaPlannerDept';


interface AuthContextType {
  isAuthenticated: boolean;
  isPlannerAuthenticated: boolean;
  guestId: string | null;
  plannerId: string | null;
  plannerDepartment: PlannerDepartment | null;
  login: (type: 'guest' | 'planner', id?: string, department?: PlannerDepartment) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isPlannerAuthenticated, setIsPlannerAuthenticated] = useState<boolean>(false);
  const [guestId, setGuestId] = useState<string | null>(null);
  const [plannerId, setPlannerId] = useState<string | null>(null);
  const [plannerDepartment, setPlannerDepartment] = useState<PlannerDepartment | null>(null);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  useEffect(() => {
    try {
      const storedGuestAuth = localStorage.getItem(AUTH_STORAGE_KEY);
      const storedGuestId = localStorage.getItem(GUEST_ID_KEY);
      if (storedGuestAuth === 'true' && storedGuestId) {
        setIsAuthenticated(true);
        setGuestId(storedGuestId);
      }
      
      const storedPlannerId = localStorage.getItem(PLANNER_ID_KEY);
      const storedPlannerDept = localStorage.getItem(PLANNER_DEPT_KEY) as PlannerDepartment | null;
      if (storedPlannerId && storedPlannerDept) {
        const planner = plannerUsers.find(p => p.id === storedPlannerId);
        if (planner) {
          setIsAuthenticated(true);
          setIsPlannerAuthenticated(true);
          setPlannerId(planner.id);
          setPlannerDepartment(storedPlannerDept);
        }
      }
    } catch (error) {
      console.error("Could not access localStorage:", error);
    } finally {
        setIsLoaded(true);
    }
  }, []);

  const login = useCallback((type: 'guest' | 'planner', id?: string, department?: PlannerDepartment) => {
    try {
      if (type === 'guest' && id) {
        localStorage.setItem(AUTH_STORAGE_KEY, 'true');
        localStorage.setItem(GUEST_ID_KEY, id);
        setIsAuthenticated(true);
        setGuestId(id);
      } else if (type === 'planner' && id && department) {
        const planner = plannerUsers.find(p => p.id === id);
        if (planner) {
          localStorage.setItem(PLANNER_ID_KEY, id);
          localStorage.setItem(PLANNER_DEPT_KEY, department);
          setIsAuthenticated(true);
          setIsPlannerAuthenticated(true);
          setPlannerId(id);
          setPlannerDepartment(department);
        }
      }
    } catch (error) {
      console.error("Could not access localStorage:", error);
    }
  }, []);

  const logout = useCallback(() => {
    try {
      // Clear all auth-related keys
      const keysToRemove = Object.keys(localStorage).filter(k => k.startsWith('vivaha') || k.endsWith('_foodPreference') || k.endsWith('_accompanyingCount'));
      keysToRemove.forEach(k => localStorage.removeItem(k));
      
      setIsAuthenticated(false);
      setIsPlannerAuthenticated(false);
      setGuestId(null);
      setPlannerId(null);
      setPlannerDepartment(null);
    } catch (error) {
      console.error("Could not access localStorage:", error);
    }
  }, []);
  
  if (!isLoaded) {
      return null;
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, isPlannerAuthenticated, guestId, plannerId, plannerDepartment, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
