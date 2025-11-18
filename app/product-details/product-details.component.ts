import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { StaticDataService } from '../Service/static-data.service';
import { Iproduct } from '../models/iproduct';
@Component({
  selector: 'app-product-details',
  standalone: true,
  providers:[StaticDataService],
  imports: [],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent implements OnInit {
  
  ExteractedID:number;
  Prd:Iproduct|null = null;
  constructor(private activeRoute:ActivatedRoute, private staticdata:StaticDataService){this. ExteractedID=0;}
  RecieveID(){
    this.ExteractedID =Number( this.activeRoute.snapshot.paramMap.get('ID'))
  } GetPrd(){
    this.Prd =  this.staticdata.getPrdByID(this.ExteractedID)
  }
  ngOnInit(): void {
  this. RecieveID()
  this.GetPrd()
 }

}
