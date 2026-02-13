import { Routes } from '@angular/router';
import { AddProduct } from './pages/add-product/add-product';
import { Home } from './pages/home/home';
import { Setting } from './pages/setting/setting';
import { Login } from './pages/login/login';


export const routes: Routes = [
    {
        path: "",
        component: Home,
    },
    {
        path: "add-product",
        component: AddProduct,
    },
    {
        path: "setting",
        component: Setting,
    },
       {
        path: "login",
        component: Login,
    }
   
];
