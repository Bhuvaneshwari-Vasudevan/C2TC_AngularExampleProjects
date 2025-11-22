import { Injectable } from '@angular/core';
import { Employee } from './employee.model';
@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  employee:Employee[]=[
    {eid:1,ename:"Bhuvana",desig:"MD",city:"Chennai"},
    {eid:2,ename:"Anju",desig:"Manager",city:"Goa"},
    {eid:3,ename:"Abi",desig:"Assit.Manager",city:"AHD"},
    {eid:4,ename:"Lashu",desig:"CEO",city:"Chennai"}
  ]

  //Get all employee
  getEmp():Employee[]   
  {
      return this.employee;
  }
}