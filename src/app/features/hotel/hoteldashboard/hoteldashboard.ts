import { Component, OnInit, signal } from '@angular/core';
import { Hotelservice } from '../../hotelservice';
import { JsonPipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-hoteldashboard',
  styleUrl: './hoteldashboard.css',
  templateUrl: './hoteldashboard.html',
})
export class Hoteldashboard implements OnInit {
  constructor(private service:Hotelservice,private router:Router){}
  data=signal<any[]>([]);

  ngOnInit(): void {
    this.service.getAllData().subscribe({
      next:(data)=>{
        this.data.set(data as any[]);
        console.log('All records are ready to fetch')
      },
      error:()=>{
        console.log('Error occured while Fetching all records')
      },
      complete:()=>{
        console.log('All records fetched successfully')
      }
    })
  }
  remove(id:number){
    
    this.service.delete(id).subscribe({
      next:()=>{
        this.ngOnInit();
        console.log('Record is ready to delete')
      },
      error:()=>{
        console.log('Error occured while deleting the record')
      },
      complete:()=>{
        console.log('Record deleted successfully')
      }
    })
  }
  edit(id:number){
    this.router.navigate(['/form',id])
  }
  

}
