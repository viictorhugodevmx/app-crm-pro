import { Injectable, signal } from '@angular/core';
import { CLIENTS, Client } from '../data/clients.data';

@Injectable({
  providedIn: 'root'
})
export class ClientsService {

  private clients = signal<Client[]>([...CLIENTS]);

  getAll() {
    return this.clients();
  }

  getById(id: number) {
    return this.clients().find(c => c.id === id);
  }

  add(client: Omit<Client, 'id'>) {
    const newClient: Client = {
      id: this.clients().length + 1,
      ...client
    };

    this.clients.update(list => [...list, newClient]);
  }

  update(updated: Client) {
    this.clients.update(list =>
      list.map(c => c.id === updated.id ? updated : c)
    );
  }

}
