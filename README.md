# API REST NoSQL con Express y MongoDB

Proyecto en JavaScript con ES modules, Express, Mongoose y Swagger para demostrar un modelo NoSQL flexible. La API expone el CRUD de productos y deja preparada la colección de ventas para futuras ampliaciones.

## Arquitectura

```text
src/
  config/        Configuración de entorno, base de datos y Swagger
  controllers/   Adaptadores HTTP
  middlewares/   Gestión de errores y rutas no encontradas
  models/        Esquemas de Mongoose
  repositories/  Acceso a datos
  routes/        Endpoints REST y JSDoc de Swagger
  services/      Reglas de negocio
  utils/         Utilidades compartidas
  validators/    Validaciones de entrada
```

## Caso de uso

La colección `products` admite distintos tipos de producto con un campo `attributes` flexible. Ejemplos:

- Una casa puede guardar `bedrooms`, `bathrooms`, `lotArea`, `location`.
- Un auto puede guardar `brand`, `model`, `year`, `mileage`, `fuelType`.
- Un celular puede guardar `brand`, `storage`, `ram`, `screenSize`, `battery`.

## Como destacar NoSQL en este caso

Este proyecto demuestra un problema real de catalogo heterogeneo: todos son "productos", pero cada categoria tiene estructura distinta.

Si usaramos un modelo relacional rigido, habria que crear muchas tablas o columnas opcionales para cubrir cada tipo, lo que complica mantenimiento y evolutividad.

Con MongoDB (documentos JSON), cada producto comparte un nucleo comun y guarda diferencias en `attributes`.

### Valor directo para el negocio

- Menor tiempo de salida: agregar una nueva categoria (ej. motocicleta o laptop) no obliga a migrar toda la base.
- Evolucion continua: un tipo puede ganar o perder propiedades sin romper otros tipos.
- Menos friccion de cambios: el equipo de backend itera rapido cuando el catalogo cambia seguido.
- Escalabilidad natural para lectura de catalogo: el documento trae la informacion del producto de forma directa.

### Como contarlo en una demo

Puedes mostrar estos 3 mensajes:

1. Un solo endpoint CRUD maneja casas, autos y celulares.
2. La estructura base se mantiene estable (`name`, `sku`, `price`, `productType`) y `attributes` absorbe variaciones.
3. Se evita sobre-modelar el dominio en etapas tempranas y se prioriza velocidad de aprendizaje del negocio.

## Decision tecnica (ADR resumida)

### Contexto

El dominio maneja productos de categorias muy distintas y con cambios frecuentes de atributos.

### Decision

Se adopta MongoDB con Mongoose y un esquema mixto:

- Campos comunes fuertes en el esquema (`name`, `sku`, `productType`, `price`, `stock`, `isActive`).
- Campos variables en `attributes` con tipo flexible.
- Indices para busqueda de catalogo (`text` y `productType`).

### Alternativas consideradas

- SQL con tablas por categoria: fuerte consistencia, pero alta friccion para evolucionar rapido.
- SQL con tabla EAV (entidad-atributo-valor): flexible, pero consultas mas complejas y menor legibilidad.

### Consecuencias y trade-offs

Ventajas:

- Alta flexibilidad de modelo.
- Menos migraciones para cambios de negocio.
- Desarrollo mas rapido para catalogos dinamicos.

Riesgos:

- Menor rigidez estructural si no se valida correctamente.
- Posible dispersion de calidad de datos en `attributes`.

Mitigaciones aplicadas:

- Validaciones de entrada en la API (`express-validator`).
- Campos base obligatorios y restricciones de negocio en Mongoose.
- Convenciones por `productType` documentadas en este README y en Swagger.

## Cuando NoSQL es gran ayuda aqui

NoSQL ayuda mucho cuando se cumplen estas condiciones, que son las de este proyecto:

- El esquema cambia con frecuencia.
- Existen multiples subtipos en una misma entidad de negocio.
- Se necesita iterar rapido sin redisenar la base en cada cambio.
- La lectura por documento completo es mas comun que joins complejos.

Si el dominio fuera altamente transaccional con relaciones complejas y reglas ACID estrictas entre muchas entidades, un enfoque SQL podria ser mejor.

## Scripts

- `npm run dev`: arranca la API con `nodemon`.
- `npm start`: arranca la API en modo normal.
- `npm run check`: valida sintaxis del punto de entrada.

## Variables de entorno

Usa `.env.example` como plantilla.

## Documentación

Swagger queda disponible en `http://localhost:3000/api-docs`.

## Productos de ejemplo para MongoDB

Los siguientes documentos están listos para copiar y crear en la colección `products`.

### Opción 1: Insertar directamente con mongosh

Conéctate a la base y ejecuta:

```javascript
use nosql_catalog;

db.products.insertMany([
  {
    name: 'Casa campestre mirador',
    sku: 'HOME-001',
    description: 'Casa de dos pisos con terraza, patio y zona verde.',
    productType: 'house',
    price: 350000,
    stock: 1,
    tags: ['casa', 'inmueble', 'campestre'],
    images: [
      'https://images.example.com/products/home-001/front.jpg'
    ],
    attributes: {
      bedrooms: 4,
      bathrooms: 3,
      lotArea: 420,
      builtArea: 260,
      parkingSpaces: 2,
      location: 'NewYork',
      hasGarden: true,
      petFriendly: true
    },
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'Toyota Corolla SE 2022',
    sku: 'CAR-001',
    description: 'Sedan automatico con bajo kilometraje y sensores de parqueo.',
    productType: 'car',
    price: 89000,
    stock: 1,
    tags: ['auto', 'sedan', 'toyota'],
    images: [
      'https://images.example.com/products/car-001/front.jpg'
    ],
    attributes: {
      brand: 'Toyota',
      model: 'Corolla SE',
      year: 2022,
      mileage: 18500,
      fuelType: 'gasoline',
      transmission: 'automatic',
      color: 'white',
      doors: 4
    },
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    name: 'iPhone 15 Pro 256GB',
    sku: 'PHONE-001',
    description: 'Celular de alta gama con excelente camara y bateria.',
    productType: 'cellphone',
    price: 1450,
    stock: 8,
    tags: ['celular', 'apple', 'smartphone'],
    images: [
      'https://images.example.com/products/phone-001/front.jpg'
    ],
    attributes: {
      brand: 'Apple',
      model: 'iPhone 15 Pro',
      storage: '256GB',
      ram: '8GB',
      screenSize: '6.1',
      battery: '3274mAh',
      camera: '48MP',
      os: 'iOS'
    },
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date()
  }
]);
```

### Opción 2: Crear desde la API

Ejemplo para `POST /api/v1/products`:

```json
{
  "name": "Casa campestre mirador",
  "sku": "HOME-001",
  "description": "Casa de dos pisos con terraza, patio y zona verde.",
  "productType": "house",
  "price": 350000,
  "stock": 1,
  "tags": ["casa", "inmueble", "campestre"],
  "images": [
    "https://images.example.com/products/home-001/front.jpg"
  ],
  "attributes": {
    "bedrooms": 4,
    "bathrooms": 3,
    "lotArea": 420,
    "builtArea": 260,
    "parkingSpaces": 2,
    "location": "Chia, Cundinamarca",
    "hasGarden": true,
    "petFriendly": true
  },
  "isActive": true
}
```

Puedes repetir el mismo formato para autos y celulares cambiando `productType` y el contenido de `attributes`.

## Ejemplos por tipo

### Casa

```json
{
  "name": "Casa campestre mirador",
  "sku": "HOME-001",
  "productType": "house",
  "price": 350000,
  "stock": 1,
  "attributes": {
    "bedrooms": 4,
    "bathrooms": 3,
    "lotArea": 420,
    "builtArea": 260,
    "parkingSpaces": 2,
    "location": "Chia, Cundinamarca"
  }
}
```

### Auto

```json
{
  "name": "Toyota Corolla SE 2022",
  "sku": "CAR-001",
  "productType": "car",
  "price": 89000,
  "stock": 1,
  "attributes": {
    "brand": "Toyota",
    "model": "Corolla SE",
    "year": 2022,
    "mileage": 18500,
    "fuelType": "gasoline",
    "transmission": "automatic",
    "color": "white"
  }
}
```

### Celular

```json
{
  "name": "iPhone 15 Pro 256GB",
  "sku": "PHONE-001",
  "productType": "cellphone",
  "price": 1450,
  "stock": 8,
  "attributes": {
    "brand": "Apple",
    "model": "iPhone 15 Pro",
    "storage": "256GB",
    "ram": "8GB",
    "screenSize": "6.1",
    "battery": "3274mAh",
    "camera": "48MP"
  }
}
```

## Endpoints principales

- `GET /api/v1/health`
- `POST /api/v1/products`
- `GET /api/v1/products`
- `GET /api/v1/products/:id`
- `PUT /api/v1/products/:id`
- `PATCH /api/v1/products/:id`
- `DELETE /api/v1/products/:id`
