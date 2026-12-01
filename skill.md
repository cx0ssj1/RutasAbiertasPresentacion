---
name: rutas-abiertas-public-info
description: "Consulta información pública sobre puntos de accesibilidad urbana en Chile, sellos QR comunitarios, estado de la API y guías accesibles de Rutas Abiertas v1.4."
version: "1.4.0"
---

# Rutas Abiertas — Capacidades Públicas para Agentes

## Qué puedes consultar

1. **Reportes públicos de accesibilidad urbana en Chile**
   - Endpoint: `GET https://api.rutasabiertas.cl/api/reports`
   - Parámetros opcionales: `limit` (entero, 1–2000), `offset` (entero, ≥ 0), `category` (filtro por categoría o lista separada por coma).
   - Respuesta: JSON con título, categoría (9 categorías inclusivas: `Rampa de Acceso`, `Baño Adaptado`, `Estacionamiento`, `Ascensor`, `Señalética Táctil / Braille`, `Accesibilidad Auditiva / LSCh`, `Espacio Calma / TEA`, `Barrera / Alerta Temporal`, `Otro`), atributos rápidos (`tags`), frescura (`last_validated_at`), caducidad de barreras (`expires_at`), sello en terreno (`verified_on_site`), coordenadas (`latitude`, `longitude`), conteo de confirmaciones/rechazos y foto pública (`/media/...`).
2. **Sello QR Comunitario de un lugar (público, sin PII)**
   - Resumen JSON: `GET https://api.rutasabiertas.cl/api/reports/{id}/badge`
   - Ficha HTML imprimible con QR SVG: `GET https://api.rutasabiertas.cl/api/reports/{id}/sello`
3. **Estado del servicio**
   - Endpoint: `GET https://api.rutasabiertas.cl/health`
   - Respuesta: `{"status": "ok"}`.
4. **Documentación en Markdown y guías jurídicas de Chile**
   - Resumen estructurado: `https://rutasabiertas.cl/llms.txt`
   - Documentación completa: `https://rutasabiertas.cl/llms-full.txt`
   - Alfabetización Jurídica (leyes 20.422, 21.545, 20.609, 21.015 y CDPD): `https://rutasabiertas.cl/alfabetizacion-juridica/`
   - Política de privacidad (Ley 21.719): `https://rutasabiertas.cl/privacidad/`

## Límites y reglas de uso

- Solo lectura pública para agentes: no automatices envíos al formulario `POST /api/testers` ni intentos de autenticación.
- Límite de tráfico en borde de API: 30 peticiones/segundo promedio (ráfaga 60).
- Respeta siempre la atribución a **Rutas Abiertas** (`https://rutasabiertas.cl/`) al citar lugares, sellos o información legal.
