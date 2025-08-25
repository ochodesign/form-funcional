
# Formulario funcional + Dashboard admin

## Guía rápida para reutilizar este proyecto en nuevos desarrollos

### 1. ¿Qué incluye?
- Frontend en React con Material UI, Formik, Yup y Axios.
- Formulario validado, protección antispam y diseño moderno.
- Backend PHP conectado a MySQL (Hostinger, CPanel, etc).
- Dashboard admin con filtros, edición, eliminación, exportación a Excel y gestión de mensajes.
- UI/UX responsiva y adaptable a mobile.

### 2. ¿Cómo reutilizar?
1. **Clona o copia la carpeta del proyecto.**
2. **Adapta los campos del formulario en `src/components/Contacto.jsx` según tu necesidad.**
3. **Modifica la estructura de la base de datos en Hostinger/phpMyAdmin:**
	- Cambia los campos de la tabla `contacto` según tu proyecto.
	- Mantén el campo `leido` si quieres gestión de mensajes leídos/no leídos.
4. **Actualiza los endpoints PHP en la carpeta `backend`:**
	- `contacto.php` para guardar mensajes.
	- `getMensajes.php` para listar mensajes.
	- `deleteMensaje.php`, `updateMensaje.php`, `marcarLeido.php` para gestión admin.
5. **Configura las variables de conexión en `dbConfig.php` con tus datos de MySQL.**
6. **Adapta el dashboard en `src/pages/AdminDashboard.jsx` para mostrar los campos que necesites.**
7. **Personaliza estilos, textos y rutas según tu marca o cliente.**
8. **Despliega el frontend en tu hosting y sube los archivos PHP a la carpeta pública.**

10. **Agrega el registro de visitas:**
  - Ejecuta el SQL de `backend/crearTablaVisitas.sql` en tu base de datos.
  - Llama al endpoint `registrarVisita.php` desde tu frontend (por ejemplo, en `App.js` o `index.js`) para registrar cada visita.
  - El dashboard admin mostrará las estadísticas de visitas (hoy, semana, mes) automáticamente.

### 3. Recomendaciones
- Usa validaciones y protección antispam en todos los formularios.
- Mantén la estructura de carpetas para facilitar mantenimiento.
- Personaliza el dashboard para cada cliente (nombre, logo, colores).
- Haz pruebas en mobile y desktop antes de publicar.

### 4. Ejemplo de estructura de base de datos
```sql
CREATE TABLE contacto (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100),
  email VARCHAR(100),
  wsp VARCHAR(20),
  motivo VARCHAR(50),
  mensaje TEXT,
  fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
  leido TINYINT(1) DEFAULT 0
);
```

---

**¿Dudas o necesitas adaptar algo? Solo cambia los campos y endpoints, y tendrás un sistema funcional para cualquier proyecto!**
