import { useMutation, useQueryClient } from '@tanstack/react-query';
import { companyRepository } from '../repositories/company.repository';
import type { Company, CreateLeadInput } from '../types/crm.types';

export function useCreateLead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateLeadInput) => companyRepository.createLead(input),
    onSuccess: (company) => {
      queryClient.setQueriesData<Company[]>({ queryKey: ['companies'] }, (current) => current ? [company, ...current] : [company]);
      void queryClient.invalidateQueries({ queryKey: ['companies'] });
    },
  });
}
