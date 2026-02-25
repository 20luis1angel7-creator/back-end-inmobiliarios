🏠 NovaHabitat Lite API
Backend MVP para gestión de propiedades y leads inmobiliarios.
Construido con Node.js + Express + TypeScript. Persistencia en memoria, listo para deploy en Render o Railway.

# link del back
https://back-end-inmobiliarios.onrender.com/health

# link del front
https://front-end-inmobiliario.netlify.app/

# link de SWAGGER
https://app.swaggerhub.com/apis/notengo-bce/tarea/1.0.0

📁 Estructura del proyecto
novahabitat-lite/
├── src/
│   ├── app.ts                        # Configuración de Express
│   ├── server.ts                     # Entry point
│   ├── models/
│   │   └── index.ts                  # Tipos e interfaces
│   ├── services/
│   │   ├── property.service.ts       # Lógica de negocio - 
│   │   └── lead.service.ts           # Lógica de negocio - 
│   ├── controllers/
│   │   ├── property.controller.ts    # Handlers HTTP - 
│   │   └── lead.controller.ts        # Handlers HTTP - leads
│   ├── routes/
│   │   ├── property.routes.ts        # Rutas /properties
│   │   └── lead.routes.ts            # Rutas /leads
|   ├── test/
|   |    ├── health.test.ts
|   |    ├── leads.test.ts
|   |    └── properties.test.ts
|   ├── docs/
|   |    └── openapi.yaml             # mi open api .yaml
│   └── middlewares/
│       └── error.middleware.ts       # Manejo global de errores
├── package.json
└── tsconfig.json

🚀 Instalación y ejecución
bash# Instalar dependencias
npm install

# Modo desarrollo (ts-node)
npm run dev

# front-end
npx live-server

# Compilar
npm run build

# Producción
npm start
La API corre por defecto en http://localhost:3000.
Para cambiar el puerto, define la variable de entorno PORT.

🔌 Endpoints
Health
MétodoRutaDescripciónGET/healthEstado de la API
Response:
json{ "status": "ok" }

Properties
MétodoRutaDescripciónGET/propertiesListar todas las propiedadesPOST/propertiesCrear propiedadPUT/properties/:idActualizar propiedadPATCH/properties/:id/statusCambiar estado
POST /properties
json{
  "title": "Apartamento Centro",
  "address": "Calle 10 #45-20",
  "price": 1500000
}
PUT /properties/:id
json{
  "title": "Nuevo nombre",
  "address": "Nueva dirección",
  "price": 1800000
}
PATCH /properties/:id/status
json{
  "status": "Reserved",
  "changedBy": "admin@novahabitat.com"
}
Respuesta incluye auditoría:
json{
  "id": "uuid",
  "title": "Apartamento Centro",
  "status": "Reserved",
  "statusHistory": [
    {
      "changedBy": "admin@novahabitat.com",
      "previousStatus": "Available",
      "newStatus": "Reserved",
      "timestamp": "2024-01-15T10:30:00.000Z"
    }
  ]
}

Leads
MétodoRutaDescripciónGET/leadsListar todos los leadsGET/leads/:idObtener lead por IDPOST/leadsCrear leadPOST/leads/:id/interactionsAgregar interacciónPATCH/leads/:id/statusCambiar estado
POST /leads
json{
  "name": "Carlos Méndez",
  "email": "carlos@email.com",
  "budget": 2000000
}
POST /leads/:id/interactions
json{
  "note": "Llamada inicial. Cliente interesado en zona norte."
}
PATCH /leads/:id/status
json{
  "status": "Closed"
}

📋 Reglas de negocio
Propiedades

Estados válidos: Available → Reserved → Rented
El precio debe ser mayor que 0
Solo se puede pasar a Rented si el estado anterior fue Reserved (no se puede saltar)
Cada cambio de estado genera un registro de auditoría con changedBy, previousStatus, newStatus y timestamp

Available ──► Reserved ──► Rented
    ✗──────────────────────────►  (salto directo no permitido)
Leads

Estados válidos: New → Contacted → Closed
El presupuesto debe ser mayor que 0
No se puede cerrar un lead (Closed) si no tiene al menos una interacción registrada


⚠️ Códigos de respuesta HTTP
CódigoSignificado200OK — operación exitosa201Created — recurso creado400Bad Request — datos inválidos o regla violada404Not Found — recurso no encontrado409Conflict — el recurso ya está en ese estado
Formato de error
json{
  "error": "Descripción del error"
}

🛠️ Stack técnico
TecnologíaUsoNode.jsRuntimeExpress 4Framework HTTPTypeScriptTipado estáticouuidGeneración de IDs únicosts-nodeEjecución en desarrollo

Nota: No se usa base de datos externa. Los datos se almacenan en memoria y se pierden al reiniciar el servidor. Ideal para MVP y pruebas rápidas.


☁️ Deploy en Render / Railway

Sube el proyecto a un repositorio Git
Conecta el repo en Render o Railway
Configura los comandos:

Build: npm install && npm run build
Start: npm start


(Opcional) Define la variable de entorno PORT si la plataforma no la inyecta automáticamente


📌 Variables de entorno
VariableDefaultDescripciónPORT3000Puerto del servidor