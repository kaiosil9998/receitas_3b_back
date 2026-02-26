import Fastify from 'fastify' 

const servidor = Fastify();

servidor.get('/usuarios', () => {
    return 'Funcionado!'
})

servidor.linsten ({
    port: 3000
})