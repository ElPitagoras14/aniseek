# Proposal

## Why

En el teléfono la navegación secundaria vive en un botón de avatar en la esquina superior derecha: está fuera del alcance del pulgar y su aspecto de "cuenta" no sugiere que ahí estén Storage o las opciones de administración. Un menú "More" en la barra inferior las pone al alcance sin pasar de 5 huecos.

## What Changes

- La barra inferior queda como `Home · Search · Saved · Downloads · More`. Calendar sale de la barra y pasa al menú More.
- "More" abre un panel que sube desde abajo con usuario y rol, Calendar, Storage, User Management, Instance Settings, Profile y Sign out (con la confirmación existente). Las restricciones por rol no cambian.
- El header móvil pierde el botón de avatar y su menú: queda solo la marca.
- La sección "Today" de Home muestra siempre un enlace a Calendar, no solo cuando hoy no se emite nada.
- Desde 768px no cambia la navegación: el sidebar, las rutas y el footer de la landing quedan igual.

## Capabilities

### New Capabilities

<!-- Ninguna -->

### Modified Capabilities

- `app-navigation`: cambian las secciones de la barra inferior, la indicación de sección activa, el menú secundario en móvil (del header a la barra) y se exige el acceso a Calendar desde Home.

## Impact

- Solo frontend: `frontend/src/features/root/` (datos de navegación, barra inferior, header móvil, nuevo menú More en lugar de `account-menu.tsx`) y `frontend/src/features/home/components/home-today-calendar.tsx`.
- Sin cambios de backend, worker, API ni MCP. Sin dependencias nuevas.
- Release minor: `VERSION` 3.4.0 → 3.5.0 con su sección en `CHANGELOG.md`.
