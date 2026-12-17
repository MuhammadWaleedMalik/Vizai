import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

type AdminState = {isAuthenticated: boolean; logout: () => void};
const AuthContext = createContext<AdminState | undefined>(undefined);

export function AuthProvider({children}: {children: ReactNode}) {
  const [isAuthenticated, setAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    let current = true;
    fetch('/api/site/session').then(response => response.json())
      .then(data => { if (current) setAuthenticated(data.user?.role === 'admin'); })
      .catch(() => { if (current) setAuthenticated(false); });
    return () => { current = false; };
  }, []);

  async function logout() {
    const result = await fetch('/api/site/logout',{method:'POST'});
    if (result.ok) setAuthenticated(false);
  }

  if (isAuthenticated === null) return <p>Checking session…</p>;
  return <AuthContext.Provider value={{isAuthenticated,logout}}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
