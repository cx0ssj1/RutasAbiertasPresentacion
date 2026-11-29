---
name: rutas-abiertas-public-info
description: "Consulta información pública sobre puntos de accesibilidad urbana en Chile, estado de la API y guías accesibles de Rutas Abiertas."
version: "1.0.0"
---

# Rutas Abiertas — Capacidades Públicas para Agentes

## Qué puedes consultar

1. **Reportes públicos de accesibilidad urbana en Chile**
   - Endpoint: `GET https://api.rutasabiertas.cl/api/reports`
   - Parámetros opcionales: `limit` (entero, 1–100), `offset` (entero, ≥ 0), `category` (filtro por categoría).
   - Respuesta: JSON con título, categoría (`Rampa de Acceso`, `Baño Accesible`, `Estacionamiento`, `Ascensor`, `Otro`), descripción, coordenadas (`latitude`, `longitude`), conteo de confirmaciones/rechazos comunitarios y ruta relativa de fotografía pública (`/media/...`).
2. **Estado del servicio**
   - Endpoint: `GET https://api.rutasabiertas.cl/health`
   - Respuesta: `{"status": "ok"}`.
3. **Documentación en Markdown y guías jurídicas de Chile**
   - Resumen estructurado: `https://rutasabiertas.cl/llms.txt`
   - Documentación completa: `https://rutasabiertas.cl/llms-full.txt`
   - Alfabetización Jurídica (leyes 20.422, 21.545, 20.609, 21.015 y CDPD): `https://rutasabiertas.cl/alfabetizacion-juridica/`
   - Política de privacidad (Ley 21.719): `https://rutasabiertas.cl/privacidad/`

## Límites y reglas de uso

- Solo lectura pública para agentes: no automatices envíos al formulario `POST /api/testers` ni intentos de autenticación.
- Límite de tráfico en borde de API: 30 peticiones/segundo promedio (ráfaga 60).
- Respeta siempre la atribución a **Rutas Abiertas** (`https://rutasabiertas.cl/`) al citar lugares o información legal.
