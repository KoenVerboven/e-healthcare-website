import { SidebarCategoryItem } from '../models/SidebarCategoryItem.models';
import {SidebarItem} from '../models/SidebarItem.model';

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


export const  sidebarCategoryItems: SidebarCategoryItem[] = [
    {
      id:1,
      title :'Hospital Management',
      visible:true,
      children: [
        {
          id:1,
          title :'Hospitals',
          itemCount:0,
          routerLink:'hospitals',
          icon:'bi bi-hospital',
          visible:true
       },
       {
          id:2,
          title :'Departments',
          itemCount:0,
          routerLink:'departments',
          icon:'bi bi-hospital',
          visible:true
       },
        {
          id:3,
          title :'Dashboard',
          itemCount:0,
          routerLink:'dashboard',
          icon:'bi bi-hospital',
          visible:true
       },
       {
          id:4,
          title :'PatientRooms',
          itemCount:0,
          routerLink:'patient-rooms',
          icon:'bi bi-hospital',
          visible:true
       },
      ]
    },
    {
      id:2,
      title :'Personnel',
      visible:true,
      children: [
        {
          id:1,
          title :'Doctors',
          itemCount:0,
          routerLink:'doctors',
          icon:'bi bi-person',
          visible:true
       },
       {
          id:2,
          title :'Nurses',
          itemCount:0,
          routerLink:'nurses',
          icon:'bi bi-person',
          visible:true
       },
      ]
    },
    
    {
      id:3,
      title :'Patients',
      visible:true,
      children: [
        {
          id:1,
          title :'Patients',
          itemCount:0,
          routerLink:'patients',
          icon:'bi bi-person',
          visible:true
       },
       {
          id:2,
          title :'Appointments',
          itemCount:0,
          routerLink:'appointments',
          icon:'bi bi-calendar2-check',
          visible:true
       },
      ]
    },
    
    
]
    