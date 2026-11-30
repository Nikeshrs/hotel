import { Routes } from '@angular/router';
import { Hotelregform } from './features/hotel/hotelregform/hotelregform';
import { Hoteldashboard } from './features/hotel/hoteldashboard/hoteldashboard';
import { Hotellogin } from './features/hotel/hotellogin/hotellogin';
import { Authlayout } from './layout/authlayout/authlayout';
import { Mainlayout } from './layout/mainlayout/mainlayout';

export const routes: Routes = [
    {path:'',redirectTo:'login',pathMatch:'full'},
    {path:'',component:Authlayout,
        children:[{path:"login",component:Hotellogin}],
    },
    {
        path:'',
        component:Mainlayout,
        children:[
            {path:"form",component:Hotelregform},
    {path:"form/:id",component:Hotelregform},
    {path:"dashboard",component:Hoteldashboard}

        ]
    }
    
];
