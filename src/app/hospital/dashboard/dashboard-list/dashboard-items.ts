import {DashboardItem} from '../models/dashboardItem.model'

  export const  dashboarditems: DashboardItem[] = [
    {
      id:1,
      itemName:'Patients',
      itemCount:0,
      color:'#eb4040ff',
      columnNumber: 1,
      url:'/patients',
      icon:'bi bi-person',
      visible:true
    },
    {
      id:2,
      itemName:'Doctors',
      columnNumber: 2,
      itemCount:0,
      color:'#b235ecff',
      url:'/doctors',
      icon:'bi bi-person',
      visible:true
    },
    {
      id:3,
      itemName:'Free Beds',
      columnNumber: 3,
      itemCount:0,
      color:'rgb(53, 126, 236)',
      url:'/',
      icon:'bi bi-bed',
      visible:true
    },
    {
      id:4,
      itemName:'Free IC Beds',
      columnNumber: 1,
      itemCount:0,
      color:'rgb(25, 63, 121)',
      url:'/',
      icon:'bi bi-clipboard2-pulse',
      visible:true
    },
    {
      id:5,
      itemName:'Nurses',
      columnNumber: 2,
      itemCount:0,
      color:'rgb(86, 201, 124)',
      url:'/',
      icon:'bi bi-person',
      visible:true
    },
    {
      id:6,
      itemName:'Emergency Cases',
      columnNumber: 3,
      itemCount:0,
      color:'rgb(61, 147, 204)',
      url:'/',
      icon:'bi bi-person',
      visible:true
    },
    {
      id:7,
      itemName:'Appointments',
      columnNumber: 1,
      itemCount:0,
      color:'rgb(224, 51, 138)',
      url:'/',
      icon:'bi bi-calendar2-check',
      visible:true
    },
]