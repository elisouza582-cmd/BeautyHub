import type { Company } from '../types/crm.types';

export const createLeadDefaults: Pick<Company, 'status' | 'temperature' | 'priority'> = { status: 'novo_lead', temperature: 'frio', priority: 'media' };

export function duplicateLeadPayload(company: Company): Partial<Company> {
  return { name: company.name, city: company.city, state: company.state, segmentId: company.segmentId, origin: company.origin, notes: company.notes, status: 'novo_lead', temperature: 'frio', priority: company.priority };
}
