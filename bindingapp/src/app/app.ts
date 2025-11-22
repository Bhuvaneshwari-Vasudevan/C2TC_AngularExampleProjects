import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  //interpolation binding varaibles
  studentname:string='Bhuvaneshwari V';
  batchname:string='C76';
  Location:string='Cuddalore';

  //Twoway binding variable
  session:string='Angular';

  //Property binding variables
  onUsernameInput(event:Event):void{
    this.studentname=(event.target as HTMLInputElement).value;
  }

  //Event binding example
  sayhello():void
  {
    alert('Hello '+this.studentname+' Welcome to'+this.batchname+' batch')
  }
}