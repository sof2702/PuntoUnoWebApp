import { useState } from 'react';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { loginRequest } from '../services/api';
import { mockLogin, USE_MOCK } from '../services/mockData';
import Logo from '../components/Logo';
import styles from './LoginPage.module.css';

const LoginPage = () => {
  const { login } = useAuth();
  const [usuario, setUsuario] = useState('');
  const [clave, setClave] = useState('');
  const [mostrarClave, setMostrarClave] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e?.preventDefault();
    if (!usuario.trim() || !clave.trim()) {
      setError('Completá usuario y contraseña');
      return;
    }
    setCargando(true);
    setError('');
    try {
      const fn = USE_MOCK ? mockLogin : loginRequest;
      const res = await fn(usuario.trim(), clave.trim());
      if (res.code === 'OK' && res.data?.length > 0) {
        login(res.data[0]);
      } else {
        setError(res.message || 'Error de autenticación');
      }
    } catch (e) {
      setError('No se pudo conectar con el servidor. Verificá la red.');
    } finally {
      setCargando(false);
    }
  };

  const handleKey = (e) => { if (e.key === 'Enter') handleLogin(); };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {/* Logo */}
        <div className={styles.logoWrap}>
          <Logo size="lg" />
          <h1 className={styles.title}>Ferretería N&amp;M</h1>
          <p className={styles.subtitle}>Sistema de Pedidos Web</p>
        </div>

        {/* Error */}
        {error && (
          <div className={styles.errorMsg}>
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        {/* Formulario */}
        <form onSubmit={handleLogin} noValidate>
          <div className={styles.field}>
            <label htmlFor="usuario">Usuario</label>
            <input
              id="usuario"
              type="text"
              className="input"
              placeholder="Ingresá tu usuario"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              onKeyDown={handleKey}
              autoComplete="username"
              autoFocus
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="clave">Contraseña</label>
            <div className={styles.passWrap}>
              <input
                id="clave"
                type={mostrarClave ? 'text' : 'password'}
                className="input"
                placeholder="••••••••"
                value={clave}
                onChange={(e) => setClave(e.target.value)}
                onKeyDown={handleKey}
                autoComplete="current-password"
                style={{ paddingRight: 42 }}
              />
              <button
                type="button"
                className={styles.eyeBtn}
                onClick={() => setMostrarClave(!mostrarClave)}
                aria-label={mostrarClave ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              >
                {mostrarClave ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className={`btn-primary ${styles.btnLogin}`}
            disabled={cargando}
          >
            {cargando ? (
              <>
                <span className={styles.spinner} />
                Iniciando...
              </>
            ) : (
              'Iniciar Sesión'
            )}
          </button>
        </form>

        {USE_MOCK && (
          <p className={styles.mockHint}>
            🧪 Modo demo — usuario: <strong>pedro</strong> / clave: <strong>123</strong>
          </p>
        )}
      </div>
    </div>
  );
};

export default LoginPage;
