import { useMemo, useState } from 'react';
import { Search, LayoutGrid, List } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { KanbanBoard } from './components/kanban-board';
import { CompanyList } from './components/company-list';
import { LeadForm } from './components/LeadForm';
import { useCompanies } from './hooks/use-companies';

export function CrmPage() {
  const [view, setView] = useState<'kanban' | 'list'>('kanban');
  const [search, setSearch] = useState('');
  const [isLeadDialogOpen, setIsLeadDialogOpen] = useState(false);
  const filters = useMemo(() => ({ search: search || undefined }), [search]);
  const { data: companies = [], isLoading, isError, error } = useCompanies(filters);
  return <div className="space-y-6"><div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"><div><p className="text-sm uppercase tracking-[0.3em] text-brand-700">Prospecção</p><h1 className="text-3xl font-semibold">CRM BeautyHub</h1></div><Button onClick={() => setIsLeadDialogOpen(true)}>Novo Lead</Button></div><div className="flex flex-col gap-3 rounded-3xl bg-white/70 p-3 md:flex-row"><div className="relative flex-1"><Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400"/><Input className="pl-9" placeholder="Buscar por empresa, contato, cidade, WhatsApp ou Instagram" value={search} onChange={(event)=>setSearch(event.target.value)}/></div><Button className="bg-white text-ink ring-1 ring-black/10" onClick={()=>setView(view==='kanban'?'list':'kanban')}>{view==='kanban'?<List/>:<LayoutGrid/>}{view==='kanban'?'Lista':'Kanban'}</Button></div>{isError ? <p className="rounded-2xl bg-red-50 p-4 text-sm text-red-700">{error.message}</p> : null}{isLoading ? <p className="rounded-2xl bg-white/80 p-4 text-sm text-zinc-500">Carregando leads...</p> : view==='kanban'?<KanbanBoard companies={companies}/>:<CompanyList companies={companies}/>}<Dialog open={isLeadDialogOpen} onOpenChange={setIsLeadDialogOpen}><DialogContent><DialogHeader><DialogTitle>Novo Lead</DialogTitle><DialogDescription>Cadastre um lead com status Novo Lead, temperatura Frio e responsável automático.</DialogDescription></DialogHeader><LeadForm onCancel={() => setIsLeadDialogOpen(false)} onCreated={() => setIsLeadDialogOpen(false)}/></DialogContent></Dialog></div>;
}
