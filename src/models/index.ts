// Property Model
export type PropertyStatus = 'Available' | 'Reserved' | 'Rented';

export interface PropertyAudit {
  changedBy: string;
  previousStatus: PropertyStatus;
  newStatus: PropertyStatus;
  timestamp: string;
}

export interface Property {
  id: string;
  title: string;
  address: string;
  price: number;
  status: PropertyStatus;
  statusHistory: PropertyAudit[];
  createdAt: string;
  updatedAt: string;
}

export interface CreatePropertyDto {
  title: string;
  address: string;
  price: number;
}

export interface UpdatePropertyDto {
  title?: string;
  address?: string;
  price?: number;
}

export interface PatchPropertyStatusDto {
  status: PropertyStatus;
  changedBy: string;
}

// Lead Model
export type LeadStatus = 'New' | 'Contacted' | 'Closed';

export interface Interaction {
  id: string;
  note: string;
  createdAt: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  budget: number;
  status: LeadStatus;
  interactions: Interaction[];
  createdAt: string;
  updatedAt: string;
}

export interface CreateLeadDto {
  name: string;
  email: string;
  budget: number;
}

export interface CreateInteractionDto {
  note: string;
}

export interface PatchLeadStatusDto {
  status: LeadStatus;
}
