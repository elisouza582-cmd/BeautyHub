export type PipelineStatus = 'novo_lead'|'pesquisado'|'primeiro_contato'|'aguardando_resposta'|'em_conversa'|'reuniao_agendada'|'proposta_enviada'|'negociacao'|'cliente_fechado'|'perdido';
export type LeadTemperature = 'frio'|'morno'|'quente';
export type LeadPriority = 'baixa'|'media'|'alta'|'urgente';

export interface Segment { id: string; name: string; description?: string; createdAt: string; updatedAt: string; deletedAt?: string | null; }
export interface Company {
  id: string; name: string; contactName: string; whatsapp: string; email?: string; instagram?: string; facebook?: string; website?: string;
  city?: string; state?: string; segmentId: string; segment?: Segment; origin?: string; temperature: LeadTemperature; priority: LeadPriority;
  status: PipelineStatus; notes?: string; ownerId?: string; createdAt: string; updatedAt: string; deletedAt?: string | null;
}
export interface TimelineEntry { id: string; companyId: string; description: string; userId: string; happenedAt: string; type: 'note'|'call'|'whatsapp'|'email'|'meeting'|'proposal'|'status_change'|'lead_created'; }
export interface FollowUp { id: string; companyId: string; nextContactAt?: string; lastContactAt?: string; channel?: string; attempts: number; answered: boolean; interested: boolean; lossReason?: string; createdAt: string; updatedAt: string; }
export interface CompanyFilters { search?: string; segmentId?: string; status?: PipelineStatus; city?: string; origin?: string; ownerId?: string; temperature?: LeadTemperature; from?: string; to?: string; }
export interface CreateLeadInput { name: string; contactName: string; whatsapp: string; instagram?: string; email?: string; city?: string; state?: string; segmentId: string; origin?: string; temperature: LeadTemperature; priority: LeadPriority; notes?: string; }
