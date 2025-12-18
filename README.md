# 🫀 PulseAI

**PulseAI** es una aplicación web de análisis médico basada en Inteligencia Artificial que permite realizar predicciones sobre datos de **células sanguíneas** (hematología) y **latidos cardíacos** (cardiología) utilizando modelos de Machine Learning.

> ⚠️ **Nota**: Este repositorio es privado y contiene información sensible como endpoints de APIs y configuraciones de producción. Para documentación pública o demostraciones, consulte [DOCUMENTATION.md](DOCUMENTATION.md).

## 🎯 Características

### 🩸 Módulo de Hematología (BloodMNIST)

- Clasificación automática de 8 tipos de células sanguíneas
- Visualización microscópica de muestras (28x28 px)
- Análisis de probabilidades en tiempo real
- Dataset: BloodMNIST Test Set (3,421 muestras)

### 💓 Módulo de Cardiología (HeartBeat)

- Análisis de señales de latidos cardíacos (ECG)
- Clasificación de diferentes tipos de arritmias
- Visualización de ondas cardíacas con Chart.js
- Configuración de umbrales de detección

## 🛠️ Tecnologías

- **Framework**: Angular 20.3.0
- **Lenguaje**: TypeScript 5.9.2
- **Visualización**: Chart.js 4.5.1
- **Estilos**: CSS Variables (Dark/Light Mode)
- **Build**: Angular CLI con standalone components
- **Testing**: Jasmine + Karma

## 📦 Instalación

### Prerrequisitos

- Node.js 18.x o superior
- npm 9.x o superior

### Pasos

1. **Clonar el repositorio**

```bash
git clone <tu-repo-privado>
cd PulseAI
```

2. **Instalar dependencias**

```bash
npm install
```

3. **Configurar variables de entorno**

Crea o edita los archivos de configuración en `src/environments/`:

```typescript
// src/environments/environment.development.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5000/api', // Tu API local
};

// src/environments/environment.ts
export const environment = {
  production: true,
  apiUrl: 'https://tu-api-produccion.com/api', // Tu API de producción
};
```

> ⚠️ **IMPORTANTE**: Nunca subas estos archivos con credenciales reales a repositorios públicos.

4. **Iniciar servidor de desarrollo**

```bash
npm start
# o
ng serve
```

Navega a `http://localhost:4200/`

## 🏗️ Estructura del Proyecto

```
PulseAI/
├── src/
│   ├── app/
│   │   ├── core/                    # Servicios y interfaces core
│   │   │   ├── interfaces/
│   │   │   │   ├── blood-response.interface.ts
│   │   │   │   └── heartBeat-response.interface.ts
│   │   │   └── services/
│   │   │       ├── blood.service.ts
│   │   │       └── heartbeats.service.ts
│   │   │
│   │   ├── modules/
│   │   │   ├── home/               # Landing page
│   │   │   └── predictions/        # Módulos de predicción
│   │   │       ├── components/
│   │   │       │   ├── blood-predict/    # Módulo de hematología
│   │   │       │   └── heartBeat-predict/ # Módulo de cardiología
│   │   │       └── page/
│   │   │
│   │   ├── shared/                 # Componentes compartidos
│   │   │   ├── header-section/
│   │   │   ├── footer-section/
│   │   │   └── toggle/
│   │   │
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   │
│   ├── environments/               # ⚠️ Archivos sensibles (gitignored)
│   │   ├── environment.ts
│   │   └── environment.development.ts
│   │
│   └── index.html
│
├── angular.json
├── package.json
└── README.md
```

## 🚀 Scripts Disponibles

```bash
# Desarrollo
npm start              # Inicia el servidor de desarrollo
npm run watch          # Build en modo watch

# Testing
npm test               # Ejecuta tests unitarios

# Producción
npm run build          # Build optimizado para producción
```

## 🎨 Características Técnicas

- **Standalone Components**: Uso de la nueva API de componentes standalone de Angular
- **Signals**: Gestión reactiva de estado con Angular Signals
- **Routing**: Sistema de rutas con lazy loading
- **Theming**: Soporte para modo oscuro/claro con CSS variables
- **Responsive**: Diseño completamente adaptable
- **TypeScript Strict**: Configuración estricta de TypeScript

## 🔒 Seguridad y Privacidad

Este proyecto contiene información sensible:

- URLs de APIs backend
- Endpoints de servicios de predicción
- Configuraciones de entorno

**Para compartir el proyecto públicamente:**

1. Usa el archivo `DOCUMENTATION.md` para documentación pública
2. Crea un fork público sin archivos sensibles
3. Reemplaza endpoints reales por ejemplos
4. Usa variables de entorno en lugar de valores hardcodeados

## 📝 Configuración de .gitignore

Asegúrate de que tu `.gitignore` incluya:

```gitignore
# Archivos de entorno
/src/environments/environment.ts
/src/environments/environment.development.ts
/src/environments/*.local.ts

# Configuraciones locales
.env
.env.local
```

## 🤝 Contribución

Este es un proyecto privado. Para contribuir:

1. Crea una rama desde `main`
2. Realiza tus cambios
3. Asegúrate de no incluir información sensible
4. Crea un Pull Request

## 📄 Licencia

Proyecto privado - Todos los derechos reservados

## 👥 Autor

Desarrollado para proyecto de maestría

---

**💡 Para documentación pública o presentaciones**, consulta el archivo [DOCUMENTATION.md](DOCUMENTATION.md) que contiene información general sin detalles sensibles.
