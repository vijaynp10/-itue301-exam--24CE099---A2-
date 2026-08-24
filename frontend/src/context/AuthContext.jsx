import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

/**
 * AuthProvider — wraps the app and provides { member, token, role, login, logout }.
 * Persists auth state to localStorage so it survives page refreshes.
 */
export function AuthProvider({ children }) {
  const [member, setMember] = useState(null);
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);

  // Restore auth state from localStorage on mount
  useEffect(() => {
    const storedToken = localStorage.getItem('fitzone_token');
    const storedMember = localStorage.getItem('fitzone_member');
    if (storedToken && storedMember) {
      setToken(storedToken);
      const parsed = JSON.parse(storedMember);
      setMember(parsed);
      setRole(parsed.role);
    }
  }, []);

  /**
   * login — calls POST /api/v1/auth/login, stores token + member.
   * @returns {object} The response data on success.
   * @throws {Error} On failure.
   */
  const login = async (email, password) => {
    const res = await fetch('http://localhost:5001/api/v1/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!data.success) {
      throw new Error(data.message || 'Login failed');
    }

    setToken(data.token);
    setMember(data.member);
    setRole(data.member.role);

    localStorage.setItem('fitzone_token', data.token);
    localStorage.setItem('fitzone_member', JSON.stringify(data.member));

    return data;
  };

  /** logout — clears auth state and localStorage. */
  const logout = () => {
    setToken(null);
    setMember(null);
    setRole(null);
    localStorage.removeItem('fitzone_token');
    localStorage.removeItem('fitzone_member');
  };

  return (
    <AuthContext.Provider value={{ member, token, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

/** Custom hook to consume the auth context. */
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
