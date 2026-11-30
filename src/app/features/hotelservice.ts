import { HttpClient } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';

@Injectable({
    providedIn:'root'
})
export class Hotelservice {
    constructor(private http:HttpClient){}

    apiUrl='https://localhost:7039/api/Hotel';
    getAllData(){
        return this.http.get(this.apiUrl);
    }
    getDataUsingId(id:number){
        return this.http.get(`${this.apiUrl}/${id}`)
    }
    insert(data:any){
        return this.http.post(this.apiUrl,data)
    }
    update(data:any,id:number){
        return this.http.put(`${this.apiUrl}/${id}`,data)
    }
    delete(id:number){
        return this.http.delete(`${this.apiUrl}/${id}`)
    }
    login(credentials:any){
        return this.http.post(`${this.apiUrl}/login`,credentials);
    }

}
