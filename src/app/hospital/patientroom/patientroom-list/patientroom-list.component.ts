import { Component } from '@angular/core';

@Component({
  selector: 'app-patientroom-list',
  standalone: true,
  imports: [],
  templateUrl: './patientroom-list.component.html',
  styleUrl: './patientroom-list.component.css'
})
export class PatientroomListComponent {
   PageTitle: string = 'Patient Room List';
   patientRoomsCount: any;
}
