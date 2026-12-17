# Link in Bio

## Descripción
He realizado una página web personal tipo "Link in Bio" utilizando Angular y Tailwind CSS. El objetivo es crear un perfil personal donde mostrar información sobre mí, mis redes sociales, diferentes enlaces de interés y mi último proyecto destacado.

La página cuenta con un diseño sencillo, moderno y adaptable a diferentes dispositivos, permitiendo acceder fácilmente a mis perfiles y proyectos.

## Tecnologías
- Angular
- TypeScript
- HTML5
- CSS3
- Tailwind CSS 4
- Font Awesome

## Componentes
El proyecto está estructurado en varios componentes:

- Perfil
- ListaEnlaces
- BotonEnlace
- Destacado

Los enlaces se muestran dinámicamente haciendo uso de un array y la directiva `@for`. Además, se utiliza `input()` para pasar los datos de cada enlace al componente `BotonEnlace`, como el título, la URL y el icono correspondiente.

El componente `Perfil` contiene la información personal, la fotografía y el botón para cambiar entre el modo claro y oscuro. Por otro lado, `Destacado` muestra una tarjeta con información sobre el último proyecto realizado.

## Diseño responsive
La página sigue un enfoque Mobile First, adaptándose a móviles, tablets y ordenadores.

Se utiliza Tailwind CSS para gestionar la distribución de los elementos, los espacios, los tamaños y los diferentes estilos mediante clases de utilidad.

El contenido principal se encuentra centrado y utiliza un ancho máximo para mantener una presentación ordenada y cómoda de visualizar en diferentes tamaños de pantalla.

## Funcionalidades
- Perfil personal con fotografía circular, nombre, nombre de usuario y una breve biografía.
- Botón para cambiar entre modo claro y modo oscuro.
- Guardado de la preferencia del tema en `localStorage`, manteniendo la selección al volver a cargar la página.
- Seis botones de enlaces a diferentes perfiles y plataformas.
- Iconos de redes sociales mediante Font Awesome.
- Tarjeta destacada para mostrar el último proyecto realizado.
- Contador de clics en cada botón de enlace.
- Apertura de los enlaces externos en una nueva pestaña.
- Diseño responsive adaptable a móviles, tablets y ordenadores.

## Instalación
Antes de clonar y ejecutar el proyecto es necesario tener Git y Node.js instalados en el equipo.

Para ejecutar el proyecto hay que realizar estos pasos en una terminal:

```bash
git clone https://github.com/AxelTheFox/link-bio.git
cd link-bio
npm install
ng serve
```

Una vez iniciado el servidor, abrir `http://localhost:4200/` en el navegador.