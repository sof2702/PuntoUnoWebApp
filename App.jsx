import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import PedidosPage from './pages/PedidosPage';
import './index.css';

// Router simple basado en estado de sesión
const AppRouter = () => {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? <PedidosPage /> : <LoginPage />;
};

const App = () => (
  <AuthProvider>
    <AppRouter />
  </AuthProvider>
);

export default App;
