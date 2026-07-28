import { useQuery } from '@tanstack/react-query';
import { segmentRepository } from '../repositories/segment.repository';

export function useSegments() {
  return useQuery({ queryKey: ['segments'], queryFn: () => segmentRepository.findAll(), staleTime: 5 * 60_000 });
}
