import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Hotelservice } from '../../hotelservice';
import { Router } from '@angular/router';
import { ToastrService } from '@openng/ngx-toastr';
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-hotellogin',
  styleUrl: './hotellogin.css',
  templateUrl: './hotellogin.html',
})
export class Hotellogin {
  form:FormGroup=new FormGroup({})
  constructor(private builder:FormBuilder,private service:Hotelservice,private router:Router,private toastr:ToastrService){
    
  this.form=this.builder.group({
    name:['Brook'],
    email:['zoro@gmail.com']
  });

  }
   onLogin(){
    if(this.form.valid){
      this.service.login(this.form.value).subscribe({
        next:(response)=>{
          const token=(response as any)?.token;
          sessionStorage.setItem('token',token);
          console.log('Login Successfully');
          this.router.navigate(['/dashboard']);
          
        },
        error:()=>{
          console.log('Error occured while login')
        },
        complete:()=>{
          this.toastr.success('Login Successfully');
        }
      })
    }
  }

}
