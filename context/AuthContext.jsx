import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [vendedor, setVendedor] = useState(null);

  const login = (vendedorData) => setVendedor(vendedorData);
  const logout = () => setVendedor(null);

  return (
    <AuthContext.Provider value={{ vendedor, login, logout, isLoggedIn: !!vendedor }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider');
  return ctx;
};
