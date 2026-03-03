import { Elysia } from "elysia";
import ampq from 'amqplib'


const app = new Elysia()
const wee = await ampq.connect("amqp://admin:admin@localhost", () => {})
const channel = await wee.createChannel()

const exchange = "requestWasReceived"
await channel.assertExchange(exchange, 'fanout', {durable: true})

const q = await channel.assertQueue("", {exclusive: true})
await channel.bindQueue(q.queue, exchange, "")

channel.consume(q.queue, (msg) => {
  if (msg?.content)
  console.log(JSON.parse(msg.content.toString()))
})

app.listen(3001);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
