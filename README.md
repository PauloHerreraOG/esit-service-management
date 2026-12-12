# ESIT · Gestión de servicios e inventario para eventos

**Prototipo web interactivo** · Paulo Herrera · Ingeniería de Sistemas

¿Qué ocurre si el cliente adelanta el montaje por teléfono y el técnico sigue trabajando con el horario del primer correo? Este proyecto explora cómo reunir los acuerdos de ventas, la preparación de equipos y el seguimiento en campo en una misma **orden de servicio**.

![Sala de conferencias con cámara de streaming y cabina de interpretación](sala.webp)

*Foro híbrido en Lima. Ilustración del caso de estudio.*

## Cómo explorar el prototipo

1. Descarga el proyecto desde **Code → Download ZIP**, extrae la carpeta y abre [index.html](index.html) en tu navegador.
2. En **Explora**, elige **Confirmación** y alterna entre **Trabajador** y **Gerencia**. Verás cómo cambia la información que necesita cada persona ante un mismo pedido.
3. Avanza a **En ejecución** y abre **Ver chat interno** en la vista del trabajador. Amplía las fotos para revisar las evidencias del montaje.

El recorrido incluye **4 perfiles y 5 etapas**. Funciona localmente, sin instalar dependencias ni crear una cuenta.

## Una decisión de inventario, paso a paso

Grupo Mirador organiza un foro con interpretación español–inglés y transmisión en vivo. El cliente confirma **80 asistentes en sala**. El coordinador recomienda llevar **10 receptores de respaldo**.

| Perfil | Decisión en el ejemplo |
| --- | --- |
| Cliente | Confirma los servicios y pide adelantar el montaje de las 18:00 a las 17:00. |
| Ventas | Registra el cambio y convierte la solicitud SOL-014 en la orden OS-0241. |
| Trabajador | Revisa la lista técnica y solicita los 10 receptores adicionales. |
| Gerencia | Comprueba las reservas simultáneas y aprueba la segunda versión de la orden. |

De los 400 receptores del ejemplo, 300 ya están reservados para otros eventos. Con los 90 del foro quedan **10 disponibles**. La asistencia sigue siendo de 80 personas. Al cierre, el almacén debe recibir los 90 equipos que salieron.

| Preparación | Retiro del almacén | Carga del vehículo |
| :---: | :---: | :---: |
| ![Revisión de receptores](paso0.webp) | ![Traslado de maletas](paso1.webp) | ![Carga de equipos](paso2.webp) |

## Mi aporte

Durante mi trabajo técnico en eventos observé cómo los cambios coordinados por llamadas, correos y mensajes podían perderse entre ventas y el personal de campo. En la universidad desarrollé una aplicación de escritorio para registrar órdenes y exportarlas a PDF con **Java Swing, JDBC y MySQL** en Apache NetBeans.

Para esta propuesta web definí qué información necesita cada perfil, diseñé el recorrido desde la primera solicitud hasta la devolución y construí las vistas interactivas con datos ficticios.

## Estructura del proyecto

| Archivo | Función |
| --- | --- |
| [index.html](index.html) | Presentación del caso, etapas operativas y vistas ilustrativas. |
| [styles.css](styles.css) | Diseño adaptable a celular, tableta y escritorio. |
| [recorrido.js](recorrido.js) | Selección de etapas y perfiles, conversaciones de ejemplo y galería ampliable. |

## Alcance y próximos pasos

Este repositorio contiene la presentación web del proyecto. Las órdenes, los permisos, el chat y las reservas se muestran con ejemplos locales. La aplicación universitaria y su base de datos pertenecen a una etapa anterior.

Para validar la propuesta planteo tres pasos.

- Revisar con ventas y gerencia quién puede confirmar pedidos y hasta cuándo se permiten cambios.
- Probar el control de maletas mediante códigos QR y comparar los tiempos de despacho y las diferencias al devolver equipos.
- Evaluar en un piloto la puntualidad de los montajes y la cantidad de correcciones por orden.

---

Caso de estudio académico independiente de **Paulo Herrera**. Referencia de servicios e identidad visual de [ESIT Traducciones](https://esittraducciones.com/). Las imágenes son ilustraciones generadas con IA. Tipografía Varela Round bajo [SIL Open Font License](OFL.txt).
