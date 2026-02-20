export interface Client {
  id: number;
  name: string;
  email: string;
  company: string;
  status: 'active' | 'inactive';
}

export const CLIENTS: Client[] = [
  { id: 1, name: 'Juan Pérez', email: 'juan@mail.com', company: 'TechSoft', status: 'active' },
  { id: 2, name: 'Ana Torres', email: 'ana@mail.com', company: 'InnovaCorp', status: 'active' },
  { id: 3, name: 'Luis Ramírez', email: 'luis@mail.com', company: 'DataPro', status: 'inactive' },
  { id: 4, name: 'María López', email: 'maria@mail.com', company: 'CloudNet', status: 'active' },
  { id: 5, name: 'Carlos Díaz', email: 'carlos@mail.com', company: 'NextSolutions', status: 'inactive' }
];
