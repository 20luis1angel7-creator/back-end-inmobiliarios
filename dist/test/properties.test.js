"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../app"));
const property_service_1 = require("../services/property.service");
beforeEach(() => {
    (0, property_service_1._resetProperties)();
});
// ─────────────────────────────────────────────
// RF-02 | Registrar propiedades
// RF-11 | Asignar estados a propiedades (Available, Reserved, Rented)
// RF-13 | Clasificar propiedades por tipo
// RF-14 | Registrar si es propia o externa
// ─────────────────────────────────────────────
describe('RF-02 | POST /properties — Registrar propiedad', () => {
    it('✅ Caso feliz: crea una propiedad con datos válidos', async () => {
        const res = await (0, supertest_1.default)(app_1.default).post('/properties').send({
            title: 'Apto Centro',
            address: 'Calle 10 #45-20',
            price: 1500000,
        });
        expect(res.status).toBe(201);
        expect(res.body).toMatchObject({
            title: 'Apto Centro',
            address: 'Calle 10 #45-20',
            price: 1500000,
            status: 'Available',
        });
        expect(res.body.id).toBeDefined();
        expect(res.body.statusHistory).toEqual([]);
    });
    it('❌ Error: precio negativo retorna 400', async () => {
        const res = await (0, supertest_1.default)(app_1.default).post('/properties').send({
            title: 'Casa',
            address: 'Calle 5',
            price: -100,
        });
        expect(res.status).toBe(400);
        expect(res.body.error).toMatch(/positive/i);
    });
    it('❌ Error: campos requeridos faltantes retorna 400', async () => {
        const res = await (0, supertest_1.default)(app_1.default).post('/properties').send({ price: 1000 });
        expect(res.status).toBe(400);
        expect(res.body.error).toBeDefined();
    });
});
describe('RF-02 | GET /properties — Listar propiedades', () => {
    it('✅ Caso feliz: retorna array vacío si no hay propiedades', async () => {
        const res = await (0, supertest_1.default)(app_1.default).get('/properties');
        expect(res.status).toBe(200);
        expect(res.body).toEqual([]);
    });
    it('✅ Caso feliz: retorna las propiedades creadas', async () => {
        await (0, supertest_1.default)(app_1.default).post('/properties').send({ title: 'A', address: 'Dir A', price: 100 });
        await (0, supertest_1.default)(app_1.default).post('/properties').send({ title: 'B', address: 'Dir B', price: 200 });
        const res = await (0, supertest_1.default)(app_1.default).get('/properties');
        expect(res.status).toBe(200);
        expect(res.body).toHaveLength(2);
    });
});
describe('RF-02 | PUT /properties/:id — Editar propiedad', () => {
    it('✅ Caso feliz: actualiza los datos de una propiedad', async () => {
        const created = await (0, supertest_1.default)(app_1.default)
            .post('/properties')
            .send({ title: 'Original', address: 'Dir 1', price: 500 });
        const res = await (0, supertest_1.default)(app_1.default)
            .put(`/properties/${created.body.id}`)
            .send({ title: 'Actualizado', price: 900 });
        expect(res.status).toBe(200);
        expect(res.body.title).toBe('Actualizado');
        expect(res.body.price).toBe(900);
    });
    it('❌ Error: propiedad inexistente retorna 404', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .put('/properties/id-inexistente')
            .send({ title: 'X' });
        expect(res.status).toBe(404);
    });
    it('❌ Error: precio negativo en edición retorna 400', async () => {
        const created = await (0, supertest_1.default)(app_1.default)
            .post('/properties')
            .send({ title: 'Casa', address: 'Dir', price: 500 });
        const res = await (0, supertest_1.default)(app_1.default)
            .put(`/properties/${created.body.id}`)
            .send({ price: -50 });
        expect(res.status).toBe(400);
    });
});
describe('RF-11 | PATCH /properties/:id/status — Gestión de estados', () => {
    it('✅ Caso feliz: Available → Reserved con auditoría', async () => {
        const created = await (0, supertest_1.default)(app_1.default)
            .post('/properties')
            .send({ title: 'Apto', address: 'Dir', price: 1000 });
        const res = await (0, supertest_1.default)(app_1.default)
            .patch(`/properties/${created.body.id}/status`)
            .send({ status: 'Reserved', changedBy: 'admin@test.com' });
        expect(res.status).toBe(200);
        expect(res.body.status).toBe('Reserved');
        expect(res.body.statusHistory).toHaveLength(1);
        expect(res.body.statusHistory[0]).toMatchObject({
            changedBy: 'admin@test.com',
            previousStatus: 'Available',
            newStatus: 'Reserved',
        });
        expect(res.body.statusHistory[0].timestamp).toBeDefined();
    });
    it('✅ Caso feliz: Reserved → Rented (transición válida)', async () => {
        const created = await (0, supertest_1.default)(app_1.default)
            .post('/properties')
            .send({ title: 'Apto', address: 'Dir', price: 1000 });
        await (0, supertest_1.default)(app_1.default)
            .patch(`/properties/${created.body.id}/status`)
            .send({ status: 'Reserved', changedBy: 'agente@test.com' });
        const res = await (0, supertest_1.default)(app_1.default)
            .patch(`/properties/${created.body.id}/status`)
            .send({ status: 'Rented', changedBy: 'agente@test.com' });
        expect(res.status).toBe(200);
        expect(res.body.status).toBe('Rented');
        expect(res.body.statusHistory).toHaveLength(2);
    });
    it('❌ Error: Available → Rented directamente retorna 400 (regla de negocio)', async () => {
        const created = await (0, supertest_1.default)(app_1.default)
            .post('/properties')
            .send({ title: 'Apto', address: 'Dir', price: 1000 });
        const res = await (0, supertest_1.default)(app_1.default)
            .patch(`/properties/${created.body.id}/status`)
            .send({ status: 'Rented', changedBy: 'admin@test.com' });
        expect(res.status).toBe(400);
        expect(res.body.error).toMatch(/reserved/i);
    });
    it('❌ Error: mismo estado retorna 409', async () => {
        const created = await (0, supertest_1.default)(app_1.default)
            .post('/properties')
            .send({ title: 'Apto', address: 'Dir', price: 1000 });
        const res = await (0, supertest_1.default)(app_1.default)
            .patch(`/properties/${created.body.id}/status`)
            .send({ status: 'Available', changedBy: 'admin@test.com' });
        expect(res.status).toBe(409);
    });
    it('❌ Error: estado inválido retorna 400', async () => {
        const created = await (0, supertest_1.default)(app_1.default)
            .post('/properties')
            .send({ title: 'Apto', address: 'Dir', price: 1000 });
        const res = await (0, supertest_1.default)(app_1.default)
            .patch(`/properties/${created.body.id}/status`)
            .send({ status: 'Vendida', changedBy: 'admin@test.com' });
        expect(res.status).toBe(400);
    });
    it('❌ Error: propiedad inexistente retorna 404', async () => {
        const res = await (0, supertest_1.default)(app_1.default)
            .patch('/properties/no-existe/status')
            .send({ status: 'Reserved', changedBy: 'admin@test.com' });
        expect(res.status).toBe(404);
    });
});
