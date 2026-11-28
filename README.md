# Rutas Abiertas — Presentación Web

<div align="center">
  
  ![Logo Rutas Abiertas](logo/logo_sin_fondo.png)
  
  **Una plataforma web para presentar el proyecto Rutas Abiertas**
  
  [![HTML](https://img.shields.io/badge/HTML-100%25-E34F26?style=flat&logo=html5&logoColor=white)](https://github.com/cx0ssj1/RutasAbiertasPresentacion)
  [![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.3-7952B3?style=flat&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
  [![WCAG](https://img.shields.io/badge/Accesibilidad-WCAG%202.1%20AA-2E7D58?style=flat)](https://rutasabiertas.cl)

</div>

---

## 📖 Sobre el Proyecto

**Rutas Abiertas** es una aplicación móvil colaborativa diseñada para identificar, registrar y compartir puntos accesibles en todo Chile, promoviendo la inclusión y derribando barreras de accesibilidad.

Esta **página de presentación web** muestra el proyecto de forma interactiva, incluyendo:
- 🎯 El contexto y problema que busca resolver
- 💡 La solución propuesta y casos de uso
- 🛠️ Metodología de desarrollo (SCRUM)
- 🏗️ Arquitectura técnica y tecnologías
- 📱 Capturas de pantalla de la aplicación móvil
- 👥 Información del equipo de desarrollo

---

## 🌟 Características de la Presentación

✨ **Diseño Responsivo** — Compatible con dispositivos móviles, tablets y escritorio  
🔤 **Atkinson Hyperlegible** — La tipografía del Braille Institute, pensada para baja visión, en todo el sitio  
📱 **Recorrido de la app** — Un teléfono fijo que cambia de pantalla según el paso que se está leyendo  
🌗 **Modo Claro / Oscuro** — Sigue el del sistema, se puede cambiar a mano y cambia también las capturas  
🧭 **Navegación Intuitiva** — Menú fijo, salto al contenido y foco visible para teclado  
🖼️ **Capturas livianas** — Versiones WebP en `layouts/web/` (las originales siguen en `layouts/light` y `layouts/dark`)

---

## ⚖️ Alfabetización Jurídica (integrada)

La carpeta [`alfabetizacion-juridica/`](alfabetizacion-juridica/) contiene una plataforma accesible sobre los **derechos de las personas con discapacidad en Chile**, enlazada desde la presentación principal.

- 📚 Marco legal explicado (Ley 20.422, 21.545, 20.609, 21.015 y la CDPD)
- 🤝 Recursos, beneficios y guías de trámites
- ♿ Lectura en voz alta, alto contraste, ajuste de texto y modo oscuro
- 🟢 Paleta verde y tipografía de Rutas Abiertas · Bootstrap 5.3

> Componentes (navbar, footer, modales) se inyectan por `fetch` con rutas relativas, por lo que el sitio funciona montado en cualquier ruta. Requiere servirse vía HTTP (no `file://`).

---

## 🌐 Visualización

Puedes ver la presentación en vivo visitando: [rutasabiertas.cl](https://rutasabiertas.cl) 

---

## 👥 Equipo

| Rol | Nombre | Responsabilidad |
|-----|--------|----------------|
| **Scrum Master** | Mauro Zapata | Liderazgo ágil, gestión de proyecto y coordinación |
| **Desarrollador** | Carlos Salvo | Desarrollo móvil Android, integración y arquitectura |

---

## 🎯 Objetivo del Proyecto Principal

**Rutas Abiertas** busca crear un Chile más accesible e inclusivo, proporcionando una herramienta colaborativa para que más de 2 millones de personas con discapacidad puedan:

- 🔍 Buscar lugares accesibles cercanos
- ➕ Registrar nuevos puntos accesibles
- 🧭 Filtrar por tipo de accesibilidad (rampas, ascensores, baños adaptados)
- 📍 Planificar rutas sin barreras

---

## 📱 Sobre la Aplicación Móvil

La plataforma está desarrollada en:
- **Flutter / Dart** (app móvil con Mapbox y almacenamiento cifrado)
- **FastAPI / Python** (API REST en Docker detrás de Traefik)
- **PostgreSQL + PostGIS** en Supabase (con Row Level Security)

---

## 💚 Contribuciones

Este proyecto forma parte de una iniciativa de inclusión digital. Si deseas contribuir o conocer más sobre el proyecto principal, no dudes en contactarnos.

---

## 📄 Licencia

Este proyecto es parte de un trabajo académico enfocado en accesibilidad e inclusión.

---

<div align="center">
  
  **© 2026 Rutas Abiertas**
  
  *Desarrollado con 💚 para construir un Chile más accesible e inclusivo*
  
</div>
