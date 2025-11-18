import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductComponent } from '../product/product.component';
import { CalcPipe } from '../pipes/calc.pipe';
import { Icategory } from '../models/icategory';

@Component({
  selector: 'app-master-product',
  standalone: true,
  imports: [FormsModule,ProductComponent,CalcPipe],
  templateUrl: './master-product.component.html',
  styleUrl: './master-product.component.css'
})
export class MasterProductComponent {
  SelectedCatID:number;
  RecivedTotalPrice:number = 0;
  categoryList:Icategory[];
  constructor(){
    this.SelectedCatID = 0;
    this.categoryList = [
      {
        id:1,
        name:"laptop"
      },
      {
        id:2,
        name:"skincare"
      }
    ]
  }  
  RecivedPrice(data:any){
    this.RecivedTotalPrice = data;
  }

}
