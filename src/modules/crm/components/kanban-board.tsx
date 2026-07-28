import type { Company } from '../types/crm.types';
import { PIPELINE_COLUMNS } from '../types/pipeline';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function KanbanBoard({ companies }: { companies: Company[] }) {
  return <div className="flex gap-4 overflow-x-auto pb-4">{PIPELINE_COLUMNS.map((column) => {
    const items = companies.filter((company) => company.status === column.id);
    return <section key={column.id} className="min-w-72 rounded-3xl bg-white/45 p-3"><div className="mb-3 flex items-center justify-between"><h3 className="text-sm font-semibold">{column.title}</h3><Badge>{items.length}</Badge></div><div className="space-y-3">{items.map((company) => <Card key={company.id} draggable className="cursor-grab p-4"><p className="font-semibold">{company.name}</p><p className="text-sm text-zinc-500">{company.city} • {company.contactName ?? 'Sem contato'}</p><Badge className="mt-3">{company.temperature}</Badge></Card>)}</div></section>;
  })}</div>;
}
