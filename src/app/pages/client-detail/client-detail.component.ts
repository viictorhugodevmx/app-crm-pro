import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CLIENTS, Client } from '../../data/clients.data';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-client-detail',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './client-detail.component.html',
  styleUrl: './client-detail.component.scss'
})
export class ClientDetailComponent {

  private route = inject(ActivatedRoute);

  client: Client | undefined;

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.client = CLIENTS.find(c => c.id === id);
  }

  private router = inject(Router);

  editMode = false;

  goBack() {
    this.router.navigate(['/clients']);
  }

}
