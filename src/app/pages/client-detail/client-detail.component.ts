import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Client } from '../../data/clients.data';
import { ClientsService } from '../../services/clients.service';

@Component({
  selector: 'app-client-detail',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './client-detail.component.html',
  styleUrl: './client-detail.component.scss'
})
export class ClientDetailComponent {

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private clientsService = inject(ClientsService);

  client: Client | undefined;
  editMode = false;

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.client = this.clientsService.getById(id);
  }

  goBack() {
    this.router.navigate(['/clients']);
  }

  save() {
    if (this.client) {
      this.clientsService.update(this.client);
      this.editMode = false;
    }
  }

}
