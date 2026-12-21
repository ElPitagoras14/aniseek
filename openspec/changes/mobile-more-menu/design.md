# Design

## Context

Ver proposal.md. `sidebar-data.ts` marca con `mobile?: "bottom" | "account"` dónde vive cada sección; `BottomNav` pinta 5 enlaces en `grid-cols-5`; `AccountMenu` (un `DropdownMenu` en `MobileHeader`) pinta el resto y usa `LogoutDialog`. Ya existe `components/ui/sheet.tsx`.

## Goals / Non-Goals

**Goals:** una sola fuente de datos de navegación; reutilizar `Sheet` y `LogoutDialog`.

**Non-Goals:** cambiar el breakpoint, el sidebar o `components/ui/`; gestos de arrastre para cerrar; rediseñar Home más allá del enlace.

## Decisions

### D1 - Ubicación móvil en los datos de navegación

`mobile` pasa a `"bottom" | "more"` y Calendar usa `"more"`. El sidebar no lee ese campo, así que no cambia. Se descarta una lista aparte para More porque se desincroniza. Orden del panel: Calendar, Storage, User Management, Instance Settings, Profile (lista explícita de prioridad al derivar los datos, no el orden actual, que antepone las secundarias).

### D2 - Panel inferior con `Sheet`

`Sheet side="bottom"` con `max-h` en `svh`, `overflow-y-auto` y padding de safe area. Se descarta `DropdownMenu`: filas pequeñas y anclado al botón de la esquina. Sin dependencia de drawer.

### D3 - More es un botón, no un enlace

Su estado activo sale de comparar la ruta actual con las secciones `more` visibles; se expone con `aria-current="true"`. `aria-expanded` lo aporta el trigger.

### D4 - Cierre del panel

El panel es controlado; se cierra al elegir un enlace, al elegir Sign out (antes de abrir `LogoutDialog`, para no apilar dos capas modales) y cuando `useIsMobile` pasa a `false`, porque el portal no obedece `md:hidden`.

### D5 - Enlace a Calendar en Home

El enlace va en la fila del título de "Today", fuera de los estados de contenido; se quita el botón "Browse calendar" del estado vacío para no duplicarlo.

## Risks / Trade-offs

- [Calendar queda a dos taps] → Enlace permanente en Home y More resaltado al estar en Calendar.
- [Sign out y Profile dejan de estar arriba] → Cambio visible; se anota en `CHANGELOG.md`.

## Migration Plan

Solo frontend, sin datos. Release normal; rollback revirtiendo el PR.
