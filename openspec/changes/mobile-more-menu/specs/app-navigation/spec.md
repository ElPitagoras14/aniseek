# Spec Delta

## MODIFIED Requirements

### Requirement: Barra de navegación inferior

En el layout móvil, la aplicación SHALL mostrar una barra fija en el borde inferior con exactamente cinco elementos, en este orden, cada uno con ícono y etiqueta: Home, Search, Saved, Downloads y More. Tocar una sección SHALL navegar a ella con un solo tap. Tocar More SHALL abrir el panel More sin navegar.

#### Scenario: Navegación con un tap

- **WHEN** el usuario toca "Saved" en la barra inferior
- **THEN** la app navega a la sección Saved sin abrir ningún menú intermedio

#### Scenario: La barra permanece visible

- **WHEN** el usuario hace scroll en cualquier página de la app autenticada, incluido el detalle de un anime
- **THEN** la barra inferior sigue visible en el borde inferior

#### Scenario: El contenido no queda tapado

- **WHEN** el usuario hace scroll hasta el final de una página
- **THEN** el último elemento del contenido queda visible por encima de la barra inferior

#### Scenario: Teléfono angosto

- **WHEN** la app se abre en un viewport de 320px de ancho
- **THEN** los cinco elementos se ven con su etiqueta completa, sin solaparse ni causar scroll horizontal

### Requirement: Indicación de sección activa

La navegación SHALL indicar visualmente la sección en la que se encuentra el usuario, tanto en la barra inferior y el panel More como en el sidebar de escritorio. La indicación SHALL también exponerse a tecnologías de asistencia.

#### Scenario: Sección activa en la barra inferior

- **WHEN** el usuario está en Downloads en el layout móvil
- **THEN** el ítem Downloads de la barra inferior se ve resaltado y está marcado como página actual
- **AND** ningún otro ítem aparece resaltado

#### Scenario: Sección activa dentro de More

- **WHEN** el usuario está en Calendar en el layout móvil
- **THEN** More se ve resaltado en la barra inferior y ningún otro ítem de la barra lo está
- **AND** al abrir el panel, Calendar está resaltado y marcado como página actual

#### Scenario: Sección activa en el sidebar

- **WHEN** el usuario está en Downloads con el sidebar visible
- **THEN** el ítem Downloads del sidebar se ve resaltado

## REMOVED Requirements

### Requirement: Menú de cuenta en el header móvil

**Reason**: El menú secundario pasa a la barra inferior (panel More); mantener ambos duplicaría las opciones.
**Migration**: Las mismas opciones, más Calendar, se abren desde "More" en la barra inferior.

## ADDED Requirements

### Requirement: Panel More

En el layout móvil, More SHALL abrir un panel desde el borde inferior con el nombre de usuario y su rol, y las opciones Calendar, Storage, User Management, Instance Settings, Profile y Sign out, esta última separada al final. Instance Settings y User Management SHALL aparecer solo para `admin` u `owner`. Las secciones deshabilitadas SHALL NOT aparecer.

#### Scenario: Acceso a una sección secundaria

- **WHEN** el usuario toca More y elige "Calendar"
- **THEN** la app navega a Calendar y el panel se cierra

#### Scenario: Member no ve las opciones de administración

- **WHEN** un `member` abre el panel
- **THEN** el panel no incluye Instance Settings ni User Management

#### Scenario: Cierre de sesión con confirmación

- **WHEN** el usuario elige "Sign out" con la autenticación activada
- **THEN** el panel se cierra y se pide confirmación antes de cerrar la sesión
- **AND** cancelar mantiene la sesión abierta

#### Scenario: Cerrar sin elegir

- **WHEN** el usuario toca fuera del panel o usa la tecla Escape
- **THEN** el panel se cierra y la app permanece en la página actual

#### Scenario: El ancho pasa a escritorio con el panel abierto

- **WHEN** el viewport pasa a 768px o más con el panel abierto
- **THEN** el panel se cierra y se muestra el sidebar

#### Scenario: Pantalla baja

- **WHEN** las opciones no caben en el alto disponible, como en un teléfono en horizontal
- **THEN** el panel permite desplazarse hasta todas, por encima del área segura inferior

### Requirement: Header móvil

En el layout móvil, el header superior SHALL mostrar la marca de la app y SHALL NOT mostrar un botón de cuenta ni un control para abrir el sidebar.

#### Scenario: Header sin controles de navegación

- **WHEN** un usuario autenticado abre la app en un viewport de 390px
- **THEN** el header muestra la marca y ningún botón de cuenta o de sidebar

### Requirement: Acceso al calendario desde Home

La sección "Today" de Home SHALL ofrecer un enlace a Calendar en todos sus estados: cargando, con error, sin emisiones y con emisiones.

#### Scenario: Hay emisiones hoy

- **WHEN** el usuario abre Home un día con animes guardados en emisión
- **THEN** la sección "Today" muestra un enlace que lleva a Calendar
