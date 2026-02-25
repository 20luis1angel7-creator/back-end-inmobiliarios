"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.propertyService = exports._resetProperties = void 0;
const uuid_1 = require("uuid");
const properties = [];
const _resetProperties = () => properties.splice(0, properties.length);
exports._resetProperties = _resetProperties;
const VALID_STATUSES = ['Available', 'Reserved', 'Rented'];
exports.propertyService = {
    getAll() {
        return properties;
    },
    getById(id) {
        return properties.find((p) => p.id === id);
    },
    create(dto) {
        if (!dto.title || !dto.address) {
            throw { status: 400, message: 'title and address are required' };
        }
        if (!dto.price || dto.price <= 0) {
            throw { status: 400, message: 'price must be a positive number' };
        }
        const now = new Date().toISOString();
        const property = {
            id: (0, uuid_1.v4)(),
            title: dto.title,
            address: dto.address,
            price: dto.price,
            status: 'Available',
            statusHistory: [],
            createdAt: now,
            updatedAt: now,
        };
        properties.push(property);
        return property;
    },
    update(id, dto) {
        const property = properties.find((p) => p.id === id);
        if (!property)
            throw { status: 404, message: 'Property not found' };
        if (dto.price !== undefined && dto.price <= 0) {
            throw { status: 400, message: 'price must be a positive number' };
        }
        if (dto.title !== undefined)
            property.title = dto.title;
        if (dto.address !== undefined)
            property.address = dto.address;
        if (dto.price !== undefined)
            property.price = dto.price;
        property.updatedAt = new Date().toISOString();
        return property;
    },
    patchStatus(id, dto) {
        const property = properties.find((p) => p.id === id);
        if (!property)
            throw { status: 404, message: 'Property not found' };
        if (!VALID_STATUSES.includes(dto.status)) {
            throw { status: 400, message: `Invalid status. Valid values: ${VALID_STATUSES.join(', ')}` };
        }
        if (!dto.changedBy) {
            throw { status: 400, message: 'changedBy is required' };
        }
        if (dto.status === property.status) {
            throw { status: 409, message: 'Property is already in the requested status' };
        }
        // Business rule: can only transition to Rented from Reserved
        if (dto.status === 'Rented' && property.status !== 'Reserved') {
            throw { status: 400, message: 'Property must be Reserved before it can be Rented' };
        }
        const audit = {
            changedBy: dto.changedBy,
            previousStatus: property.status,
            newStatus: dto.status,
            timestamp: new Date().toISOString(),
        };
        property.statusHistory.push(audit);
        property.status = dto.status;
        property.updatedAt = new Date().toISOString();
        return property;
    },
};
