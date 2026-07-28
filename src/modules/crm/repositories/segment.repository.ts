import { supabase } from '@/lib/supabase';
import type { Segment } from '../types/crm.types';

export class SegmentRepository {
  async findAll(): Promise<Segment[]> {
    const { data, error } = await supabase.from('segments').select('*').is('deleted_at', null).order('name');
    if (error) throw error;
    return (data ?? []).map((segment) => ({ id: segment.id, name: segment.name, description: segment.description, createdAt: segment.created_at, updatedAt: segment.updated_at, deletedAt: segment.deleted_at }));
  }
}
export const segmentRepository = new SegmentRepository();
