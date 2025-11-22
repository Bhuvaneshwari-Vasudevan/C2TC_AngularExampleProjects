import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DatePipe, DecimalPipe, CurrencyPipe, CommonModule } from '@angular/common'; // Import the built-in pipes
import { EmployeeDesignationPipe } from './employee-designation.pipe';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,EmployeeDesignationPipe,DatePipe, DecimalPipe, CurrencyPipe,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  currentDate: Date = new Date();
  amount: number = 1234.567;
  price: number = 99.99;

  // Define an employee table
  employees = [
    { eno: 1, ename: 'Bhuvana', designation: 'developer' },
    { eno: 2, ename: 'Anju', designation: 'designer' },
    { eno: 3, ename: 'Abi', designation: 'manager' }
  ];
}