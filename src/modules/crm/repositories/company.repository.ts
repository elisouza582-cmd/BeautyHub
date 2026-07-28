import type { Repository } from '@/repositories/base.repository';
import { supabase } from '@/lib/supabase';
import type { Company, CompanyFilters, CreateLeadInput, Segment } from '../types/crm.types';
import { createLeadDefaults } from '../services/company.service';

type CompanyRow = Record<string, any>;
type SegmentRow = Record<string, any>;

function mapSegment(row?: SegmentRow | null): Segment | undefined {
  if (!row) return undefined;
  return { id: row.id, name: row.name, description: row.description, createdAt: row.created_at, updatedAt: row.updated_at, deletedAt: row.deleted_at };
}
function mapCompany(row: CompanyRow): Company {
  return { id: row.id, name: row.company_name ?? row.name, contactName: row.contact_name, whatsapp: row.phone ?? row.whatsapp, email: row.email, instagram: row.instagram, city: row.city, state: row.state, segmentId: row.segment_id, segment: mapSegment(row.segment), origin: row.source ?? row.origin, temperature: row.temperature, priority: row.priority, status: row.status, notes: row.notes, ownerId: row.owner_id, createdAt: row.created_at, updatedAt: row.updated_at, deletedAt: row.deleted_at };
}

export class CompanyRepository implements Repository<Company, CompanyFilters> {
  async findAll(filters: CompanyFilters = {}) {
    let query = supabase.from('companies').select('*, segment:segments(*)').is('deleted_at', null).order('created_at', { ascending: false });
    if (filters.search) query = query.or(`company_name.ilike.%${filters.search}%,contact_name.ilike.%${filters.search}%,city.ilike.%${filters.search}%,phone.ilike.%${filters.search}%,instagram.ilike.%${filters.search}%`);
    if (filters.status) query = query.eq('status', filters.status);
    if (filters.segmentId) query = query.eq('segment_id', filters.segmentId);
    if (filters.city) query = query.eq('city', filters.city);
    if (filters.origin) query = query.eq('source', filters.origin);
    if (filters.ownerId) query = query.eq('owner_id', filters.ownerId);
    if (filters.temperature) query = query.eq('temperature', filters.temperature);
    const { data, error } = await query;
    if (error) throw error;
    return (data ?? []).map(mapCompany);
  }
  async findById(id: string) { const { data, error } = await supabase.from('companies').select('*, segment:segments(*)').eq('id', id).is('deleted_at', null).single(); if (error) throw error; return mapCompany(data); }
  async create(payload: Partial<Company>) { const { data, error } = await supabase.from('companies').insert(payload).select('*, segment:segments(*)').single(); if (error) throw error; return mapCompany(data); }
  async update(id: string, payload: Partial<Company>) { const { data, error } = await supabase.from('companies').update(payload).eq('id', id).select('*, segment:segments(*)').single(); if (error) throw error; return mapCompany(data); }
  async softDelete(id: string) { const { error } = await supabase.from('companies').update({ deleted_at: new Date().toISOString() }).eq('id', id); if (error) throw error; }
  async createLead(input: CreateLeadInput) {
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError) throw userError;
    if (!user) throw new Error('Você precisa estar autenticado para cadastrar um lead.');
    const { data: profile, error: profileError } = await supabase.from('profiles').select('organization_id').eq('id', user.id).is('deleted_at', null).single();
    if (profileError) throw profileError;
    const now = new Date().toISOString();
    const { data, error } = await supabase.from('companies').insert({ organization_id: profile.organization_id, company_name: input.name, contact_name: input.contactName, phone: input.whatsapp, email: input.email, instagram: input.instagram, city: input.city, state: input.state, segment_id: input.segmentId || null, source: input.origin, temperature: input.temperature, priority: input.priority, status: createLeadDefaults.status, notes: input.notes, owner_id: user.id, created_at: now, updated_at: now }).select('*, segment:segments(*)').single();
    if (error) throw error;
    const company = mapCompany(data);
    const { error: timelineError } = await supabase.from('timeline_entries').insert({ organization_id: profile.organization_id, company_id: company.id, user_id: user.id, type: 'lead_created', description: 'Lead cadastrado.', happened_at: now });
    if (timelineError) throw timelineError;
    return company;
  }
}
export const companyRepository = new CompanyRepository();
