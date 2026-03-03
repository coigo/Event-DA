import { Elysia } from "elysia";
import ampq from 'amqplib'


const app = new Elysia()
const wee = await ampq.connect("amqp://admin:admin@localhost", () => {})
const channel = await wee.createChannel()

channel.assertExchange('requestWasReceived', 'fanout', {durable: true})

app.get("/:arg", async ({params}) => {
  console.log(params.arg)
  await channel.publish('requestWasReceived', 
    '', 
    Buffer.from(JSON.stringify({ 
      data: params.arg
    })))
})

app.listen(3000);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);
