

# Formulario funcional + Dashboard admin + Login seguro

## Guía rápida para reutilizar este proyecto en nuevos desarrollos

### 1. ¿Qué incluye?
- Frontend en React con Material UI, Formik, Yup y Axios.
- Formulario validado, protección antispam y diseño moderno.
- Backend PHP conectado a MySQL (Hostinger, CPanel, etc).
- Dashboard admin con filtros, edición, eliminación, estadísticas de visitas, cards responsivas y UX mobile.
- Login de administrador con contraseña y visualización segura (first mobile).
- Estadísticas de visitas (hoy, semana, mes, total histórico) y visualización moderna.

### 2. ¿Cómo reutilizar?
1. **Clona o copia la carpeta del proyecto.**
2. **Adapta los campos del formulario en `src/components/Contacto.jsx` según tu necesidad.**
3. **Modifica la estructura de la base de datos en Hostinger/phpMyAdmin:**
   - Cambia los campos de la tabla `contacto` según tu proyecto.
   - Mantén el campo `leido` si quieres gestión de mensajes leídos/no leídos.
   - Ejecuta el SQL de `backend/crearTablaVisitas.sql` para registrar visitas.
4. **Actualiza los endpoints PHP en la carpeta `backend`:**
   - `contacto.php` para guardar mensajes.
   - `getMensajes.php` para listar mensajes.
   - `deleteMensaje.php`, `updateMensaje.php`, `marcarLeido.php` para gestión admin.
   - `registrarVisita.php` y `getVisitas.php` para estadísticas.
5. **Configura las variables de conexión en `dbConfig.php` con tus datos de MySQL.**
6. **Adapta el dashboard en `src/pages/AdminDashboard.jsx` para mostrar los campos y estadísticas que necesites.**
7. **Personaliza estilos, textos y rutas según tu marca o cliente.**
8. **Despliega el frontend en tu hosting y sube los archivos PHP a la carpeta pública.**
9. **Configura el `.htaccess` para rutas SPA y acceso a endpoints PHP.**

### 3. Recomendaciones
- Usa validaciones y protección antispam en todos los formularios.
- Mantén la estructura de carpetas para facilitar mantenimiento.
- Personaliza el dashboard para cada cliente (nombre, logo, colores).
- Haz pruebas en mobile y desktop antes de publicar.
- Cambia la contraseña del admin en `LoginAdmin.jsx` por seguridad.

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

CREATE TABLE visitas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  fecha DATETIME NOT NULL,
  ip VARCHAR(45)
);
```

---

**¿Dudas o necesitas adaptar algo? Solo cambia los campos y endpoints, y tendrás un sistema funcional para cualquier proyecto!**
