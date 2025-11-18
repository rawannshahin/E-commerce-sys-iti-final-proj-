import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StaticDataService } from '../../Service/static-data.service';
import { Iproduct } from '../../models/iproduct';
import { JsonPipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-template-deriven-form',
  standalone: true,
  imports: [FormsModule,JsonPipe],
  templateUrl: './template-deriven-form.component.html',
  styleUrl: './template-deriven-form.component.css'
})
export class TemplateDerivenFormComponent {
  newPrd:Iproduct={ }as Iproduct
  constructor( private staticdata:StaticDataService, private router:Router){}
  addproduct(){
    this.staticdata.addPrd(this.newPrd)
    this.router.navigateByUrl("/products")
      
  }
  

}
