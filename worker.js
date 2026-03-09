const amqp = require('amqplib/callback_api');

amqp.connect('amqp://127.0.0.1', function(error0, connection) {
    if (error0) throw error0;
    connection.createChannel(function(error1, channel) {
        if (error1) throw error1;

        var queue = 'queuev2';

        // 'durable: true' para que la cola no se borre si el server cae
        channel.assertQueue(queue, { durable: true });

        console.log(" [*] Esperando mensajes en %s. CTRL+C para salir", queue);

            channel.prefetch(1);
            channel.consume(queue, function(msg) {
            var secs = msg.content.toString().split('.').length - 1;

            console.log(" [x] Received %s", msg.content.toString());
            setTimeout(function() {
                console.log(" [x] Done");
                // ESTA ES LA CLAVE: Confirmamos manualmente
                channel.ack(msg);
            }, secs * 1000);
            }, {
            // IMPORTANTE: Cambiamos a false para que RabbitMQ espere el ack
            noAck: false
            });
    });
});