import { Routes } from '@angular/router';
import {Home} from './pages/home/home'
import { Student } from './pages/student/student';


export const routes: Routes = [
  {
    path:"",
    component: Home,
    title: "Home Page"
  },
   {
    path:"students",
    component: Student,
    title: "students Page"
  },
];
