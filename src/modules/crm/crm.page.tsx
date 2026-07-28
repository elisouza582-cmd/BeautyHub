import { useMemo, useState } from 'react';
import { Search, LayoutGrid, List } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { KanbanBoard } from './components/kanban-board';
import { CompanyList } from './components/company-list';
import type { Company } from './types/crm.types';

const mockCompanies: Company[] = [
  { id:'1', name:'Clínica Bella Face', contactName:'Marina', whatsapp:'(11) 99999-1111', instagram:'@bellaface', city:'São Paulo', state:'SP', segmentId:'clinicas', origin:'Instagram', temperature:'quente', priority:'alta', status:'novo_lead', notes:'Interesse em tráfego pago.', createdAt:new Date().toISOString(), updatedAt:new Date().toISOString() },
  { id:'2', name:'Studio Pele & Corpo', contactName:'Bianca', whatsapp:'(21) 98888-2222', city:'Rio de Janeiro', state:'RJ', segmentId:'estetica', origin:'Indicação', temperature:'morno', priority:'media', status:'reuniao_agendada', createdAt:new Date().toISOString(), updatedAt:new Date().toISOString() },
  { id:'3', name:'Instituto Dermaclass', contactName:'Paula', whatsapp:'(31) 97777-3333', city:'Belo Horizonte', state:'MG', segmentId:'educacao', origin:'Google Ads', temperature:'frio', priority:'media', status:'proposta_enviada', createdAt:new Date().toISOString(), updatedAt:new Date().toISOString() },
];
export function CrmPage() { const [view,setView]=useState<'kanban'|'list'>('kanban'); const [search,setSearch]=useState(''); const companies=useMemo(()=>mockCompanies.filter(c=>[c.name,c.contactName,c.city,c.whatsapp,c.instagram].some(v=>v?.toLowerCase().includes(search.toLowerCase()))),[search]); return <div className="space-y-6"><div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"><div><p className="text-sm uppercase tracking-[0.3em] text-brand-700">Prospecção</p><h1 className="text-3xl font-semibold">CRM BeautyHub</h1></div><Button>Novo lead inteligente</Button></div><div className="flex flex-col gap-3 rounded-3xl bg-white/70 p-3 md:flex-row"><div className="relative flex-1"><Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400"/><Input className="pl-9" placeholder="Buscar por empresa, contato, cidade, WhatsApp ou Instagram" value={search} onChange={(e)=>setSearch(e.target.value)}/></div><Button className="bg-white text-ink ring-1 ring-black/10" onClick={()=>setView(view==='kanban'?'list':'kanban')}>{view==='kanban'?<List/>:<LayoutGrid/>}{view==='kanban'?'Lista':'Kanban'}</Button></div>{view==='kanban'?<KanbanBoard companies={companies}/>:<CompanyList companies={companies}/>}</div>; }
