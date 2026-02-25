import { v4 as uuidv4 } from 'uuid';
import {
  Property,
  PropertyStatus,
  CreatePropertyDto,
  UpdatePropertyDto,
  PatchPropertyStatusDto,
} from '../models';

const properties: Property[] = [];
export const _resetProperties = () => properties.splice(0, properties.length);

const VALID_STATUSES: PropertyStatus[] = ['Available', 'Reserved', 'Rented'];

export const propertyService = {
  getAll(): Property[] {
    return properties;
  },

  getById(id: string): Property | undefined {
    return properties.find((p) => p.id === id);
  },

  create(dto: CreatePropertyDto): Property {
    if (!dto.title || !dto.address) {
      throw { status: 400, message: 'title and address are required' };
    }
    if (!dto.price || dto.price <= 0) {
      throw { status: 400, message: 'price must be a positive number' };
    }

    const now = new Date().toISOString();
    const property: Property = {
      id: uuidv4(),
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

  update(id: string, dto: UpdatePropertyDto): Property {
    const property = properties.find((p) => p.id === id);
    if (!property) throw { status: 404, message: 'Property not found' };

    if (dto.price !== undefined && dto.price <= 0) {
      throw { status: 400, message: 'price must be a positive number' };
    }

    if (dto.title !== undefined) property.title = dto.title;
    if (dto.address !== undefined) property.address = dto.address;
    if (dto.price !== undefined) property.price = dto.price;
    property.updatedAt = new Date().toISOString();

    return property;
  },

  patchStatus(id: string, dto: PatchPropertyStatusDto): Property {
    const property = properties.find((p) => p.id === id);
    if (!property) throw { status: 404, message: 'Property not found' };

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
