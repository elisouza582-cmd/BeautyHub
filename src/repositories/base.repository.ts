export interface Repository<T, TFilters = unknown> {
  findAll(filters?: TFilters): Promise<T[]>;
  findById(id: string): Promise<T | null>;
  create(payload: Partial<T>): Promise<T>;
  update(id: string, payload: Partial<T>): Promise<T>;
  softDelete(id: string): Promise<void>;
}
