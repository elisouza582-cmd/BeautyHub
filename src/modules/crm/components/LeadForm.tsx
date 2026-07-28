import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/components/ui/toast';
import { createLeadDefaults, leadFormSchema, toCreateLeadInput, type LeadFormValues } from '../services/company.service';
import { useCreateLead } from '../hooks/useCreateLead';
import { useSegments } from '../hooks/use-segments';

const origins = ['Instagram', 'Google Maps', 'Facebook', 'LinkedIn', 'Site', 'Indicação', 'Outro'];
const temperatures = [{ value: 'frio', label: 'Frio' }, { value: 'morno', label: 'Morno' }, { value: 'quente', label: 'Quente' }] as const;
const priorities = [{ value: 'baixa', label: 'Baixa' }, { value: 'media', label: 'Média' }, { value: 'alta', label: 'Alta' }, { value: 'urgente', label: 'Urgente' }] as const;

function FieldError({ message }: { message?: string }) { return message ? <p className="mt-1 text-xs font-medium text-red-600">{message}</p> : null; }

export function LeadForm({ onCancel, onCreated }: { onCancel: () => void; onCreated: () => void }) {
  const { toast } = useToast();
  const { data: segments = [], isLoading: isLoadingSegments } = useSegments();
  const createLead = useCreateLead();
  const { register, handleSubmit, formState: { errors } } = useForm<LeadFormValues>({ resolver: zodResolver(leadFormSchema), defaultValues: { temperature: createLeadDefaults.temperature, priority: createLeadDefaults.priority, origin: 'Instagram' } });
  const onSubmit = handleSubmit(async (values) => { await createLead.mutateAsync(toCreateLeadInput(values)); toast('Lead cadastrado com sucesso.'); onCreated(); });
  return <form className="space-y-5" onSubmit={onSubmit}><div className="grid gap-4 md:grid-cols-2"><label className="text-sm font-medium">Empresa *<Input {...register('name')} placeholder="Nome da clínica"/><FieldError message={errors.name?.message}/></label><label className="text-sm font-medium">Nome do contato *<Input {...register('contactName')} placeholder="Pessoa responsável"/><FieldError message={errors.contactName?.message}/></label><label className="text-sm font-medium">WhatsApp *<Input {...register('whatsapp')} placeholder="(00) 00000-0000"/><FieldError message={errors.whatsapp?.message}/></label><label className="text-sm font-medium">Instagram<Input {...register('instagram')} placeholder="@perfil"/></label><label className="text-sm font-medium">E-mail<Input {...register('email')} placeholder="contato@clinica.com"/><FieldError message={errors.email?.message}/></label><label className="text-sm font-medium">Cidade<Input {...register('city')} placeholder="Cidade"/></label><label className="text-sm font-medium">Estado<Input {...register('state')} placeholder="UF" maxLength={2}/></label><label className="text-sm font-medium">Segmento *<Select {...register('segmentId')} disabled={isLoadingSegments || createLead.isPending}><option value="">Selecione</option>{segments.map((segment) => <option key={segment.id} value={segment.id}>{segment.name}</option>)}</Select><FieldError message={errors.segmentId?.message}/></label><label className="text-sm font-medium">Origem<Select {...register('origin')}>{origins.map((origin) => <option key={origin} value={origin}>{origin}</option>)}</Select></label><label className="text-sm font-medium">Temperatura<Select {...register('temperature')}>{temperatures.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</Select></label><label className="text-sm font-medium">Prioridade<Select {...register('priority')}>{priorities.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</Select></label></div><label className="block text-sm font-medium">Observações<Textarea {...register('notes')} placeholder="Detalhes da prospecção, contexto e próximos passos"/></label>{createLead.isError ? <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{createLead.error.message}</p> : null}<div className="flex justify-end gap-3"><Button type="button" className="bg-white text-ink ring-1 ring-black/10" onClick={onCancel} disabled={createLead.isPending}>Cancelar</Button><Button type="submit" disabled={createLead.isPending}>{createLead.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : null}Salvar</Button></div></form>;
}
