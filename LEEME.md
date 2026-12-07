# Navidad interactiva — prototipo funcional

## Requisitos
PHP 8.1 o superior, HTTPS para publicación real, carpeta de datos con permisos de escritura para PHP. No requiere base de datos, Node ni bibliotecas externas. El directorio web público debe ser **public/**; config.php y data/ deben permanecer fuera del alcance HTTP. No subir toda la carpeta a un directorio público de WordPress.

## Prueba local
1. Copiar config.example.php a config.php y reemplazar la contraseña de ejemplo por una contraseña larga y única (o definir NAVIDAD_ADMIN_PASSWORD en el entorno).
2. Desde la carpeta raíz ejecutar `php -S localhost:8000 -t public`.
3. Abrir http://localhost:8000/ para decorar, http://localhost:8000/admin.html para moderar y http://localhost:8000/arbol.html para proyectar. El servidor incorporado de PHP es solo para pruebas locales.
4. Decorar, enviar, aprobar y verificar que aparezca en el árbol. Rechazar o retirar un diseño para comprobar que desaparece.

## Publicación
- Configurar un subdominio HTTPS, apuntar su raíz web a public/, configurar la contraseña y permisos de data/ (no exponer los PNG ni index.json directamente). PHP debe poder escribir en data/; el servidor solo debe servir public/.
- Generar un QR de la URL pública de index.html y guardarlo como public/qr.png. El QR real no se incluye, ya que no se conoce la URL definitiva. Sin ese archivo aparece un marcador de posición. Probar el escaneo desde la distancia real de la pantalla.
- Programar arbol.html en el reproductor DOOH, con navegador compatible con HTML5, JavaScript, internet y acceso al subdominio. Mantener la página activa, sin recarga del reproductor cada pocos segundos. La escena base es 3840 x 2160, escala proporcionalmente en otras resoluciones.
- El árbol consulta las aprobaciones cada 5 segundos. Muestra hasta 37 diseños por vista y, si hay más, alterna vistas cada 25 segundos. Las nuevas aprobaciones muestran la última vista. Si falla la consulta conserva lo último visible en memoria hasta que se restablezca la conexión; no persiste tras reiniciar el reproductor.
- El panel consulta cada 5 segundos. Se puede aprobar, rechazar, retirar y regresar a pendiente. No se recogen nombres ni fotos externas; los diseños se guardan como PNG de 512 x 512. La paleta y el estilo son provisionales y editables.

## Antes de una campaña pública
Este es un MVP, no una infraestructura de producción validada. Configurar limitación de solicitudes por IP y protección de login a nivel de proxy/WAF, límites de tamaño de peticiones, copias de seguridad, registro de moderación, política de participación y retención, y eliminación de diseños antiguos. Los límites del prototipo son por sesión (8 segundos entre envíos) y 1000 diseños totales por defecto; no sustituyen controles antispam de servidor. Para tráfico alto o múltiples servidores migrar a base de datos/almacenamiento compartido y probar concurrencia. No se ha probado el reproductor DOOH real ni el hosting de destino.
