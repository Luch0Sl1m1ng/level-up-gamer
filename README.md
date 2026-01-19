# Evaluación 2 - Migración Tienda a React (DSY1104)

## Descripción del Proyecto
Este proyecto consiste en la migración de la tienda de videojuegos "Level-Up Gamer" (originalmente en HTML/Bootstrap) a una aplicación **React**, implementando la metodología **Atomic Design**, persistencia de datos en Carrito y desplegando la solución en **Amazon Web Services (AWS)**.

## Tecnologías Utilizadas
* React JS (Vite)
* Bootstrap 5 (Estilos y Grid)
* AWS EC2 (Ubuntu Linux)
* Git / GitHub

## Video Explicativo
Link al video de presentación (Máx 10 min):
>"https://drive.google.com/file/d/1p44kS-hhrzVvj_FhatML7QMRWBrqr_BE/view?usp=sharing"

*En este video se explica la migración, la estructura atómica, la demostración de validaciones y la configuración de la instancia AWS (SSH).*

## Estructura de Componentes (Atomic Design)
La aplicación se organizó siguiendo la jerarquía de componentes:

* **Átomos:** Elementos base indivisibles utilizando clases de Bootstrap (Botones `btn`, Inputs `form-control`, Etiquetas, Iconos).
* **Moléculas:** Agrupación de átomos con lógica simple.
    * `CardProducto.jsx`: Combina imagen, título, precio y botón de acción.
    * `ItemCarrito`: Fila de la tabla con imagen, contador y botón eliminar.
* **Organismos:** Secciones complejas de la interfaz.
    * `Navbar.jsx`: Barra de navegación responsive con enlaces y contador.
    * `Footer.jsx`: Pie de página con información legal.
    * `TablaCarrito`: Lógica completa de visualización del carro.
* **Templates/Pages:** Vistas conectadas por React Router.
    * `Home.jsx`: Portada.
    * `Categorias.jsx`: Catálogo de productos.
    * `Registro.jsx`: Formulario de usuario.
    * `Carrito.jsx`: Gestión de compras.

## Instalación y Ejecución Local

1. Clonar el repositorio:
   ```bash
   git clone (https://github.com/Luch0Sl1m1ng/level-up-gamer.git).