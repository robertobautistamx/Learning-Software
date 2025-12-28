# Login Page 01

Interfaz moderna de inicio de sesión y registro con paneles animados y soporte para íconos sociales. Este proyecto es puramente frontend (HTML/CSS/JS) y no incluye backend.

## Contexto
- Este repositorio contiene **prácticas de cursos** y ejercicios para mi **desarrollo profesional**.
- No es un producto final; sirve para **aprender y experimentar** con HTML, CSS y JavaScript.
- El código puede cambiar con frecuencia mientras exploro nuevas técnicas y patrones.

## Descripción
- Pantallas de **Sign In** y **Sign Up** en un mismo contenedor.
- Transición animada controlada por la clase `active` en el contenedor.
- Íconos sociales (Google, Facebook, LinkedIn, GitHub) vía CDN de Font Awesome.
- Tipografía **Montserrat** desde Google Fonts.

## Estructura
- [Login_Page-01/index.html](Login_Page-01/index.html): marcado principal y enlaces a estilos y scripts.
- [Login_Page-01/styles.css](Login_Page-01/styles.css): estilos, layout, animaciones y colores.
- [Login_Page-01/script.js](Login_Page-01/script.js): lógica para alternar entre Sign In y Sign Up.

## Requisitos
- Navegador moderno.
- Conexión a Internet para cargar CDNs:
  - Font Awesome 7.x (íconos).
  - Google Fonts (Montserrat).

## Cómo ejecutar
- Opción 1: haz doble clic en [Login_Page-01/index.html](Login_Page-01/index.html) para abrirlo en tu navegador.
- Opción 2 (recomendada): usa la extensión "Live Server" en VS Code para recarga rápida.

## Funcionamiento
- Los botones "Sign In" y "Sign Up" alternan la clase `active` en el contenedor principal:
  - Al presionar **Sign Up**, se añade `active` y se muestra el formulario de registro.
  - Al presionar **Sign In**, se quita `active` y vuelve el formulario de inicio de sesión.
- La animación y disposición de paneles está definida en [Login_Page-01/styles.css](Login_Page-01/styles.css).
- No hay validación ni envío real de formularios; esto es una maqueta UI.

## Personalización
- **Colores y degradados**: ajusta los valores (por ejemplo `#512daB`) en [Login_Page-01/styles.css](Login_Page-01/styles.css).
- **Tipografía**: cambia la familia de fuente en el `@import` o en las reglas globales.
- **Botones y inputs**: modifica padding, bordes y radios en las reglas `.container button` y `.container input`.
- **Íconos sociales**: reemplaza o añade íconos en la sección correspondiente del HTML.

---
Creado el 27 de diciembre de 2025.