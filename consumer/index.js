require("dotenv").config();
const amqp = require("amqplib");

const RABBITMQ_URL = process.env.RABBITMQ_URL || "amqp://localhost";
const QUEUE = process.env.QUEUE_NAME || "email_queue";

async function simularCorreoBienvenida(user) {
  console.log(
    `[Consumer] Enviando correo de bienvenida a: ${user.email} (${user.name}) — Curso: ${user.course}...`,
  );
  await new Promise((r) => setTimeout(r, 1500));
  console.log(`[Consumer] Correo de bienvenida enviado a ${user.email}`);
}

async function simularNotificacionListaEspera(user) {
  console.log(
    `[Consumer] Enviando notificación de lista de espera a: ${user.email} (${user.name}) — Curso: ${user.course}...`,
  );
  await new Promise((r) => setTimeout(r, 1500));
  console.log(
    `[Consumer] Notificación de lista de espera enviada a ${user.email}`,
  );
}

async function startConsumer() {
  const conn = await amqp.connect(RABBITMQ_URL);
  const channel = await conn.createChannel();
  await channel.assertQueue(QUEUE, { durable: true });
  channel.prefetch(1);
  console.log(`[Consumer] Esperando mensajes en la cola "${QUEUE}"...`);

  channel.consume(
    QUEUE,
    async (msg) => {
      if (msg === null) return;
      try {
        const content = JSON.parse(msg.content.toString());

        console.log("[Consumer] Mensaje recibido:", content);

        switch (content.type) {
          case "NEW_STUDENT":
            await simularCorreoBienvenida(content.user);
            channel.ack(msg);
            break;
          case "WAITLIST":
            await simularNotificacionListaEspera(content.user);
            channel.ack(msg);
            break;
          default:
            console.warn("[Consumer] Tipo desconocido. Descartando.");

            channel.ack(msg);
        }
      } catch (err) {
        console.error("[Consumer] Error:", err.message);
        channel.nack(msg, false, false);
      }
    },
    { noAck: false },
  );
}

startConsumer().catch((err) => {
  console.error("[Consumer] Error al iniciar:", err.message);
  process.exit(1);
});
