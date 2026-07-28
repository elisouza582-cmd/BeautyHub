import { z } from 'zod';
import type { Company, CreateLeadInput } from '../types/crm.types';

export const createLeadDefaults = { status: 'novo_lead', temperature: 'frio', priority: 'media', attempts: 0 } as const;

export const leadFormSchema = z.object({
  name: z.string().min(2, 'Informe o nome da empresa.'),
  contactName: z.string().min(2, 'Informe o nome do contato.'),
  whatsapp: z.string().min(8, 'Informe um WhatsApp válido.'),
  instagram: z.string().optional(),
  email: z.string().email('Informe um e-mail válido.').optional().or(z.literal('')),
  city: z.string().optional(),
  state: z.string().optional(),
  segmentId: z.string().min(1, 'Selecione um segmento.'),
  origin: z.string().optional(),
  temperature: z.enum(['frio', 'morno', 'quente']),
  priority: z.enum(['baixa', 'media', 'alta', 'urgente']),
  notes: z.string().optional(),
});

export type LeadFormValues = z.infer<typeof leadFormSchema>;

export function toCreateLeadInput(values: LeadFormValues): CreateLeadInput {
  return { ...values, email: values.email || undefined };
}

export function duplicateLeadPayload(company: Company): Partial<Company> {
  return { name: company.name, city: company.city, state: company.state, segmentId: company.segmentId, origin: company.origin, notes: company.notes, status: 'novo_lead', temperature: 'frio', priority: company.priority };
}
