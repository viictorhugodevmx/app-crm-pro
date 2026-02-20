import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CLIENTS, Client } from '../../data/clients.data';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-client-create',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './client-create.component.html',
  styleUrl: './client-create.component.scss'
})
export class ClientCreateComponent {

  private router = inject(Router);

  formData: Omit<Client, 'id'> = {
    name: '',
    email: '',
    company: '',
    status: 'active'
  };

  save() {
    const newId = CLIENTS.length + 1;

    CLIENTS.push({
      id: newId,
      ...this.formData
    });

    this.router.navigate(['/clients']);
  }

}
