# RabbitMQ: Work Queues (Tutorial 2) 🚀

Este proyecto implementa una **Cola de Trabajo (Work Queue)** utilizando Node.js y RabbitMQ. El objetivo es distribuir tareas pesadas entre múltiples trabajadores (workers), garantizando que ningún mensaje se pierda si un componente falla.

## Tecnologías utilizadas
* **Node.js**: Entorno de ejecución.
* **amqplib**: Cliente de RabbitMQ para JavaScript.
* **Docker**: Para correr el servidor de RabbitMQ de forma aislada.

## Conceptos Clave Implementados

### 1. Mensajes Duraderos (Persistence)
Se ha configurado la cola como `durable: true` y los mensajes como `persistent: true`. Esto asegura que si el servidor de RabbitMQ se reinicia, las tareas pendientes no se borren de la memoria.

### 2. Acuse de Recibo (Acknowledgments)
Para evitar la pérdida de datos, se desactivó `noAck: true`. El trabajador ahora envía un **ack** manual (`channel.ack(msg)`) solo después de haber procesado la tarea con éxito. Si el trabajador "muere" a mitad del proceso, RabbitMQ reintenta enviar el mensaje automáticamente.

### 3. Distribución Equitativa (Fair Dispatch)
Usando `channel.prefetch(1)`, evitamos el reparto por turnos (Round-robin) ciego. RabbitMQ solo entrega un mensaje nuevo a un trabajador cuando este ha terminado y confirmado el anterior.

---

## Cómo ejecutar el proyecto

### 1. Levantar RabbitMQ
Asegúrate de tener Docker corriendo y ejecuta:
```bash
docker run -it --rm --name rabbitmq -p 5672:5672 -p 15672:15672 rabbitmq:4.0-management