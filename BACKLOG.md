NovaHabitat Lite - BACKLOG

WI-01  Registrar cliente
Tipo: RF
Propiedad: Must
Descripcion: debe permitir registar, editat y eliminar clientes
Endpoint: POST /client, PUT /client/{id}, DELETE /client/{id}
Reglas relacionadas: RB-3, RB-6, RB-10
Criterios de aceptacion: 
Given: el asistente tienes datos del client
When: se crea y edita cliente
Then: responde 201 con id unico
And: no se permite duplicado

WI-02  registrar propiedades
Tipo: RF
Propiedad: Must 
Descripcion: permitir registrar propiedades y asociarlas a propiedades
Endpoint: POST /propiedad, PUT /propiedad/{id}, DELETE /propiedad/{id} 
Reglas relacionadas: RB-3, RB-6 RB-8
Criterios de aceptacion: 
Given: la asistente tiene datos de las propiedades
When: se crea y se edita propiedades
Then: responde 201
And: propiedad publicada sin fotos (RB-8)


WI-03  registrar residente en una propiedad
Tipo: RF
Propiedad: Must
Descripcion: permitir registrar residente en una propiedad especifica
Endpoint: POST /propiedad/{id}/residente
Reglas relacionadas: RB-3, RB-6
Criterios de aceptacion:
Given: la asistente registra los residente en una propiedad
When: registrar residente
Then: responde 201 y asignarle una propiedad

WI-04  registrar pagos
Tipo: RF
Propiedad: Must
Descripcion: permitir registrar pagos asociados a una factura
Endpoint: POST /pagos 
Reglas relacionadas: RB-4, RB-5, RB-10, RB-15
Criterios de aceptacion:
Given: el asistente registra los pagos 
When: se registra pago
Then: responde 201y marcarlo como pagada

WI-05  crear y gestionar tickets
Tipo: RF
Propiedad: Must
Descripcion: permitir crear y gestionar tickets de mantenimiento
Endpoint: POST /ticket/{id}, GET /ticket/{id}
Reglas relacionadas: RB-12
Criterios de aceptacion:
Given: el asistente crea y gestiona los tickets
When: se crea y gestiona el ticket
Then: responde 201

WI-06 (RF) Registrar leads y seguimiento de interacciones

Tipo: RF
Prioridad: Must
Descripción: Permitir registrar leads desde distintos canales y registrar interacciones (notas, llamadas).
Endpoints: POST /leads, POST /leads/{id}/interactions
Reglas de negocio: RB-03, RB-06
Criterios de aceptación:
Given: Datos de lead válidos (nombre, canal, criterio, presupuesto ≥ 0)
When: Se crea lead e interacción
Then: Responde 201 y se guarda histórico de interacciones
And: No se permite cerrar lead sin interacción (RB-06)

Should Have (2)

WI-07 (RF) Generar reportes financieros y operativos

Tipo: RF
Prioridad: Should
Descripción: Permitir generar reportes automáticos para administración.
Endpoints: GET /reports/financial, GET /reports/operations
Reglas de negocio: RB-03
Criterios de aceptación:
Given: Datos registrados de pagos, contratos, facturas
When: Se solicita reporte
Then: Responde 200 con reporte completo en PDF/CSV


WI-08 (RF) Generar recordatorios y tareas de seguimiento

Tipo: RF
Prioridad: Should
Descripción: Permitir al asistente recibir alertas y tareas para leads, pagos y contratos.
Endpoints: GET /tasks, POST /tasks
Reglas de negocio: RB-03
Criterios de aceptación:
Given: Lead o factura pendiente
When: Fecha límite se acerca
Then: Se genera alerta/recordatorio visible para el asistente


Could Have (1)

WI-09 (RF) Visualizar catálogo de propiedades para clientes

Tipo: RF
Prioridad: Could
Descripción: Permitir que clientes vean propiedades disponibles en el sistema.
Endpoints: GET /public/properties
Reglas de negocio: RB-08
Criterios de aceptación:
Given: Propiedades publicadas (con fotos y datos obligatorios)
When: Cliente accede a catálogo
Then: Responde 200 con listado filtrable por tipo, ubicación, precio


Won’t Have (1)

WI-10 (RF) Firma digital de contratos y acuerdos

Tipo: RF
Prioridad: Won’t
Descripción: La firma digital de contratos queda fuera del alcance de este MVP.
Endpoints: POST /contracts/{id}/sign
Reglas de negocio: N/A
Criterios de aceptación:
Given: Contrato generado
When: Se intenta firmar digitalmente
Then: Respuesta: “Funcionalidad fuera de alcance”

