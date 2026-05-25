# 🧮 Calculadora de Magnitudes Físicas

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

---

## 👤 Información del Estudiante

| Campo    | Detalle                        |
|----------|--------------------------------|
| **Nombre**   | Tu Nombre Completo         |
| **Programa** | Ingeniería de Software     |
| **Materia**  | Construcción de Algoritmos |
| **Parcial**  | Segundo Parcial            |

---

## 📋 Descripción del Proyecto

Calculadora web desarrollada como proyecto del segundo parcial de la materia **Construcción de Algoritmos**. Implementa **10 magnitudes físicas fundamentales** utilizando las tecnologías básicas del desarrollo web: **HTML, CSS y JavaScript**.

La aplicación permite al usuario ingresar los valores necesarios para cada fórmula física, valida los datos ingresados (campos vacíos, divisiones por cero, valores negativos inválidos) y presenta el resultado de forma clara con la fórmula sustituida.

---

## ⚗️ Fórmulas Implementadas (10 cálculos)

| # | Magnitud | Fórmula | Unidad |
|---|----------|---------|--------|
| 1 | **Velocidad** | v = d / t | m/s |
| 2 | **Aceleración** | a = Δv / Δt | m/s² |
| 3 | **Fuerza** | F = m · a | N (Newton) |
| 4 | **Trabajo** | W = F · d · cos(θ) | J (Joule) |
| 5 | **Energía Cinética** | K = ½ · m · v² | J (Joule) |
| 6 | **Energía Potencial Gravitatoria** | U = m · g · h | J (Joule) |
| 7 | **Densidad** | ρ = m / V | kg/m³ |
| 8 | **Presión** | P = F / A | Pa (Pascal) |
| 9 | **Carga Eléctrica** | q = I · t | C (Coulomb) |
| 10 | **Ley de Ohm** | V = I · R | V (Volt) |

---

## 📁 Estructura del Proyecto

```
calculadora-fisica-nombre-apellido/
│
├── index.html   ← Estructura HTML principal de la calculadora
├── style.css    ← Estilos visuales (paleta beige, marrón, blanco, negro)
├── script.js    ← Lógica de cálculo, validaciones y funciones interactivas
└── README.md    ← Documentación del proyecto (este archivo)
```

---

## ✅ Validaciones implementadas

- ⚠️ **Campos vacíos** — Se verifica que todos los inputs tengan valor antes de calcular
- ➗ **División por cero** — Detectado en: Velocidad (t=0), Aceleración (Δt=0), Densidad (V=0), Presión (A=0)
- ➖ **Valores negativos inválidos** — Masa, volumen, área y tiempo se validan para no ser negativos
- 🔢 **Resultado inválido** — Se verifica que el resultado sea un número finito (NaN / Infinity)

---

## 🚀 Instrucciones para ejecutar

### Opción 1 — Abrir directamente (más fácil)
1. Descarga o clona este repositorio
2. Abre el archivo `index.html` con cualquier navegador web moderno
3. ¡Listo! No requiere instalación adicional ni servidor

### Opción 2 — Clonar con Git
```bash
# 1. Clonar el repositorio
git clone https://github.com/TU_USUARIO/calculadora-fisica-nombre-apellido.git

# 2. Entrar a la carpeta
cd calculadora-fisica-nombre-apellido

# 3. Abrir index.html en el navegador
# En Windows:
start index.html

# En Mac:
open index.html

# En Linux:
xdg-open index.html
```

### Opción 3 — Ver en línea (GitHub Pages)
Si el repositorio tiene GitHub Pages activado, la calculadora está disponible en:
```
https://TU_USUARIO.github.io/calculadora-fisica-nombre-apellido/
```

---

## 🎨 Diseño

- **Paleta de colores:** Beige · Marrón · Blanco · Negro
- **Fuentes:** Playfair Display (títulos) + Inter (texto) + Fira Code (código/fórmulas)
- **Diseño responsivo:** Adaptable a móviles, tablets y escritorio
- **Interactividad:** Pestañas, validación en tiempo real, tecla Enter para calcular

---

## 🛠️ Tecnologías utilizadas

- **HTML5** — Estructura semántica del documento
- **CSS3** — Estilos, variables CSS, animaciones, diseño grid y responsive
- **JavaScript (Vanilla ES6)** — Lógica de cálculo, validaciones y DOM

---

## 📊 Criterios de Evaluación

| Criterio | Puntos |
|----------|--------|
| Funcionalidad de los 10 cálculos | 40 pts |
| Organización y estructura del código | 15 pts |
| Interfaz visual clara y responsiva | 15 pts |
| Validaciones y manejo de errores | 10 pts |
| Uso correcto de GitHub y README | 10 pts |
| Entrega puntual | 10 pts |
| **Total** | **100 pts** |

---

## 📅 Información de entrega

- **Fecha límite:** Jueves 22 de mayo, 22:00 hrs
- **Materia:** Construcción de Algoritmos — Segundo Parcial
- **Programa:** Ingeniería de Software — Primer Semestre
