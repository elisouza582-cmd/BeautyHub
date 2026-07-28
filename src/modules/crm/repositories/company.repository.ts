import type { Repository } from '@/repositories/base.repository';
import { supabase } from '@/lib/supabase';
import type { Company, CompanyFilters } from '../types/crm.types';

export class CompanyRepository implements Repository<Company, CompanyFilters> {
  async findAll(filters: CompanyFilters = {}) {
    let query = supabase.from('companies').select('*, segment:segments(*)').is('deleted_at', null).order('created_at', { ascending: false });
    if (filters.search) query = query.or(`name.ilike.%${filters.search}%,contact_name.ilike.%${filters.search}%,city.ilike.%${filters.search}%,whatsapp.ilike.%${filters.search}%,instagram.ilike.%${filters.search}%`);
    if (filters.status) query = query.eq('status', filters.status);
    if (filters.segmentId) query = query.eq('segment_id', filters.segmentId);
    if (filters.city) query = query.eq('city', filters.city);
    if (filters.origin) query = query.eq('origin', filters.origin);
    if (filters.ownerId) query = query.eq('owner_id', filters.ownerId);
    if (filters.temperature) query = query.eq('temperature', filters.temperature);
    const { data, error } = await query;
    if (error) throw error;
    return (data ?? []) as Company[];
  }
  async findById(id: string) { const { data, error } = await supabase.from('companies').select('*, segment:segments(*)').eq('id', id).is('deleted_at', null).single(); if (error) throw error; return data as Company; }
  async create(payload: Partial<Company>) { const { data, error } = await supabase.from('companies').insert(payload).select().single(); if (error) throw error; return data as Company; }
  async update(id: string, payload: Partial<Company>) { const { data, error } = await supabase.from('companies').update(payload).eq('id', id).select().single(); if (error) throw error; return data as Company; }
  async softDelete(id: string) { const { error } = await supabase.from('companies').update({ deleted_at: new Date().toISOString() }).eq('id', id); if (error) throw error; }
}
export const companyRepository = new CompanyRepository();
