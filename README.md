# Patitas Spa — Registro y agenda

Sitio web estático para registrar mascotas y agendar servicios de un spa canino.

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub.
2. Sube **todos los archivos** de esta carpeta (incluido `index.html`) a la raíz del repositorio.
3. En GitHub, abre **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. Selecciona la rama `main` y la carpeta `/ (root)`, y guarda.
6. Espera a que GitHub Pages publique el sitio y abre la URL que te muestra.

No requiere instalación, dependencias, compilación ni configuración de frameworks.

## Funcionalidades

- Registro de mascotas y datos de contacto del dueño.
- Agenda de citas con servicio, fecha, hora y notas.
- Validación para evitar fechas pasadas y horarios ya reservados.
- Listado de mascotas y citas, con opción de eliminar/cancelar.
- Diseño adaptable a celulares y computadoras.

## Importante sobre los datos

Los datos se guardan en `localStorage` del navegador donde se usa la página. Esta versión es una demostración funcional del lado del cliente: no comparte registros entre dispositivos ni usuarios y no envía notificaciones. Para un negocio real con varios usuarios, se necesita conectar una base de datos y un backend o servicio externo.
