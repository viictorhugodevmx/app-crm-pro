import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Client } from '../../data/clients.data';
import { ClientsService } from '../../services/clients.service';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './clients.component.html',
  styleUrl: './clients.component.scss'
})
export class ClientsComponent {

  private router = inject(Router);
  private clientsService = inject(ClientsService);

  searchTerm = '';
  statusFilter: 'all' | 'active' | 'inactive' = 'all';

  get clients(): Client[] {
    return this.clientsService.getAll();
  }

  get filteredClients(): Client[] {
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
