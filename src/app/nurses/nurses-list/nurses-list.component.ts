import { Component } from '@angular/core';

@Component({
  selector: 'app-nurses-list',
  standalone: true,
  imports: [],
  templateUrl: './nurses-list.component.html',
  styleUrl: './nurses-list.component.css'
})
export class NursesListComponent {
  PageTitle: string = 'Nurses List';
nursesCount: any;
}
