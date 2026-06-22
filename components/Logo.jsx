// Logo Ferretería N&M — usa el logo SVG real en lugar del dibujo CSS
const Logo = ({ size = 'md', showText = false }) => {
  const sizes = {
    sm: { width: 36, height: 36, text: 14 },
    md: { width: 56, height: 56, text: 16 },
    lg: { width: 96, height: 96, text: 20 },
  };
  const s = sizes[size] || sizes.md;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <img
        src="/logo.svg"
        alt="Ferretería N&M"
        width={s.width}
        height={s.height}
        style={{
          width: s.width,
          height: s.height,
          objectFit: 'contain',
          display: 'block',
        }}
      />
      {showText && (
        <div>
          <div
            style={{
              fontFamily: "'Barlow Condensed', sans-serif",
              fontSize: s.text,
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: 1,
              color: '#1a1a1a',
              lineHeight: 1,
            }}
          >
            Ferretería N&M
          </div>
          <div style={{ fontSize: 11, color: 'rgba(26,26,26,0.65)', marginTop: 2 }}>
            Sistema de Pedidos
          </div>
        </div>
      )}
    </div>
  );
};

export default Logo;
