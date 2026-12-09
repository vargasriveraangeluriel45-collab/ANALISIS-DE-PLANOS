/**
 * Genera SVG arquitectónicos de alta precisión como fallback cuando
 * las fotografías reales aún no se han colocado en public/images/.
 */

export function getFallbackSvg(item, mode = 'original') {
  const isAnalyzed = mode === 'analizada';
  const { codigo, nombre, escala, ubicacion, planos } = item;

  const bg = isAnalyzed ? '#121212' : '#EAE7DF';
  const fg = isAnalyzed ? '#F7F6F2' : '#1A1A1A';
  const gridColor = isAnalyzed ? 'rgba(255,255,255,0.07)' : 'rgba(26,26,26,0.08)';
  const subColor = isAnalyzed ? '#A0A0A0' : '#6E6E6E';

  // Coordenadas isométricas simples para el diagrama esquemático en el placeholder
  const floorFill = planos.plataforma
    ? isAnalyzed
      ? '#E5C19C'
      : 'rgba(26,26,26,0.12)'
    : 'none';
  const roofFill = planos.cubierta
    ? isAnalyzed
      ? '#76B5B0'
      : 'rgba(26,26,26,0.08)'
    : 'none';
  const wallN = planos.muroNorte
    ? isAnalyzed
      ? '#6BA4D9'
      : 'rgba(26,26,26,0.16)'
    : 'none';
  const wallE = planos.muroEste
    ? isAnalyzed
      ? '#6BA4D9'
      : 'rgba(26,26,26,0.12)'
    : 'none';
  const wallW = planos.muroOeste
    ? isAnalyzed
      ? '#6BA4D9'
      : 'rgba(26,26,26,0.10)'
    : 'none';
  const wallS = planos.muroSur
    ? isAnalyzed
      ? '#6BA4D9'
      : 'rgba(26,26,26,0.14)'
    : 'none';

  const strokeActive = isAnalyzed ? '#F7F6F2' : '#1A1A1A';
  const strokeDash = isAnalyzed ? 'rgba(255,255,255,0.28)' : 'rgba(26,26,26,0.25)';

  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560" width="800" height="560">
  <rect width="800" height="560" fill="${bg}"/>
  <defs>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="${gridColor}" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="800" height="560" fill="url(#grid)"/>

  <!-- Marco técnico -->
  <rect x="24" y="24" width="752" height="512" fill="none" stroke="${strokeDash}" stroke-width="1"/>

  <!-- Encabezado técnico -->
  <text x="48" y="64" font-family="monospace" font-size="14" fill="${subColor}" letter-spacing="2">
    WILLOW TEAROOMS // ${codigo} // ${escala.toUpperCase()}
  </text>
  <text x="48" y="92" font-family="sans-serif" font-size="20" font-weight="600" fill="${fg}">
    ${escapeXml(nombre)}
  </text>

  <!-- Cubo isométrico esquemático centrado -->
  <g transform="translate(400, 295)">
    <!-- Aristas punteadas del cubo envolvente -->
    <polygon points="0,-120 120,-55 120,75 0,140 -120,75 -120,-55" fill="none" stroke="${strokeDash}" stroke-width="1.2" stroke-dasharray="5,5"/>
    <line x1="0" y1="-120" x2="0" y2="10" stroke="${strokeDash}" stroke-width="1" stroke-dasharray="4,4"/>
    <line x1="-120" y1="75" x2="0" y2="10" stroke="${strokeDash}" stroke-width="1" stroke-dasharray="4,4"/>
    <line x1="120" y1="75" x2="0" y2="10" stroke="${strokeDash}" stroke-width="1" stroke-dasharray="4,4"/>

    <!-- Muro Norte (fondo izq) -->
    ${planos.muroNorte ? `<polygon points="-120,-55 0,-120 0,10 -120,75" fill="${wallN}" fill-opacity="0.72" stroke="${strokeActive}" stroke-width="1.5"/>` : ''}
    <!-- Muro Este (fondo der) -->
    ${planos.muroEste ? `<polygon points="0,-120 120,-55 120,75 0,10" fill="${wallE}" fill-opacity="0.62" stroke="${strokeActive}" stroke-width="1.5"/>` : ''}
    <!-- Plataforma (suelo) -->
    ${planos.plataforma ? `<polygon points="0,10 120,75 0,140 -120,75" fill="${floorFill}" fill-opacity="0.85" stroke="${strokeActive}" stroke-width="1.5"/>` : ''}
    <!-- Muro Oeste (frente izq) -->
    ${planos.muroOeste ? `<polygon points="-120,-55 0,10 0,140 -120,75" fill="${wallW}" fill-opacity="0.52" stroke="${strokeActive}" stroke-width="1.5"/>` : ''}
    <!-- Muro Sur (frente der) -->
    ${planos.muroSur ? `<polygon points="0,10 120,-55 120,75 0,140" fill="${wallS}" fill-opacity="0.48" stroke="${strokeActive}" stroke-width="1.5"/>` : ''}
    <!-- Cubierta (techo) -->
    ${planos.cubierta ? `<polygon points="0,-120 120,-55 0,10 -120,-55" fill="${roofFill}" fill-opacity="0.82" stroke="${strokeActive}" stroke-width="1.5"/>` : ''}
  </g>

  <!-- Pie de foto técnico -->
  <text x="48" y="492" font-family="monospace" font-size="12" fill="${subColor}">
    ${isAnalyzed ? 'MODO: ANÁLISIS MORFOLÓGICO DE PLANOS' : 'MODO: REGISTRO FOTOGRÁFICO (PLACEHOLDER)'}
  </text>
  <text x="48" y="514" font-family="sans-serif" font-size="13" fill="${subColor}">
    ${escapeXml(ubicacion)}
  </text>
</svg>`.trim();

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}
