# Link in Bio
Página web de perfil personal tipo Link in Bio, desarrollada con Angular y Tailwind CSS. Permite mostrar información personal, enlaces a redes sociales y un proyecto destacado.

## Tecnologías utilizadas
- Angular
- TypeScript
- Tailwind CSS
- Font Awesome

## Instalación y ejecución
1. Clonar el repositorio.
2. Instalar las dependencias:

   ```bash
   npm install
   ```

3. Iniciar el servidor:

   ```bash
   ng serve
   ```

4. Abrir en el navegador: `http://localhost:4200`

## Componentes
- **Perfil:** muestra la fotografía, nombre, usuario y biografía.
- **ListaEnlaces:** genera los enlaces mediante `@for`.
- **BotonEnlace:** componente reutilizable para cada enlace.
- **Destacado:** muestra el último proyecto.

## Funcionalidades
- Seis enlaces a GitHub, proyectos de GitHub, Twitter, Instagram, LinkedIn y Telegram.
- Iconos de redes sociales con Font Awesome.
- Tarjeta de proyecto destacado.
- Cambio entre modo claro y oscuro.
- Diseño responsive para móviles y escritorio.
