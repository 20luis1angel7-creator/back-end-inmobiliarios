import { v4 as uuidv4 } from 'uuid';
import {
  Lead,
  LeadStatus,
  CreateLeadDto,
  CreateInteractionDto,
  PatchLeadStatusDto,
} from '../models';

const leads: Lead[] = [];
export const _resetLeads = () => leads.splice(0, leads.length);

const VALID_STATUSES: LeadStatus[] = ['New', 'Contacted', 'Closed'];

export const leadService = {
  getAll(): Lead[] {
    return leads;
  },

  getById(id: string): Lead {
    const lead = leads.find((l) => l.id === id);
    if (!lead) throw { status: 404, message: 'Lead not found' };
    return lead;
  },

  create(dto: CreateLeadDto): Lead {
    if (!dto.name || !dto.email) {
      throw { status: 400, message: 'name and email are required' };
    }
    if (!dto.budget || dto.budget <= 0) {
      throw { status: 400, message: 'budget must be a positive number' };
    }

    const now = new Date().toISOString();
    const lead: Lead = {
      id: uuidv4(),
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

  addInteraction(id: string, dto: CreateInteractionDto): Lead {
    const lead = leads.find((l) => l.id === id);
    if (!lead) throw { status: 404, message: 'Lead not found' };

    if (!dto.note) {
      throw { status: 400, message: 'note is required' };
    }

    const interaction = {
      id: uuidv4(),
      note: dto.note,
      createdAt: new Date().toISOString(),
    };

    lead.interactions.push(interaction);
    lead.updatedAt = new Date().toISOString();

    return lead;
  },

  patchStatus(id: string, dto: PatchLeadStatusDto): Lead {
    const lead = leads.find((l) => l.id === id);
    if (!lead) throw { status: 404, message: 'Lead not found' };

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
