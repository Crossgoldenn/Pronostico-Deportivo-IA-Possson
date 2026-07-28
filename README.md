# ⚽ Pronóstico Deportivo IA & Analizador Algorítmico (ApuestIA)

Plataforma analítica avanzada para la **predicción de partidos deportivos y detección de valor en apuestas**, combinando modelos matemáticos deterministas (Distribución de Poisson, Ratings ELO, Simulación Monte Carlo y Criterio de Kelly) con Inteligencia Artificial Generativa (**Google Gemini API**) y datos de cuotas en tiempo real (**The Odds API** & datos de **FBref**).

---

## 🚀 Características Principales

1. **🤖 Predictor Algorítmico Poisson & ELO**:
   - Cálculo de probabilidades de Victoria Local, Empate y Victoria Visitante basado en fuerza de ataque y defensa histórica.
   - Matriz de probabilidades de Marcadores Exactos (0-0 hasta 5-5) derivada de la Distribución de Poisson.
   - Simulación Monte Carlo para proyección de tendencias de goles/puntos.

2. **📈 Radar ApuestIA (Valor Esperado Positive EV+)**:
   - Detección automática de discrepancias de cuotas (*Soft Bookmakers* vs *Sharp Bookmakers* como Pinnacle).
   - Cálculo del porcentaje de **Expected Value (EV+)** e indicación de stake óptimo mediante la **Fórmula de Kelly (Kelly Criterion)**.
   - Historial transparente de apuestas finalizadas con Win Rate, ROI y métricas CLV (*Closing Line Value*).

3. **📊 Estadísticas Avanzadas FBref / Sports Reference**:
   - Tablas de posiciones detalladas para Liga MX, Premier League, La Liga y UEFA Champions League.
   - Métricas de rendimiento profundo: **xG (Expected Goals)**, **xGA (Expected Goals Against)**, diferencia de goles y goleadores.

4. **🧠 Asistente Deportivo IA (Google Gemini API)**:
   - Chat interactivo que responde preguntas sobre alineaciones, bajas de jugadores, táctica y contexto de partidos.
   - Utiliza **Google Search Grounding** para obtener la información más reciente de noticias y lesiones.

---

## 🛠️ Arquitectura Tecnológica

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Lucide React Icons, Motion (Framer Motion).
- **Backend / API**: Node.js, Express.js (Endpoints `/api/*` optimizados para serverless).
- **Modelos IA**: Google Gemini (`@google/genai` SDK).
- **Fuentes de Datos**: The Odds API (cuotas de casas de apuestas en vivo) + FBref Data Engine.
- **Plataforma de Despliegue**: Vercel (Configurado con `vercel.json` y Serverless API routes).

---

## 🗝️ Variables de Entorno

Para habilitar todas las funcionalidades en producción y desarrollo, se requieren las siguientes variables de entorno:

| Variable | Descripción | Requerido |
| :--- | :--- | :--- |
| `GEMINI_API_KEY` | Clave API de Google AI Studio para el Asistente IA | **Sí** |
| `THE_ODDS_API_KEY` | Clave API de The Odds API para cuotas en vivo | **Sí** |

### Configuración en Vercel:
1. Ve al panel de **Vercel** > Selecciona tu proyecto (`pronostico-deportivo-ia-posson`).
2. Dirígete a **Settings** > **Environment Variables** (en el menú lateral izquierdo).
3. Agrega `GEMINI_API_KEY` con tu clave de Google AI Studio.
4. Agrega `THE_ODDS_API_KEY` con tu clave de The Odds API.
5. Selecciona los entornos **Production**, **Preview** y **Development**.
6. Haz clic en **Save** y re-despliega tu aplicación (**Deployments** > **Redeploy**).

---

## 💻 Instalación y Ejecución Local

### Prerrequisitos
- Node.js (v18 o superior)
- npm o bun

### Pasos

1. **Clonar el repositorio e instalar dependencias**:
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd pronostico-deportivo-ia
   npm install
   ```

2. **Crear archivo de variables de entorno**:
   Crea un archivo `.env` en la raíz del proyecto basado en `.env.example`:
   ```env
   GEMINI_API_KEY=tu_clave_de_gemini
   THE_ODDS_API_KEY=tu_clave_de_the_odds_api
   ```

3. **Ejecutar servidor de desarrollo**:
   ```bash
   npm run dev
   ```
   Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

4. **Compilar para Producción**:
   ```bash
   npm run build
   ```

---

## 📄 Estructura del Proyecto

```text
├── app.ts                  # Servidor Express con endpoints /api
├── server.ts               # Punto de entrada del servidor en desarrollo
├── vercel.json             # Configuración de rutas y reescrituras para Vercel
├── package.json            # Dependencias del proyecto y scripts
├── src/
│   ├── components/         # Componentes React de la interfaz
│   │   ├── AlgorithmicTab.tsx # Dashboard Algorítmico Poisson/ELO
│   │   ├── ApuestIATab.tsx    # Oportunidades EV+ y Calculadora Kelly
│   │   ├── AssistantTab.tsx   # Asistente Virtual Gemini AI
│   │   ├── FBrefTab.tsx       # Tablas de Posiciones y xG
│   │   └── PredictorTab.tsx   # Visor de Partidos y Pronósticos
│   ├── services/           # Lógica de simulación matemática y datos
│   └── App.tsx             # Componente principal con navegación
└── README.md               # Documentación del proyecto
```

---

## 🎓 Créditos y Referencias
- **Modelo de Poisson**: Aplicación de probabilidades discretas para modelar conteos de goles independientes.
- **Sistema ELO**: Ponderación adaptativa del rendimiento relativo de los equipos.
- **Criterio de Kelly**: Optimización matemática de capital para maximización de crecimiento logarítmico.
