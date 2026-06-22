// ─── Base URL ─────────────────────────────────────────────────────────────────
// En desarrollo (npm run dev): usa ruta relativa → el proxy de Vite la redirige
//   al backend real evitando problemas de CORS.
// En producción (npm run build): cambia a la URL absoluta del servidor.
const BASE_URL = 'https://localhost:5001/api/v1/';

// ─── Helper fetch ─────────────────────────────────────────────────────────────
const request = async (endpoint, options = {}) => {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }

  return response.json();
};

// ─── LOGIN ────────────────────────────────────────────────────────────────────
// POST /api/v1/Auth/login          ← ruta real del Swagger
// Body:     { "usuario": "pedro", "clave": "123" }
// Response: { "code": "OK", "message": "Login Exitoso",
//             "data": [{ "codVendedor": 1, "desVendedor": "Juan Caceres" }] }
export const loginRequest = async (usuario, clave) => {
  return request('Auth/login', {              // 👈 Auth/login con mayúscula
    method: 'POST',
    body: JSON.stringify({ usuario, clave }),
  });
};

// ─── BUSCAR ARTÍCULO ──────────────────────────────────────────────────────────
// GET /api/v1/articulo/busqueda?q=<termino>
// Response: { "productos": [{ "codProducto": 1, "codigoBarra": "0123456",
//             "descripcion": "...", "stockDisponible": 150, "precio": 25000 }] }
export const buscarProductos = async (termino, signal) => {
  const params = new URLSearchParams();
  const value = termino?.trim() || '%';
  params.append('q', value);
  return request(`articulo/busqueda?${params.toString()}`, { signal });
};

// ─── GRABAR PEDIDO ────────────────────────────────────────────────────────────
// POST /api/v1/pedido/nuevo
// Body: { "codVendedor": 1, "nombreCliente": "Juan Jose",
//         "detalle": [{ "codProducto": 1, "cantidad": 1 }] }
// NOTA: fecha y hora NO se envían — el backend las genera automáticamente.
// Response: { "code": "OK", "message": "Pedido Guardado", "data": [] }
export const grabarPedido = async (codVendedor, nombreCliente, detalle) => {
  return request('pedido/nuevo', {
    method: 'POST',
    body: JSON.stringify({
      codVendedor,
      nombreCliente,
      detalle: detalle.map(({ codProducto, cantidad }) => ({ codProducto, cantidad })),
      // fecha y hora omitidas intencionalmente — las pone el backend
    }),
  });
};
