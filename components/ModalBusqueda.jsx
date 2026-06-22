import { useState, useEffect, useRef } from 'react';
import { X, Search, Package, AlertCircle } from 'lucide-react';
import { buscarProductos } from '../services/api';
import { mockBuscarProductos, USE_MOCK } from '../services/mockData';
import styles from './ModalBusqueda.module.css';

const formatGs = (n) => 'Gs. ' + n.toLocaleString('es-PY');

const PLACEHOLDER_COLORS = ['#ef4444', '#2563eb', '#16a34a', '#f59e0b', '#8b5cf6'];
const getFallbackColor = (codProducto) => PLACEHOLDER_COLORS[codProducto % PLACEHOLDER_COLORS.length];
const getPlaceholderLabel = (descripcion) => {
  const words = descripcion?.trim().split(/\s+/) || [];
  if (words.length === 0) return 'NM';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
};
const getImageSource = (imagen) => imagen ? `data:image/png;base64,${imagen}` : '';

const ModalBusqueda = ({ onAgregar, onClose }) => {
  const [termino, setTermino] = useState('');
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');
  const [buscado, setBuscado] = useState(false);
  const inputRef = useRef(null);
  const abortControllerRef = useRef(null);

  useEffect(() => {
    buscar('');
    setTimeout(() => inputRef.current?.focus(), 100);
    return () => abortControllerRef.current?.abort();
  }, []);

  const buscar = async (q) => {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setCargando(true);
    setError('');

    try {
      const fn = USE_MOCK ? mockBuscarProductos : buscarProductos;
      const res = await fn(q.trim(), controller.signal);
      setProductos(res.productos || []);
      setBuscado(true);
    } catch (e) {
      if (e.name === 'AbortError') return;
      setError('Error al buscar productos. Verificá la conexión.');
    } finally {
      setCargando(false);
    }
  };

  // Búsqueda con debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      if (buscado) buscar(termino);
    }, 300);
    return () => clearTimeout(timer);
  }, [termino]);

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') onClose();
    if (e.key === 'Enter') buscar(termino);
  };

  return (
    <div className={styles.backdrop} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal} role="dialog" aria-modal="true" aria-label="Buscar producto">

        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerTitle}>
            <Search size={18} />
            <span>Buscar Producto</span>
          </div>
          <button className={styles.btnClose} onClick={onClose} aria-label="Cerrar">
            <X size={20} />
          </button>
        </div>

        {/* Buscador */}
        <div className={styles.searchBar}>
          <div className={styles.searchWrap}>
            <Search size={16} className={styles.searchIcon} />
            <input
              ref={inputRef}
              type="text"
              className={styles.searchInput}
              placeholder="Nombre, código de barras..."
              value={termino}
              onChange={(e) => setTermino(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
          <button className={`btn-primary ${styles.btnSearch}`} onClick={() => buscar(termino)}>
            Buscar
          </button>
        </div>

        {/* Lista */}
        <div className={styles.lista}>
          {cargando && (
            <div className={styles.estado}>
              <div className={styles.spinner} />
              <span>Buscando productos...</span>
            </div>
          )}

          {error && !cargando && (
            <div className={styles.errorMsg}>
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          {!cargando && !error && productos.length === 0 && buscado && (
            <div className={styles.estado}>
              <Package size={32} color="var(--gray-300)" />
              <span style={{ color: 'var(--gray-500)', fontSize: 14 }}>
                No se encontraron productos
              </span>
            </div>
          )}

          {!cargando && productos.map((prod) => (
            <div
              key={prod.codProducto}
              className={styles.prodItem}
              onClick={() => { onAgregar(prod); onClose(); }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  onAgregar(prod);
                  onClose();
                }
              }}
            >
              <div className={styles.prodThumbnail}>
                {prod.imagen ? (
                  <img
                    className={styles.thumbnailImg}
                    src={getImageSource(prod.imagen)}
                    alt={prod.descripcion}
                  />
                ) : (
                  <div
                    className={styles.thumbnailPlaceholder}
                    style={{ backgroundColor: getFallbackColor(prod.codProducto) }}
                  >
                    {getPlaceholderLabel(prod.descripcion)}
                  </div>
                )}
              </div>
              <div className={styles.prodInfo}>
                <div className={styles.prodNombre}>{prod.descripcion}</div>
                <div className={styles.prodCodigo}>Cód. barra: {prod.codigoBarra}</div>
              </div>
              <div className={styles.prodMeta}>
                <div className={styles.prodPrecio}>{formatGs(prod.precio)}</div>
                <span className={styles.stockBadge}>
                  Stock: {prod.stockDisponible}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default ModalBusqueda;
