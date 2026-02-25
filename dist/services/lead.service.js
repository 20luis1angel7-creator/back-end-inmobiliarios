"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.leadService = exports._resetLeads = void 0;
const uuid_1 = require("uuid");
const leads = [];
const _resetLeads = () => leads.splice(0, leads.length);
exports._resetLeads = _resetLeads;
const VALID_STATUSES = ['New', 'Contacted', 'Closed'];
exports.leadService = {
    getAll() {
        return leads;
    },
    getById(id) {
        const lead = leads.find((l) => l.id === id);
        if (!lead)
            throw { status: 404, message: 'Lead not found' };
        return lead;
    },
    create(dto) {
        if (!dto.name || !dto.email) {
            throw { status: 400, message: 'name and email are required' };
        }
        if (!dto.budget || dto.budget <= 0) {
            throw { status: 400, message: 'budget must be a positive number' };
        }
        const now = new Date().toISOString();
        const lead = {
            id: (0, uuid_1.v4)(),
            name: dto.name,
            email: dto.email,
            budget: dto.budget,
            status: 'New',
            interactions: [],
            createdAt: now,
            updatedAt: now,
        };
        leads.push(lead);
        return lead;
    },
    addInteraction(id, dto) {
        const lead = leads.find((l) => l.id === id);
        if (!lead)
            throw { status: 404, message: 'Lead not found' };
        if (!dto.note) {
            throw { status: 400, message: 'note is required' };
        }
        const interaction = {
            id: (0, uuid_1.v4)(),
            note: dto.note,
            createdAt: new Date().toISOString(),
        };
        lead.interactions.push(interaction);
        lead.updatedAt = new Date().toISOString();
        return lead;
    },
    patchStatus(id, dto) {
        const lead = leads.find((l) => l.id === id);
        if (!lead)
            throw { status: 404, message: 'Lead not found' };
        if (!VALID_STATUSES.includes(dto.status)) {
            throw { status: 400, message: `Invalid status. Valid values: ${VALID_STATUSES.join(', ')}` };
        }
        if (dto.status === lead.status) {
            throw { status: 409, message: 'Lead is already in the requested status' };
        }
        // Business rule: cannot close lead without at least one interaction
        if (dto.status === 'Closed' && lead.interactions.length === 0) {
            throw { status: 400, message: 'Lead must have at least one interaction before being closed' };
        }
        lead.status = dto.status;
        lead.updatedAt = new Date().toISOString();
        return lead;
    },
};
