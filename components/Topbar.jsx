import { LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Logo from './Logo';
import styles from './Topbar.module.css';

const Topbar = () => {
  const { vendedor, logout } = useAuth();

  return (
    <header className={styles.topbar}>
      <Logo size="sm" showText />

      <div className={styles.right}>
        {vendedor && (
          <div className={styles.vendedorInfo}>
            <div className={styles.vendedorAvatar}>
              <User size={16} />
            </div>
            <div className={styles.vendedorTexts}>
              <span className={styles.vendedorName}>{vendedor.desVendedor}</span>
              <span className={styles.vendedorRole}>Vendedor</span>
            </div>
          </div>
        )}
        <button className={styles.btnLogout} onClick={logout} title="Cerrar sesión">
          <LogOut size={16} />
          <span>Salir</span>
        </button>
      </div>
    </header>
  );
};

export default Topbar;
