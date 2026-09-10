import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AdminApiService } from '../../core/api/admin-api.service';
import { User } from '../../core/models';

@Component({
  selector: 'app-admin-clients-page',
  imports: [RouterLink],
  templateUrl: './templates/clients-live.html',
})
export class AdminClientsPageComponent implements OnInit {
  items: User[] = [];

  constructor(private readonly api: AdminApiService) {}

  ngOnInit(): void {
    this.api.clients().subscribe({ next: (res) => (this.items = res.clients) });
  }
}
