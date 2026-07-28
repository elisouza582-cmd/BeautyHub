import type { PipelineStatus } from './crm.types';

export const PIPELINE_COLUMNS: Array<{ id: PipelineStatus; title: string }> = [
  { id: 'novo_lead', title: 'Novo Lead' }, { id: 'pesquisado', title: 'Pesquisado' }, { id: 'primeiro_contato', title: 'Primeiro Contato' },
  { id: 'aguardando_resposta', title: 'Aguardando Resposta' }, { id: 'em_conversa', title: 'Em Conversa' }, { id: 'reuniao_agendada', title: 'Reunião Agendada' },
  { id: 'proposta_enviada', title: 'Proposta Enviada' }, { id: 'negociacao', title: 'Negociação' }, { id: 'cliente_fechado', title: 'Cliente Fechado' }, { id: 'perdido', title: 'Perdido' },
];
