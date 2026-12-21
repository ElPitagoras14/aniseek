# Tasks

## 1. Barra inferior y panel More

- [x] 1.1 En `sidebar-data.ts`, cambiar `mobile` a `"bottom" | "more"`, mover Calendar a `"more"` y ordenar las secciones del panel como en design D1; verificar con el typecheck
- [x] 1.2 Crear el menú More (Sheet inferior con usuario y rol, secciones filtradas por rol, Sign out con `LogoutDialog`, cierre según D4); verificar en 390px navegación, cancelación del logout, Escape, toque fuera y cruce de 768px con el panel abierto
- [x] 1.3 Añadir More como quinto elemento de `BottomNav` con su estado activo (D3); verificar en `/calendar` y `/profile` que solo More se resalta, y en 320px que no hay solapes
- [x] 1.4 Quitar el avatar de `MobileHeader` y borrar `account-menu.tsx`; verificar que no quedan referencias

## 2. Home

- [x] 2.1 Mostrar el enlace a Calendar en el título de "Today" y quitar el botón del estado vacío; verificar con y sin emisiones hoy

## 3. Release e integración

- [x] 3.1 Subir `VERSION` a 3.5.0 y añadir `## 3.5.0` a `CHANGELOG.md`; verificar que la sección no está vacía
- [x] 3.2 Actualizar el Purpose de `openspec/specs/app-navigation/spec.md` para que nombre el panel More en lugar del menú de cuenta; verificar con `openspec validate --specs`
- [x] 3.3 Ejecutar lint, typecheck y build del frontend y recorrer la app en 320px, 390px, 820px y 1280px como `owner` y como `member`
