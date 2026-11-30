import { JsonPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Hotelservice } from '../../hotelservice';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule,JsonPipe],
  selector: 'app-hotelregform',
  styleUrl: './hotelregform.css',
  templateUrl: './hotelregform.html',
})
export class Hotelregform implements OnInit{
  group:FormGroup=new FormGroup({})
  constructor(private builder:FormBuilder,private service:Hotelservice,private activatedroute:ActivatedRoute){}

  ngOnInit(): void {
    this.group=this.builder.group({
      name:[''],
      address:[''],
      city:[''],
      state:[''],
      zipCode:[''],
      phone:[''],
      email:[''],
      checkInDate:[''],
      checkInTime:[''],
      checkOutDate:[''],
      checkOutTime:[''],
      roomPreference:[''],
      adult:[''],
      children:['']

    }) 
    const id=this.activatedroute.snapshot.paramMap.get('id');
    if(id){
      this.service.getDataUsingId(+id).subscribe({
        next:(record)=>{
          this.group.patchValue(record);
          console.log('Record is ready to patch')
        },
        error:()=>{
          console.log('Error occured while patching the record')
        },
        complete:()=>{
          console.log('Record patched Successfully')
        }
      })
    }
  }
  submit(){
    const id=this.activatedroute.snapshot.paramMap.get('id');
    if(id){
      this.service.update(this.group.value,+id).subscribe({
        next:()=>{
          console.log('Record is ready to update')
        },
        error:()=>{
          console.log('Error occured while Updating the record')
        },
        complete:()=>{
          console.log('Record updated successfully')
        }
      })
    }
    else{
      this.service.insert(this.group.value).subscribe({
      next:()=>{
        console.log('Record is ready to insert')
      },
      error:()=>{
        console.log('Error occured while inserting the record')
      },
      complete:()=>{
        console.log('Record inserted Successfully')
      }
    })
    }
    
  }

}
