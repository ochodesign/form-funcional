
<?php
// Archivo: backend/dbConfig.php
// Configuración centralizada de la base de datos

$DB_HOST = 'localhost';
$DB_USER = 'u506439444_formfun1';
$DB_PASS = 'Formulario11!';
$DB_NAME = 'u506439444_bd_formfun1';

$conn = new mysqli($DB_HOST, $DB_USER, $DB_PASS, $DB_NAME);
if ($conn->connect_error) {
	die('Error de conexión a la base de datos: ' . $conn->connect_error);
}
?>
