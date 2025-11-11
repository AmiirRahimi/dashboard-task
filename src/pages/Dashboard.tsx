import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { mockApi } from '../api/mockApi';
import { Card } from '../types';

type LoadingState = 'idle' | 'loading' | 'success' | 'error' | 'empty';

export function Dashboard() {
  const { user, logout } = useAuth();
  const [cards, setCards] = useState<Card[]>([]);
  const [loadingState, setLoadingState] = useState<LoadingState>('idle');

  const fetchCards = async () => {
    setLoadingState('loading');
    try {
      const response = await mockApi.getCards(user!.role);
      
      if (response.success && response.data) {
        if (response.data.length === 0) {
          setLoadingState('empty');
        } else {
          setCards(response.data);
          setLoadingState('success');
        }
      } else {
        setLoadingState('error');
      }
    } catch (err) {
      setLoadingState('error');
    }
  };

  useEffect(() => {
    fetchCards();
  }, [user]);

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      'In Progress': 'bg-blue-500/10 text-blue-600 border border-blue-200',
      'Urgent': 'bg-red-500/10 text-red-600 border border-red-200',
      'Planning': 'bg-amber-500/10 text-amber-600 border border-amber-200',
      'Completed': 'bg-emerald-500/10 text-emerald-600 border border-emerald-200',
    };
    return colors[status] || 'bg-gray-100 text-gray-800 border border-gray-200';
  };

  const getStatusIcon = (status: string) => {
    const icons: Record<string, string> = {
      'In Progress': '⏳',
      'Urgent': '🔥',
      'Planning': '📋',
      'Completed': '✅',
    };
    return icons[status] || '📌';
  };

  const totalCards = cards.length;
  const completedCards = cards.filter(c => c.status === 'Completed').length;
  const inProgressCards = cards.filter(c => c.status === 'In Progress').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50/30 to-blue-50/30">
      <header className="bg-white border-b border-gray-100">
        <div className="max-w-[1400px] mx-auto px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-8">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white text-xl font-bold">◉</span>
              </div>
              <nav className="flex gap-6">
                <a href="#" className="text-gray-900 font-medium">Dashboard</a>
                <a href="#" className="text-gray-500 hover:text-gray-900">Finance</a>
                <a href="#" className="text-gray-500 hover:text-gray-900">Projects</a>
                <a href="#" className="text-gray-500 hover:text-gray-900">Team</a>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={fetchCards}
                disabled={loadingState === 'loading'}
                className="text-gray-600 hover:text-gray-900"
                title="Refresh"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>
              <button className="text-gray-600 hover:text-gray-900">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
              <button 
                onClick={logout} 
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-[1400px] mx-auto px-8 py-6">
        <h1 className="text-2xl font-semibold text-gray-900 mb-6">
          Good morning, {user?.username}!
        </h1>

        {loadingState === 'success' && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                </div>
                <button className="ml-auto text-gray-400">⋮</button>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{totalCards}</div>
              <div className="text-sm text-gray-500">Total projects</div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <button className="ml-auto text-gray-400">⋮</button>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{inProgressCards}</div>
              <div className="text-sm text-gray-500">In progress</div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <button className="ml-auto text-gray-400">⋮</button>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{user?.role === 'admin' ? '5' : '10'}</div>
              <div className="text-sm text-gray-500">Team members</div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <button className="ml-auto text-gray-400">⋮</button>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{completedCards}</div>
              <div className="text-sm text-gray-500">Completed tasks</div>
            </div>
          </div>
        )}

        {loadingState === 'loading' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 animate-pulse">
                  <div className="h-10 w-10 bg-gray-200 rounded-xl mb-4"></div>
                  <div className="h-8 bg-gray-200 rounded w-1/2 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                </div>
              ))}
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 animate-pulse">
              <div className="h-6 bg-gray-200 rounded w-1/4 mb-6"></div>
              <div className="space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="h-10 w-10 bg-gray-200 rounded-lg"></div>
                    <div className="flex-1">
                      <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {loadingState === 'empty' && (
          <div className="text-center py-20">
            <div className="text-7xl mb-4">📭</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">No Projects Found</h2>
            <p className="text-gray-500">There are no projects to display at the moment</p>
          </div>
        )}

        {loadingState === 'error' && (
          <div className="text-center py-20">
            <div className="text-7xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Failed to Load Data</h2>
            <p className="text-gray-500 mb-6">Something went wrong while fetching the data</p>
            <button
              onClick={fetchCards}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl transition font-medium shadow-lg"
            >
              Try Again
            </button>
          </div>
        )}

        {loadingState === 'success' && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-gray-900">Recent Projects</h2>
              <button className="text-sm text-gray-600 hover:text-gray-900">View all →</button>
            </div>
            
            <div className="space-y-3">
              {cards.map((card) => (
                <div
                  key={card.id}
                  className="flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 transition group cursor-pointer"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      card.status === 'Completed' ? 'bg-emerald-100' :
                      card.status === 'In Progress' ? 'bg-blue-100' :
                      card.status === 'Urgent' ? 'bg-red-100' :
                      'bg-amber-100'
                    }`}>
                      <span className="text-lg">{getStatusIcon(card.status)}</span>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-gray-900 mb-1">
                        {card.title}
                      </h3>
                      <p className="text-sm text-gray-500 truncate">
                        {card.description}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <span className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(card.status)}`}>
                      {card.status}
                    </span>
                    <span className="text-xs text-gray-400">
                      {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

