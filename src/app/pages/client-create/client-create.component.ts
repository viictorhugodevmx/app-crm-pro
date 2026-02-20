import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Client } from '../../data/clients.data';
import { ClientsService } from '../../services/clients.service';

@Component({
  selector: 'app-client-create',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './client-create.component.html',
  styleUrl: './client-create.component.scss'
})
export class ClientCreateComponent {

  private router = inject(Router);
  private clientsService = inject(ClientsService);

  formData: Omit<Client, 'id'> = {
    name: '',
    email: '',
    company: '',
    status: 'active'
  };

  save() {
    this.clientsService.add(this.formData);
    this.router.navigate(['/clients']);
  }

}
