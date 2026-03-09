const amqp = require('amqplib/callback_api');

amqp.connect('amqp://127.0.0.1', function(error0, connection) {
    if (error0) throw error0;
    connection.createChannel(function(error1, channel) {
        if (error1) throw error1;

        var queue = 'queuev2';
        // Capturamos lo que escribas en la terminal o usamos "Hello World"
        var msg = process.argv.slice(2).join(' ') || "Hello World...";

        channel.assertQueue(queue, { durable: true });

        channel.sendToQueue(queue, Buffer.from(msg), { persistent: true });
        console.log(" [x] Enviado: '%s'", msg);
    });
    setTimeout(function() { connection.close(); process.exit(0); }, 500);
});