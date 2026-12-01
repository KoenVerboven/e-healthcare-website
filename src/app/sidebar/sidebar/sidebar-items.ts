import {SidebarItem} from '../sidebar/SidebarItem.model';

  export const  sidebarItems: SidebarItem[] = [
    {
      id:1,
      title :'Dashboard',
      itemCount:0,
      routerLink:'dashboard',
      icon:'bi bi-person',
      visible:true
    },
    {
      id:2,
      title :'Hospitals',
      itemCount:0,
      routerLink:'hospitals',
      icon:'bi bi-hospital',
      visible:true
    },
    {
      id:3,
      title :'Doctors',
      itemCount:0,
      routerLink:'doctors',
      icon:'bi bi-person',
      visible:true
    },
    {
      id:4,
      title :'Patients',
      itemCount:0,
      routerLink:'patients',
      icon:'bi bi-person',
      visible:true
    },
    {
      id:5,
      title :'Appointments',
      itemCount:0,
      routerLink:'appointments',
      icon:'bi bi-calendar2-check',
      visible:true
    }
    
]