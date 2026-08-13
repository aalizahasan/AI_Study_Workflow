import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, EducationLevel, LearningStyle } from '../types';
import { initialUser } from '../data/demoData';
import { apiService } from '../services/apiService';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, pass: string) => Promise<boolean>;
  register: (name: string, email: string, pass: string) => Promise<boolean>;
  logout: () => void;
  updateOnboarding: (data: {
    educationLevel: EducationLevel;
    major: string;
    studyGoals: string[];
    learningStyle: LearningStyle;
  }) => void;
  updateProfile: (updated: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('studyflow_user');
    return saved ? JSON.parse(saved) : initialUser;
  });

  useEffect(() => {
    // Restore session on load / refresh
    const token = localStorage.getItem('studyflow_token');
    if (token) {
      apiService.getMe().then((me) => {
        if (me) {
          setUser((prev) => ({
            ...(prev || initialUser),
            id: me.id,
            email: me.email,
            name: me.full_name,
            educationLevel: me.education_level as any,
            major: me.major,
            learningStyle: me.learning_style as any
          }));
        }
      });
    }
  }, []);

  useEffect(() => {
    if (user) {
      localStorage.setItem('studyflow_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('studyflow_user');
    }
  }, [user]);

  const login = async (email: string, pass: string): Promise<boolean> => {
    const apiRes = await apiService.login(email, pass);
    const name = email.split('@')[0].replace('.', ' ') || 'Alex Vance';
    const loggedUser: User = {
      ...initialUser,
      id: apiRes?.user?.id || 'usr_alex_01',
      email,
      name: apiRes?.user?.full_name || (name.charAt(0).toUpperCase() + name.slice(1))
    };
    setUser(loggedUser);
    return true;
  };

  const register = async (name: string, email: string, pass: string): Promise<boolean> => {
    const apiRes = await apiService.register(name, email, pass);
    const newUser: User = {
      id: apiRes?.user?.id || `usr_${Date.now()}`,
      name,
      email,
      educationLevel: 'Undergraduate',
      major: 'Computer Science',
      studyGoals: ['Master course material', 'Ace final exams'],
      learningStyle: 'Visual',
      streak: 1,
      totalHours: 0,
      docsCount: 0,
      quizzesCompleted: 0,
      avgQuizScore: 0,
      isOnboarded: false
    };
    setUser(newUser);
    return true;
  };

  const logout = () => {
    localStorage.removeItem('studyflow_token');
    localStorage.removeItem('studyflow_refresh_token');
    setUser(null);
  };

  const updateOnboarding = (data: {
    educationLevel: EducationLevel;
    major: string;
    studyGoals: string[];
    learningStyle: LearningStyle;
  }) => {
    if (!user) return;
    setUser({
      ...user,
      ...data,
      isOnboarded: true
    });
  };

  const updateProfile = (updated: Partial<User>) => {
    if (!user) return;
    setUser({ ...user, ...updated });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateOnboarding,
        updateProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
