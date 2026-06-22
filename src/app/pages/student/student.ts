import { Component } from '@angular/core';

@Component({
  selector: 'app-student',
  imports: [],
  templateUrl: './student.html',
  styleUrl: './student.css',
})
export class Student {
 
  selectedStudents = "All"

  students = [
    {
      id: 1,
      name: 'Ahmed Ali',
      grade: 95,
      department: 'Frontend',
    },
    {
      id: 2,
      name: 'Sara Mohamed',
      grade: 45,
      department: 'Backend',
    },
    {
      id: 3,
      name: 'Omar Khaled',
      grade: 78,
      department: 'Frontend',
    },
    {
      id: 4,
      name: 'Mona Ahmed',
      grade: 30,
      department: 'UI/UX',
    },
    {
      id: 5,
      name: 'Youssef Adel',
      grade: 88,
      department: 'Backend',
    },
    {
      id: 6,
      name: 'Nada Samy',
      grade: 67,
      department: 'UI/UX',
    },
  ];

 
  getPassedStudents(){
    return this.students.filter((student)=> student.grade >=50).length;
  }
  getFailedStudents(){
    return this.students.filter((student)=> student.grade < 50).length;
  }
  
  getTopStudent(){
    return this.students.reduce( (highest, current)=>
      current.grade > highest.grade ? current : highest
     )
  }

  changeStatus(status: string){
    this.selectedStudents=status
    console.log(this.selectedStudents);
    
  }
  
}
