import { Routes } from '@angular/router';
import { BodyComponent } from './body/body.component';
import { MasterProductComponent } from './master-product/master-product.component';
import { ProductDetailsComponent } from './product-details/product-details.component';
import { ErrorComponent } from './error/error.component';
import { ShoppingComponent } from './shopping/shopping.component';
import { TemplateDerivenFormComponent } from './forms/template-deriven-form/template-deriven-form.component';
import { ReactiveFormComponent } from './forms/template-deriven-form/reactive-form/reactive-form.component';

export const routes: Routes = [
    {path:'',redirectTo:"home",pathMatch:'full'},
    {path:"home",component:BodyComponent},
    {path:"products",component:MasterProductComponent },
    {path:"products/:ID" , component:ProductDetailsComponent},
    {path:'shop',component:ShoppingComponent},
    {path:"add",component:TemplateDerivenFormComponent},
    {path:"adduser",component:ReactiveFormComponent},
    {path:"post",component:ReactiveFormComponent},
    { path: "error", component: ErrorComponent },
    { path: "**", redirectTo: "error" } 

]; 
