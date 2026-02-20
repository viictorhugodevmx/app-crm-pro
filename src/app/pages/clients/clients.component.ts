import { Component } from '@angular/core';
import { CLIENTS, Client } from '../../data/clients.data';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';


@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.scss'
})
export class ClientsComponent {

  constructor(private router: Router) {}

  clients: Client[] = CLIENTS;

  searchTerm = '';
  statusFilter: 'all' | 'active' | 'inactive' = 'all';

  get filteredClients() {
    return this.clients
      .filter(client =>
        this.statusFilter === 'all'
          ? true
          : client.status === this.statusFilter
      )
      .filter(client =>
        client.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        client.email.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
  }

  goToDetail(id: number) {
    this.router.navigate(['/clients', id]);
  }

  goToCreate() {
    this.router.navigate(['/clients/new']);
  }

}
