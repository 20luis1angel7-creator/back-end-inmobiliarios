"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../app"));
const lead_service_1 = require("../services/lead.service");
beforeEach(() => {
    (0, lead_service_1._resetLeads)();
});
// ─────────────────────────────────────────────
// RF-16 | Registrar leads por distintos canales
// RF-17 | Asignar estados a leads
// RF-09 | Registrar interacciones con clientes
// ─────────────────────────────────────────────
describe('RF-16 | POST /leads — Registrar lead', () => {
    it('✅ Caso feliz: crea un lead con datos válidos', async () => {
        const res = await (0, supertest_1.default)(app_1.default).post('/leads').send({
            name: 'Carlos Méndez',
            email: 'carlos@email.com',
            budget: 2000000,
        });
        expect(res.status).toBe(201);
        expect(res.body).toMatchObject({
            name: 'Carlos Méndez',
            email: 'carlos@email.com',
            budget: 2000000,
            status: 'New',
        });
        expect(res.body.id).toBeDefined();
        expect(res.body.interactions).toEqual([]);
    });
    it('❌ Error: presupuesto negativo retorna 400', async () => {
        const res = await (0, supertest_1.default)(app_1.default).post('/leads').send({
            name: 'Ana López',
            email: 'ana@email.com',
            budget: -500,
        });
        expect(res.status).toBe(400);
        expect(res.body.error).toMatch(/positive/i);
    });
    it('❌ Error: campos requeridos faltantes retorna 400', async () => {
        const res = await (0, supertest_1.default)(app_1.default).post('/leads').send({ budget: 1000 });
        expect(res.status).toBe(400);
        expect(res.body.error).toBeDefined();
    });
});
describe('RF-16 | GET /leads — Listar leads', () => {
    it('✅ Caso feliz: retorna array vacío si no hay leads', async () => {
        const res = await (0, supertest_1.default)(app_1.default).get('/leads');
        expect(res.status).toBe(200);
        expect(res.body).toEqual([]);
    });
    it('✅ Caso feliz: retorna los leads creados', async () => {
        await (0, supertest_1.default)(app_1.default).post('/leads').send({ name: 'A', email: 'a@a.com', budget: 100 });
        await (0, supertest_1.default)(app_1.default).post('/leads').send({ name: 'B', email: 'b@b.com', budget: 200 });
        const res = await (0, supertest_1.default)(app_1.default).get('/leads');
        expect(res.status).toBe(200);
        expect(res.body).toHaveLength(2);
    });
});
describe('RF-16 | GET /leads/:id — Obtener lead por ID', () => {
    it('✅ Caso feliz: retorna el lead correcto', async () => {
        const created = await (0, supertest_1.default)(app_1.default)
            .post('/leads')
            .send({ name: 'Pedro', email: 'pedro@email.com', budget: 500 });
        const res = await (0, supertest_1.default)(app_1.default).get(`/leads/${created.body.id}`);
        expect(res.status).toBe(200);
        expect(res.body.id).toBe(created.body.id);
        expect(res.body.name).toBe('Pedro');
    });
    it('❌ Error: ID inexistente retorna 404', async () => {
        const res = await (0, supertest_1.default)(app_1.default).get('/leads/id-que-no-existe');
        expect(res.status).toBe(404);
        expect(res.body.error).toMatch(/not found/i);
    });
});
describe('RF-09 | POST /leads/:id/interactions — Registrar interacciones', () => {
    it('✅ Caso feliz: agrega una interacción al lead', async () => {
        const created = await (0, supertest_1.default)(app_1.default)
            .post('/leads')
            .send({ name: 'Laura', email: 'laura@email.com', budget: 800 });
        const res = await (0, supertest_1.default)(app_1.default)
            .post(`/leads/${created.body.id}/interactions`)
            .send({ note: 'Llamada inicial, cliente interesado en zona norte.' });
        expect(res.status).toBe(201);
        expect(res.body.interactions).toHaveLength(1);
        expect(res.body.interactions[0].note).toBe('Llamada inicial, cliente interesado en zona norte.');
        expect(res.body.interactions[0].id).toBeDefined();
        expect(res.body.interactions[0].createdAt).toBeDefined();
    });
    it('✅ Caso feliz: acumula múltiples interacciones', async () => {
        const created = await (0, supertest_1.default)(app_1.default)
            .post('/leads')
            .send({ name: 'Luis', email: 'luis@email.com', budget: 500 });
        await (0, supertest_1.default)(app_1.default)
            .post(`/leads/${created.body.id}/interactions`)
            .send({ note: 'Primera llamada' });
        const res = await (0, supertest_1.default)(app_1.default)
            .post(`/leads/${created.body.id}/interactions`)
            .send({ note: 'Visita a propiedad' });
        expect(res.status).toBe(201);
        expect(res.body.interactions).toHaveLength(2);
    });
    it('❌ Error: note vacía retorna 400', async () => {
        const created = await (0, supertest_1.default)(app_1.default)
            .post('/leads')
            .send({ name: 'X', email: 'x@x.com', budget: 100 });
        const res = await (0, supertest_1.default)(app_1.default)
            .post(`/leads/${created.body.id}/interactions`)
            .send({ note: '' });
        expect(res.status).toBe(400);
    });
    it('❌ Error: lead inexistente retorna 404', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .post('/leads/no-existe/interactions')
            .send({ note: 'Test' });
        expect(res.status).toBe(404);
    });
});
describe('RF-17 | PATCH /leads/:id/status — Gestión de estados de leads', () => {
    it('✅ Caso feliz: New → Contacted', async () => {
        const created = await (0, supertest_1.default)(app_1.default)
            .post('/leads')
            .send({ name: 'María', email: 'maria@email.com', budget: 300 });
        const res = await (0, supertest_1.default)(app_1.default)
            .patch(`/leads/${created.body.id}/status`)
            .send({ status: 'Contacted' });
        expect(res.status).toBe(200);
        expect(res.body.status).toBe('Contacted');
    });
    it('✅ Caso feliz: cierra lead con al menos una interacción (regla de negocio)', async () => {
        const created = await (0, supertest_1.default)(app_1.default)
            .post('/leads')
            .send({ name: 'Jorge', email: 'jorge@email.com', budget: 1000 });
        await (0, supertest_1.default)(app_1.default)
            .post(`/leads/${created.body.id}/interactions`)
            .send({ note: 'Reunión presencial' });
        const res = await (0, supertest_1.default)(app_1.default)
            .patch(`/leads/${created.body.id}/status`)
            .send({ status: 'Closed' });
        expect(res.status).toBe(200);
        expect(res.body.status).toBe('Closed');
    });
    it('❌ Error: cerrar lead sin interacciones retorna 400 (regla de negocio)', async () => {
        const created = await (0, supertest_1.default)(app_1.default)
            .post('/leads')
            .send({ name: 'Sin interacción', email: 'si@email.com', budget: 500 });
        const res = await (0, supertest_1.default)(app_1.default)
            .patch(`/leads/${created.body.id}/status`)
            .send({ status: 'Closed' });
        expect(res.status).toBe(400);
        expect(res.body.error).toMatch(/interaction/i);
    });
    it('❌ Error: mismo estado retorna 409', async () => {
        const created = await (0, supertest_1.default)(app_1.default)
            .post('/leads')
            .send({ name: 'Test', email: 'test@email.com', budget: 200 });
        const res = await (0, supertest_1.default)(app_1.default)
            .patch(`/leads/${created.body.id}/status`)
            .send({ status: 'New' });
        expect(res.status).toBe(409);
    });
    it('❌ Error: estado inválido retorna 400', async () => {
        const created = await (0, supertest_1.default)(app_1.default)
            .post('/leads')
            .send({ name: 'Test', email: 'test@email.com', budget: 200 });
        const res = await (0, supertest_1.default)(app_1.default)
            .patch(`/leads/${created.body.id}/status`)
            .send({ status: 'Fantasma' });
        expect(res.status).toBe(400);
    });
    it('❌ Error: lead inexistente retorna 404', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .patch('/leads/no-existe/status')
            .send({ status: 'Contacted' });
        expect(res.status).toBe(404);
    });
});
