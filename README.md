# Práctica 6 — Comunicación Asíncrona con RabbitMQ

Dos microservicios que se comunican mediante una cola RabbitMQ:

- **Producer**: API REST que registra estudiantes y publica eventos en la cola según el curso.
- **Consumer**: Worker que lee la cola y procesa cada tipo de evento con una notificación diferente.

## Tipos de eventos

| Tipo          | Condición                      | Acción en el Consumer                  |
| ------------- | ------------------------------ | -------------------------------------- |
| `NEW_STUDENT` | `course` no contiene `"lleno"` | Simula correo de bienvenida            |
| `WAITLIST`    | `course` contiene `"lleno"`    | Simula notificación de lista de espera |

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

### 2. Instalar dependencias

```bash
cd producer && npm install
cd ../consumer && npm install
```

### 3. Levantar RabbitMQ

```bash
docker-compose up -d
```

### 4. Iniciar el Producer (Terminal 2)

```bash
cd producer
node index.js
```

### 5. Iniciar el Consumer (Terminal 3)

```bash
cd consumer
node index.js
```

### 6. Registrar estudiantes (Terminal 4)

```bash
# Estudiante normal → NEW_STUDENT
curl -X POST http://localhost:3000/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Ana Gutierrez","email":"ana@ejemplo.com","cell":"71234567","course":"Programacion Web"}'

# Estudiante normal → NEW_STUDENT
curl -X POST http://localhost:3000/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Carlos Rios","email":"carlos@ejemplo.com","cell":"72345678","course":"Base de Datos"}'

# Curso lleno → WAITLIST
curl -X POST http://localhost:3000/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Maria Lopez","email":"maria@ejemplo.com","cell":"73456789","course":"Redes lleno"}'
```

### 7. Ver estudiantes registrados

```bash
curl http://localhost:3000/students
```

## Consola de administración RabbitMQ

`http://localhost:15672` — usuario: `guest` / contraseña: `guest`
