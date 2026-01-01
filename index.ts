const server = Bun.serve({
    port: process.env.PORT ?? 3000,
    async fetch(req) {
        return new Response("API de Bun funcionando correctamente")
    }
})

console.log(`Servidor ejecutándose en ${server.url} el puerto es ${server.port}`)