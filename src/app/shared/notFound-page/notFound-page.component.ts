import { Component, inject, input, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-not-found-page',
  imports: [],
  templateUrl: './notFound-page.component.html',
  styleUrl: './notFound-page.component.css',
})
export class NotFoundPageComponent implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  // Tipo de página: '404' o 'construction'
  type = input<'404' | 'construction'>('404');

  pageType: '404' | 'construction' = '404';

  ngOnInit() {
    // Leer tipo desde route data si existe
    const routeType = this.route.snapshot.data['type'];
    if (routeType) {
      this.pageType = routeType;
    } else {
      this.pageType = this.type();
    }
  }

  onBack() {
    this.router.navigate(['/predict']);
  }
}
