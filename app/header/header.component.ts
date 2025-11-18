import { Component,OnInit } from '@angular/core';
import { Router, RouterModule, NavigationEnd } from '@angular/router';
import { NgStyle,NgIf} from '@angular/common';
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule,NgStyle,NgIf],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {
  showNavbar: boolean = true;

  constructor(private router: Router) {}

  ngOnInit() {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        console.log('Current URL:', event.urlAfterRedirects);
        // إخفاء الـ navbar إذا كانت الصفحة الحالية هي صفحة الخطأ
        this.showNavbar = event.urlAfterRedirects !== '/error';
      }
    });
  }
  


}
