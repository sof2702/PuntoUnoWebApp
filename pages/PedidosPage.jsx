import { useState } from 'react';
import { Plus, Trash2, CheckCircle, ShoppingCart, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { grabarPedido } from '../services/api';
import { mockGrabarPedido, USE_MOCK } from '../services/mockData';
import Topbar from '../components/Topbar';
import ModalBusqueda from '../components/ModalBusqueda';
import styles from './PedidosPage.module.css';

const formatGs = (n) => 'Gs. ' + Math.round(n).toLocaleString('es-PY');

// ─── Fila de producto en el detalle ──────────────────────────────────────────
const DetalleRow = ({ item, onQtyChange, onRemove }) => {
  const subtotal = item.precio * item.cantidad;
  return (
    <div className={styles.detalleRow}>
      <div className={styles.detalleProd}>
        <div className={styles.detalleNombre}>{item.descripcion}</div>
        <div className={styles.detallePrecioUnit}>{formatGs(item.precio)} / u</div>
      </div>
      <div className={styles.detallePrecio}>{formatGs(item.precio)}</div>
      <div className={styles.detalleCantidad}>
        <input
          type="number"
          className={styles.qtyInput}
          min={1}
          max={item.stockDisponible}
          value={item.cantidad}
          onChange={(e) => onQtyChange(item.codProducto, e.target.value)}
        />
      </div>
      <div className={styles.detalleSubtotal}>{formatGs(subtotal)}</div>
      <div>
        <button
          className={styles.btnDel}
          onClick={() => onRemove(item.codProducto)}
          aria-label="Eliminar producto"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );
};

// ─── Pantalla de éxito ────────────────────────────────────────────────────────
const SuccessOverlay = ({ mensaje, onNuevo }) => (
  <div className={styles.successOverlay}>
    <div className={styles.successCard}>
      <CheckCircle size={56} color="#2e7d32" strokeWidth={1.5} />
      <h2 className={styles.successTitle}>¡Pedido Grabado!</h2>
      <p className={styles.successMsg}>{mensaje}</p>
      <button className="btn-primary" onClick={onNuevo} style={{ width: '100%', justifyContent: 'center' }}>
        Nuevo Pedido
      </button>
    </div>
  </div>
);

// ─── Página principal de Pedidos ──────────────────────────────────────────────
const PedidosPage = () => {
  const { vendedor } = useAuth();
  const [nombreCliente, setNombreCliente] = useState('');
  const [detalle, setDetalle] = useState([]);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [procesando, setProcesando] = useState(false);
  const [error, setError] = useState('');
  const [exito, setExito] = useState('');
  const [clienteError, setClienteError] = useState(false);

  const totalGeneral = detalle.reduce((s, d) => s + d.precio * d.cantidad, 0);

  // Agregar producto desde el modal
  const agregarProducto = (prod) => {
    setDetalle((prev) => {
      const existe = prev.find((d) => d.codProducto === prod.codProducto);
      if (existe) {
        return prev.map((d) =>
          d.codProducto === prod.codProducto ? { ...d, cantidad: d.cantidad + 1 } : d
        );
      }
      return [...prev, { ...prod, cantidad: 1 }];
    });
  };

  // Actualizar cantidad
  const updateQty = (cod, val) => {
    const qty = Math.max(1, parseInt(val) || 1);
    setDetalle((prev) =>
      prev.map((d) => (d.codProducto === cod ? { ...d, cantidad: qty } : d))
    );
  };

  // Eliminar producto
  const removeProducto = (cod) => {
    setDetalle((prev) => prev.filter((d) => d.codProducto !== cod));
  };

  // Procesar pedido
  const procesarPedido = async () => {
    if (!nombreCliente.trim()) {
      setClienteError(true);
      document.getElementById('inputNombreCliente')?.focus();
      return;
    }
    if (detalle.length === 0) {
      setError('Agregá al menos un producto antes de procesar.');
      return;
    }

    setProcesando(true);
    setError('');

    try {
      const fn = USE_MOCK ? mockGrabarPedido : grabarPedido;
      const res = await fn(
        vendedor.codVendedor,
        nombreCliente.trim(),
        detalle
      );
      if (res.code === 'OK') {
        setExito(`Pedido para "${nombreCliente}" procesado con ${detalle.length} producto(s).`);
      } else {
        setError(res.message || 'No se pudo grabar el pedido.');
      }
    } catch (e) {
      setError('Error de conexión al intentar grabar el pedido.');
    } finally {
      setProcesando(false);
    }
  };

  // Resetear para nuevo pedido
  const nuevoPedido = () => {
    setNombreCliente('');
    setDetalle([]);
    setExito('');
    setError('');
    setClienteError(false);
  };

  return (
    <div className={styles.page}>
      <Topbar />

      <main className={styles.main}>
        {/* ── Encabezado del pedido ── */}
        <div className={styles.sectionTitle}>
          <ShoppingCart size={18} />
          Nuevo Pedido
        </div>

        <div className="card" style={{ marginBottom: '1rem' }}>
          <div className={styles.formRow}>
            <div className={styles.formField}>
              <label htmlFor="inputNombreCliente">Nombre del Cliente *</label>
              <input
                id="inputNombreCliente"
                type="text"
                className={`input ${clienteError ? 'error' : ''}`}
                placeholder="Ej: Juan Pérez"
                value={nombreCliente}
                onChange={(e) => { setNombreCliente(e.target.value); setClienteError(false); }}
              />
              {clienteError && (
                <span className={styles.fieldError}>El nombre del cliente es obligatorio</span>
              )}
            </div>
            <div className={styles.formField}>
              <label>Vendedor</label>
              <input
                type="text"
                className="input"
                value={vendedor?.desVendedor || ''}
                readOnly
              />
            </div>
          </div>
        </div>

        {/* ── Productos ── */}
        <div className={styles.sectionTitle}>
          <Plus size={18} />
          Productos del Pedido
        </div>

        <div className="card">
          {/* Botón agregar */}
          <div className={styles.addBar}>
            <button className="btn-primary" onClick={() => setModalAbierto(true)}>
              <Plus size={16} />
              Agregar Producto
            </button>
            {detalle.length > 0 && (
              <span className={styles.countBadge}>{detalle.length} producto(s)</span>
            )}
          </div>

          {/* Error */}
          {error && (
            <div className={styles.errorMsg}>
              <AlertCircle size={15} />
              <span>{error}</span>
            </div>
          )}

          {/* Encabezado tabla */}
          {detalle.length > 0 && (
            <div className={styles.detalleHeader}>
              <span>Producto</span>
              <span>Precio</span>
              <span style={{ textAlign: 'center' }}>Cantidad</span>
              <span style={{ textAlign: 'right' }}>Subtotal</span>
              <span></span>
            </div>
          )}

          {/* Filas */}
          {detalle.length === 0 ? (
            <div className={styles.emptyState}>
              <ShoppingCart size={40} color="var(--gray-300)" />
              <p>Sin productos agregados</p>
              <span>Hacé clic en "Agregar Producto" para comenzar</span>
            </div>
          ) : (
            detalle.map((item) => (
              <DetalleRow
                key={item.codProducto}
                item={item}
                onQtyChange={updateQty}
                onRemove={removeProducto}
              />
            ))
          )}

          {/* Totales y procesar */}
          {detalle.length > 0 && (
            <div className={styles.totalesBar}>
              <div>
                <div className={styles.totalLabel}>Total del Pedido</div>
                <div className={styles.totalValue}>{formatGs(totalGeneral)}</div>
              </div>
              <button
                className="btn-yellow"
                onClick={procesarPedido}
                disabled={procesando}
              >
                {procesando ? (
                  <>
                    <span className={styles.spinner} />
                    Procesando...
                  </>
                ) : (
                  <>
                    <CheckCircle size={18} />
                    Procesar Pedido
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Modal de búsqueda */}
      {modalAbierto && (
        <ModalBusqueda
          onAgregar={agregarProducto}
          onClose={() => setModalAbierto(false)}
        />
      )}

      {/* Overlay de éxito */}
      {exito && <SuccessOverlay mensaje={exito} onNuevo={nuevoPedido} />}
    </div>
  );
};

export default PedidosPage;
