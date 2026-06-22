// ─── MOCK DATA (usar mientras el backend no esté disponible) ─────────────────
// Cambiar USE_MOCK a false para conectar con la API real

export const USE_MOCK = false;

export const MOCK_VENDEDORES = [
  { codVendedor: 1, desVendedor: 'Juan Cáceres' },
  { codVendedor: 2, desVendedor: 'María González' },
];

export const MOCK_PRODUCTOS = [
  { codProducto: 1,  codigoBarra: '0001234', descripcion: 'Martillo de carpintero 500g',     stockDisponible: 45,  precio: 85000 },
  { codProducto: 2,  codigoBarra: '0002345', descripcion: 'Destornillador Phillips N°2',      stockDisponible: 120, precio: 28000 },
  { codProducto: 3,  codigoBarra: '0003456', descripcion: 'Cinta métrica 5m Stanley',         stockDisponible: 80,  precio: 52000 },
  { codProducto: 4,  codigoBarra: '0004567', descripcion: 'Taladro eléctrico 650W',           stockDisponible: 15,  precio: 450000 },
  { codProducto: 5,  codigoBarra: '0005678', descripcion: 'Tornillos hexagonales 1/4" x50',  stockDisponible: 300, precio: 12000 },
  { codProducto: 6,  codigoBarra: '0006789', descripcion: 'Pintura blanca mate 4L',           stockDisponible: 60,  precio: 95000 },
  { codProducto: 7,  codigoBarra: '0007890', descripcion: 'Clavos de acero 3" x100',         stockDisponible: 500, precio: 15000 },
  { codProducto: 8,  codigoBarra: '0008901', descripcion: 'Llave ajustable 12"',             stockDisponible: 35,  precio: 68000 },
  { codProducto: 9,  codigoBarra: '0009012', descripcion: 'Serrucho 20 dientes',             stockDisponible: 22,  precio: 115000 },
  { codProducto: 10, codigoBarra: '0010123', descripcion: 'Cable eléctrico 2.5mm x10m',      stockDisponible: 100, precio: 78000 },
  { codProducto: 11, codigoBarra: '0011234', descripcion: 'Lija al agua N°120 x10u',         stockDisponible: 200, precio: 18000 },
  { codProducto: 12, codigoBarra: '0012345', descripcion: 'Cinta de aislar 19mm x10m',       stockDisponible: 150, precio: 9000 },
];

// Simula la respuesta del login
export const mockLogin = async (usuario, clave) => {
  await new Promise((r) => setTimeout(r, 600)); // simula latencia
  if (usuario === 'pedro' && clave === '123') {
    return { code: 'OK', message: 'Login Exitoso', data: [MOCK_VENDEDORES[0]] };
  }
  if (usuario === 'maria' && clave === '123') {
    return { code: 'OK', message: 'Login Exitoso', data: [MOCK_VENDEDORES[1]] };
  }
  return { code: 'E01', message: 'Usuario o contraseña incorrectos' };
};

// Simula la búsqueda de productos
export const mockBuscarProductos = async (termino, signal) => {
  if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
  await new Promise((r) => setTimeout(r, 400));
  if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
  const q = termino.trim().toLowerCase();
  const productos = MOCK_PRODUCTOS.filter(
    (p) =>
      p.descripcion.toLowerCase().includes(q) ||
      p.codigoBarra.includes(q)
  );
  return { productos };
};

// Simula el grabado del pedido
export const mockGrabarPedido = async () => {
  await new Promise((r) => setTimeout(r, 800));
  return { code: 'OK', message: 'Pedido Guardado', data: [] };
};
