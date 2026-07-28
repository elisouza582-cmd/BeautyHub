import { useQuery } from '@tanstack/react-query';
import { companyRepository } from '../repositories/company.repository';
import type { CompanyFilters } from '../types/crm.types';

export function useCompanies(filters: CompanyFilters) {
  return useQuery({ queryKey: ['companies', filters], queryFn: () => companyRepository.findAll(filters) });
}
