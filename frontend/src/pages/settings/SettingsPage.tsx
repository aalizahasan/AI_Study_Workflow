import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useToast } from '../../context/ToastContext';
import { aiProviderClient } from '../../services/aiProvider';
import { 
  Settings, User, Key, Moon, Sun, Bell, Shield, Sliders, Check, Sparkles, RefreshCw 
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { addToast } = useToast();

  const [activeTab, setActiveTab] = useState<'profile' | 'ai' | 'study' | 'appearance'>('profile');

  // Form states
  const [name, setName] = useState(user?.name || 'Alex Vance');
  const [email, setEmail] = useState(user?.email || 'alex.vance@stanford.edu');
  const [major, setMajor] = useState(user?.major || 'Computer Science & AI');

  // AI Settings
  const [apiKey, setApiKey] = useState('');
  const [connectionStatus, setConnectionStatus] = useState<'Connected' | 'Demo Mode' | 'Connection Failed'>('Demo Mode');
  const [testingConn, setTestingConn] = useState(false);

  useEffect(() => {
    aiProviderClient.getStatus().then((res) => setConnectionStatus(res.status));
  }, []);

  const handleTestConnection = async () => {
    setTestingConn(true);
    const res = await aiProviderClient.getStatus();
    setConnectionStatus(res.status);
    setTestingConn(false);
    addToast(`AI Status: ${res.status}`, res.status === 'Connected' ? 'success' : 'info');
  };

  const handleSaveAI = () => {
    addToast('AI Configuration Saved', 'success', `Operating in ${connectionStatus}.`);
  };

  const handleSaveProfile = () => {
    updateProfile({ name, email, major });
    addToast('Profile Updated', 'success');
  };

  return (
    <div className="space-y-8 p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2.5">
          <Settings className="w-6 h-6 text-brand-400" /> Account & AI Settings
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Manage student profile, backend OpenAI gateway, learning preferences, and theme.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3 overflow-x-auto text-xs">
        {[
          { id: 'profile' as const, label: 'Profile & Account', icon: User },
          { id: 'ai' as const, label: 'AI Provider & Gateway', icon: Key },
          { id: 'study' as const, label: 'Study Preferences', icon: Sliders },
          { id: 'appearance' as const, label: 'Appearance & Theme', icon: theme === 'dark' ? Moon : Sun },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold transition-all ${
                activeTab === t.id
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: PROFILE */}
      {activeTab === 'profile' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-6">
          <h2 className="text-sm font-bold text-white mb-4">Student Profile</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl p-3 outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Student Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl p-3 outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Major / Specialization</label>
              <input
                type="text"
                value={major}
                onChange={(e) => setMajor(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl p-3 outline-none focus:border-brand-500"
              />
            </div>

            <button
              onClick={handleSaveProfile}
              className="bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs px-6 py-2.5 rounded-xl shadow-glow-brand transition-all"
            >
              Save Profile Changes
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: AI PROVIDER */}
      {activeTab === 'ai' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div>
              <h2 className="text-sm font-bold text-white">AI Provider & Connection Gateway</h2>
              <p className="text-xs text-slate-400 mt-0.5">FastAPI acts as the secure gateway for all AI RAG operations.</p>
            </div>

            {/* Connection Status Badge */}
            <div className="flex items-center gap-2">
              <span className={`text-xs font-bold px-3 py-1.5 rounded-xl border flex items-center gap-1.5 ${
                connectionStatus === 'Connected'
                  ? 'bg-emerald-950 text-emerald-300 border-emerald-800'
                  : connectionStatus === 'Demo Mode'
                  ? 'bg-brand-950 text-brand-300 border-brand-800'
                  : 'bg-rose-950 text-rose-300 border-rose-800'
              }`}>
                <span className={`w-2 h-2 rounded-full ${
                  connectionStatus === 'Connected' ? 'bg-emerald-400' : 'bg-brand-400 animate-pulse'
                }`}></span>
                {connectionStatus}
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">Backend Managed OpenAI API Key</label>
              <input
                type="password"
                placeholder="••••••••••••••••••••••••••••"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-slate-200 font-mono text-xs rounded-xl p-3 outline-none focus:border-brand-500"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                Keys are never sent to browser JavaScript or stored in localStorage.
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={handleTestConnection}
                disabled={testingConn}
                className="flex items-center gap-2 bg-slate-950 border border-slate-800 hover:bg-slate-800 text-slate-200 font-semibold text-xs px-5 py-2.5 rounded-xl transition-all"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${testingConn ? 'animate-spin' : ''}`} /> Test Connection
              </button>

              <button
                onClick={handleSaveAI}
                className="bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs px-6 py-2.5 rounded-xl shadow-glow-brand transition-all"
              >
                Save Gateway Settings
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: STUDY PREFERENCES */}
      {activeTab === 'study' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-6">
          <h2 className="text-sm font-bold text-white mb-4">Study Preferences</h2>
          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-950 border border-slate-800">
              <div>
                <div className="font-bold text-white">Daily Study Goal</div>
                <div className="text-slate-400">Target daily hours to maintain streak</div>
              </div>
              <span className="font-mono text-brand-400 font-bold">2.5 Hours / Day</span>
            </div>

            <div className="flex items-center justify-between p-4 rounded-xl bg-slate-950 border border-slate-800">
              <div>
                <div className="font-bold text-white">Default Quiz Timer</div>
                <div className="text-slate-400">Time allowed per 5 questions</div>
              </div>
              <span className="font-mono text-brand-400 font-bold">5 Minutes</span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: APPEARANCE */}
      {activeTab === 'appearance' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-sm space-y-6">
          <h2 className="text-sm font-bold text-white mb-4">Appearance Settings</h2>
          <div className="flex items-center justify-between p-4 rounded-xl bg-slate-950 border border-slate-800">
            <div>
              <div className="text-xs font-bold text-white">Active Application Theme</div>
              <div className="text-slate-400 text-xs">Currently using {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</div>
            </div>
            <button
              onClick={toggleTheme}
              className="flex items-center gap-2 bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />} Switch to {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
