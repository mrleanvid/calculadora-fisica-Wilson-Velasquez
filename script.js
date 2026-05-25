/* ============================================================
   script.js — Calculadora de Magnitudes Físicas
   Ingeniería de Software | Construcción de Algoritmos
   
   Contiene:
     - 10 funciones de cálculo con validación
     - Control de tabs
     - Sistema de toast
     - Funciones para copiar texto
     - Evento Enter en inputs
   ============================================================ */

'use strict';

/* ============================================================
   UTILIDADES GENERALES
   ============================================================ */

/**
 * Obtiene el valor numérico de un input por su ID.
 * @param {string} id - ID del elemento input
 * @returns {number} - Valor parseado como float
 */
function getVal(id) {
  return parseFloat(document.getElementById(id).value);
}

/**
 * Valida que todos los campos indicados no estén vacíos.
 * @param {string[]} ids - Array de IDs de inputs
 * @returns {boolean} - true si todos tienen valor, false si alguno está vacío
 */
function validateInputs(ids) {
  for (let id of ids) {
    const val = document.getElementById(id).value.trim();
    if (val === '' || val === null || val === undefined) {
      return false;
    }
  }
  return true;
}

/**
 * Muestra el resultado exitoso en la caja de resultados.
 * @param {string} boxId   - ID de la caja de resultado
 * @param {number} value   - Valor calculado
 * @param {string} unit    - Unidad del resultado
 * @param {string} formula - Fórmula con valores sustituidos
 */
function showResult(boxId, value, unit, formula) {
  const box = document.getElementById(boxId);

  // Verificar que el resultado sea válido
  if (isNaN(value) || !isFinite(value)) {
    showError(boxId, 'Resultado inválido. Verifica los valores ingresados.');
    return;
  }

  box.className = 'result-box success';
  box.innerHTML =
    '<span class="result-label">Resultado</span>' +
    '<span class="result-value">' +
      value.toFixed(4) +
      ' <small class="result-unit">' + unit + '</small>' +
    '</span>' +
    '<span class="result-formula">' + formula + '</span>';
}

/**
 * Muestra un mensaje de error en la caja de resultados.
 * @param {string} boxId - ID de la caja de resultado
 * @param {string} msg   - Mensaje de error a mostrar
 */
function showError(boxId, msg) {
  const box = document.getElementById(boxId);
  box.className = 'result-box error';
  box.innerHTML = '⚠️ <strong>Error:</strong> ' + msg;
}

/* ============================================================
   CÁLCULO #1 — VELOCIDAD
   Fórmula: v = d / t
   Unidad resultado: m/s (metros por segundo)
   Validación: tiempo ≠ 0 (división por cero)
   ============================================================ */
function calcVelocidad() {
  // Validar campos vacíos
  if (!validateInputs(['v-d', 'v-t'])) {
    showError('v-result', 'Todos los campos son obligatorios.');
    return;
  }

  const d = getVal('v-d'); // Distancia en metros
  const t = getVal('v-t'); // Tiempo en segundos

  // Validar división por cero
  if (t === 0) {
    showError('v-result', 'El tiempo (t) no puede ser 0 — división por cero.');
    return;
  }

  const resultado = d / t;
  showResult(
    'v-result',
    resultado,
    'm/s',
    'v = ' + d + ' / ' + t + ' = ' + resultado.toFixed(4) + ' m/s'
  );
}

/* ============================================================
   CÁLCULO #2 — ACELERACIÓN
   Fórmula: a = Δv / Δt  →  a = (vf - vi) / t
   Unidad resultado: m/s² (metros por segundo al cuadrado)
   Validación: tiempo ≠ 0 (división por cero)
   ============================================================ */
function calcAceleracion() {
  if (!validateInputs(['a-vf', 'a-vi', 'a-t'])) {
    showError('a-result', 'Todos los campos son obligatorios.');
    return;
  }

  const vf = getVal('a-vf'); // Velocidad final en m/s
  const vi = getVal('a-vi'); // Velocidad inicial en m/s
  const t  = getVal('a-t');  // Tiempo en segundos

  if (t === 0) {
    showError('a-result', 'El tiempo (Δt) no puede ser 0 — división por cero.');
    return;
  }

  const deltaV    = vf - vi;
  const resultado = deltaV / t;

  showResult(
    'a-result',
    resultado,
    'm/s²',
    'a = (' + vf + ' - ' + vi + ') / ' + t + ' = ' + resultado.toFixed(4) + ' m/s²'
  );
}

/* ============================================================
   CÁLCULO #3 — FUERZA
   Fórmula: F = m · a
   Unidad resultado: N (Newton)
   Validación: campos vacíos
   ============================================================ */
function calcFuerza() {
  if (!validateInputs(['f-m', 'f-a'])) {
    showError('f-result', 'Todos los campos son obligatorios.');
    return;
  }

  const m = getVal('f-m'); // Masa en kilogramos
  const a = getVal('f-a'); // Aceleración en m/s²

  // Validar masa negativa
  if (m < 0) {
    showError('f-result', 'La masa no puede ser un valor negativo.');
    return;
  }

  const resultado = m * a;
  showResult(
    'f-result',
    resultado,
    'N (Newton)',
    'F = ' + m + ' kg × ' + a + ' m/s² = ' + resultado.toFixed(4) + ' N'
  );
}

/* ============================================================
   CÁLCULO #4 — TRABAJO
   Fórmula: W = F · d · cos(θ)
   Unidad resultado: J (Joule)
   Validación: campos vacíos, ángulo en grados → convertir a radianes
   ============================================================ */
function calcTrabajo() {
  if (!validateInputs(['w-f', 'w-d', 'w-ang'])) {
    showError('w-result', 'Todos los campos son obligatorios.');
    return;
  }

  const F   = getVal('w-f');   // Fuerza en Newton
  const d   = getVal('w-d');   // Distancia en metros
  const ang = getVal('w-ang'); // Ángulo en grados

  // Convertir ángulo de grados a radianes para Math.cos()
  const rad       = ang * (Math.PI / 180);
  const resultado = F * d * Math.cos(rad);

  showResult(
    'w-result',
    resultado,
    'J (Joule)',
    'W = ' + F + ' N × ' + d + ' m × cos(' + ang + '°) = ' + resultado.toFixed(4) + ' J'
  );
}

/* ============================================================
   CÁLCULO #5 — ENERGÍA CINÉTICA
   Fórmula: K = ½ · m · v²
   Unidad resultado: J (Joule)
   Validación: campos vacíos, masa no negativa
   ============================================================ */
function calcEcinetica() {
  if (!validateInputs(['k-m', 'k-v'])) {
    showError('k-result', 'Todos los campos son obligatorios.');
    return;
  }

  const m = getVal('k-m'); // Masa en kilogramos
  const v = getVal('k-v'); // Velocidad en m/s

  if (m < 0) {
    showError('k-result', 'La masa no puede ser un valor negativo.');
    return;
  }

  const resultado = 0.5 * m * v * v;
  showResult(
    'k-result',
    resultado,
    'J (Joule)',
    'K = 0.5 × ' + m + ' kg × (' + v + ' m/s)² = ' + resultado.toFixed(4) + ' J'
  );
}

/* ============================================================
   CÁLCULO #6 — ENERGÍA POTENCIAL GRAVITATORIA
   Fórmula: U = m · g · h
   Unidad resultado: J (Joule)
   Validación: campos vacíos, masa y altura no negativas
   ============================================================ */
function calcEpotencial() {
  if (!validateInputs(['u-m', 'u-g', 'u-h'])) {
    showError('u-result', 'Todos los campos son obligatorios.');
    return;
  }

  const m = getVal('u-m'); // Masa en kilogramos
  const g = getVal('u-g'); // Gravedad en m/s² (default: 9.81)
  const h = getVal('u-h'); // Altura en metros

  if (m < 0) {
    showError('u-result', 'La masa no puede ser negativa.');
    return;
  }
  if (h < 0) {
    showError('u-result', 'La altura no puede ser negativa.');
    return;
  }

  const resultado = m * g * h;
  showResult(
    'u-result',
    resultado,
    'J (Joule)',
    'U = ' + m + ' kg × ' + g + ' m/s² × ' + h + ' m = ' + resultado.toFixed(4) + ' J'
  );
}

/* ============================================================
   CÁLCULO #7 — DENSIDAD
   Fórmula: ρ = m / V
   Unidad resultado: kg/m³
   Validación: volumen ≠ 0 (división por cero), masa no negativa
   ============================================================ */
function calcDensidad() {
  if (!validateInputs(['d-m', 'd-v'])) {
    showError('d-result', 'Todos los campos son obligatorios.');
    return;
  }

  const m = getVal('d-m'); // Masa en kilogramos
  const v = getVal('d-v'); // Volumen en m³

  if (v === 0) {
    showError('d-result', 'El volumen (V) no puede ser 0 — división por cero.');
    return;
  }
  if (v < 0) {
    showError('d-result', 'El volumen no puede ser negativo.');
    return;
  }
  if (m < 0) {
    showError('d-result', 'La masa no puede ser negativa.');
    return;
  }

  const resultado = m / v;
  showResult(
    'd-result',
    resultado,
    'kg/m³',
    'ρ = ' + m + ' kg / ' + v + ' m³ = ' + resultado.toFixed(4) + ' kg/m³'
  );
}

/* ============================================================
   CÁLCULO #8 — PRESIÓN
   Fórmula: P = F / A
   Unidad resultado: Pa (Pascal)
   Validación: área ≠ 0 (división por cero), área no negativa
   ============================================================ */
function calcPresion() {
  if (!validateInputs(['p-f', 'p-a'])) {
    showError('p-result', 'Todos los campos son obligatorios.');
    return;
  }

  const F = getVal('p-f'); // Fuerza en Newton
  const A = getVal('p-a'); // Área en m²

  if (A === 0) {
    showError('p-result', 'El área (A) no puede ser 0 — división por cero.');
    return;
  }
  if (A < 0) {
    showError('p-result', 'El área no puede ser negativa.');
    return;
  }

  const resultado = F / A;
  showResult(
    'p-result',
    resultado,
    'Pa (Pascal)',
    'P = ' + F + ' N / ' + A + ' m² = ' + resultado.toFixed(4) + ' Pa'
  );
}

/* ============================================================
   CÁLCULO #9 — CARGA ELÉCTRICA
   Fórmula: q = I · t
   Unidad resultado: C (Coulomb)
   Validación: campos vacíos
   ============================================================ */
function calcCarga() {
  if (!validateInputs(['q-i', 'q-t'])) {
    showError('q-result', 'Todos los campos son obligatorios.');
    return;
  }

  const I = getVal('q-i'); // Corriente en Amperios
  const t = getVal('q-t'); // Tiempo en segundos

  if (t < 0) {
    showError('q-result', 'El tiempo no puede ser negativo.');
    return;
  }

  const resultado = I * t;
  showResult(
    'q-result',
    resultado,
    'C (Coulomb)',
    'q = ' + I + ' A × ' + t + ' s = ' + resultado.toFixed(4) + ' C'
  );
}

/* ============================================================
   CÁLCULO #10 — LEY DE OHM
   Fórmula: V = I · R
   Unidad resultado: V (Volt)
   Validación: campos vacíos, resistencia no negativa
   ============================================================ */
function calcOhm() {
  if (!validateInputs(['o-i', 'o-r'])) {
    showError('o-result', 'Todos los campos son obligatorios.');
    return;
  }

  const I = getVal('o-i'); // Corriente en Amperios
  const R = getVal('o-r'); // Resistencia en Ohms

  if (R < 0) {
    showError('o-result', 'La resistencia no puede ser negativa.');
    return;
  }

  const resultado = I * R;
  showResult(
    'o-result',
    resultado,
    'V (Volt)',
    'V = ' + I + ' A × ' + R + ' Ω = ' + resultado.toFixed(4) + ' V'
  );
}

/* ============================================================
   SISTEMA DE TABS
   ============================================================ */

/**
 * Cambia entre las pestañas de la aplicación.
 * @param {string} tab - Nombre del tab ('calculadora' o 'github')
 */
function switchTab(tab) {
  // Desactivar todos los tabs
  document.querySelectorAll('.tab-btn').forEach(function(btn) {
    btn.classList.remove('active');
  });

  // Ocultar todos los contenidos
  document.querySelectorAll('.tab-content').forEach(function(content) {
    content.classList.remove('active');
  });

  // Activar el tab seleccionado
  const tabBtn     = document.getElementById('tab-' + tab);
  const tabContent = document.getElementById('content-' + tab);

  if (tabBtn)     tabBtn.classList.add('active');
  if (tabContent) tabContent.classList.add('active');
}

/* ============================================================
   SISTEMA DE TOAST (notificaciones)
   ============================================================ */

/**
 * Muestra una notificación temporal en la esquina inferior derecha.
 * @param {string} msg - Mensaje a mostrar
 */
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg || '✓ Copiado al portapapeles';
  toast.classList.add('show');
  setTimeout(function() {
    toast.classList.remove('show');
  }, 2500);
}

/* ============================================================
   COPIAR AL PORTAPAPELES
   ============================================================ */

/**
 * Copia texto al portapapeles y actualiza el botón temporalmente.
 * @param {HTMLElement} btn  - Botón que se clickeó
 * @param {string}      text - Texto a copiar
 */
function copySnippet(btn, text) {
  navigator.clipboard.writeText(text)
    .then(function() {
      const original = btn.textContent;
      btn.textContent = '✓ Copiado';
      setTimeout(function() { btn.textContent = original; }, 2000);
      showToast('✓ Comando copiado al portapapeles');
    })
    .catch(function() {
      // Fallback para navegadores sin soporte de clipboard API
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity  = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast('✓ Copiado');
    });
}

/**
 * Copia el contenido del README.md al portapapeles.
 */
function copyReadme() {
  const readme =
`# Calculadora de Magnitudes Físicas

## Información del Estudiante
- **Nombre:** Tu Nombre Completo
- **Programa:** Ingeniería de Software
- **Materia:** Construcción de Algoritmos

## Descripción
Calculadora web que implementa 10 magnitudes físicas fundamentales
utilizando las tecnologías básicas del desarrollo web: HTML, CSS y JavaScript.
Incluye validación de datos, manejo de errores y presentación clara de resultados.

## Fórmulas implementadas
1. Velocidad          → v = d / t
2. Aceleración        → a = Δv / Δt
3. Fuerza             → F = m · a
4. Trabajo            → W = F · d · cos(θ)
5. Energía Cinética   → K = ½ · m · v²
6. Energía Potencial  → U = m · g · h
7. Densidad           → ρ = m / V
8. Presión            → P = F / A
9. Carga Eléctrica    → q = I · t
10. Ley de Ohm        → V = I · R

## Estructura del proyecto
calculadora-fisica-nombre-apellido/
├── index.html   ← Estructura HTML de la calculadora
├── style.css    ← Estilos visuales (paleta beige/marrón)
├── script.js    ← Lógica de cálculo y validaciones
└── README.md    ← Este archivo

## Instrucciones para ejecutar
1. Clona el repositorio:
   git clone https://github.com/TU_USUARIO/calculadora-fisica-nombre-apellido.git
2. Abre la carpeta del proyecto
3. Abre \`index.html\` en cualquier navegador web (Chrome, Firefox, Edge)
4. ¡No requiere instalación adicional ni servidor!

## Tecnologías utilizadas
- HTML5 — estructura semántica
- CSS3  — estilos y diseño responsivo (paleta beige, marrón, blanco, negro)
- JavaScript (Vanilla) — lógica de cálculo y validaciones`;

  navigator.clipboard.writeText(readme)
    .then(function() {
      showToast('✓ README copiado — pégalo en GitHub');
    })
    .catch(function() {
      const ta = document.createElement('textarea');
      ta.value = readme;
      ta.style.position = 'fixed';
      ta.style.opacity  = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast('✓ README copiado');
    });
}

/* ============================================================
   EVENTO: TECLA ENTER EN INPUTS
   Permite calcular presionando Enter en cualquier campo
   ============================================================ */
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.calc-input').forEach(function(input) {
    input.addEventListener('keydown', function(e) {
      if (e.key === 'Enter') {
        // Buscar el botón de calcular dentro de la misma card-body
        const cardBody = this.closest('.card-body');
        if (cardBody) {
          const btn = cardBody.querySelector('.calc-btn');
          if (btn) btn.click();
        }
      }
    });
  });
});
