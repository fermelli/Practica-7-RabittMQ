# Práctica 6 — Comunicación Asíncrona con RabbitMQ

Dos microservicios que se comunican mediante una cola RabbitMQ:

- **Producer**: API REST que registra usuarios y publica eventos en la cola.
- **Consumer**: Worker que lee la cola y simula el envío de correos de bienvenida.

## Requisitos

- Node.js >= 18
- Docker Desktop

## Ejecución

### 1. Configurar variables de entorno

Copia los archivos de ejemplo y ajusta los valores si es necesario:

```bash
cp producer/.env.example producer/.env
cp consumer/.env.example consumer/.env
```

### 2. Levantar RabbitMQ

```bash
docker-compose up -d
```

### 3. Iniciar el Producer (Terminal 2)

```bash
cd producer
node index.js
```

### 4. Iniciar el Consumer (Terminal 3)

```bash
cd consumer
node index.js
```

### 5. Registrar un usuario (Terminal 4)

```bash
curl -X POST http://localhost:3000/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Ana Gutierrez","email":"ana@ejemplo.com","cell":"71234567"}'
```

### 6. Ver usuarios registrados

```bash
curl http://localhost:3000/users
```

## Consola de administración RabbitMQ

`http://localhost:15672` — usuario: `guest` / contraseña: `guest`
