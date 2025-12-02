import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
    selector: 'app-catalog',
    templateUrl: './catalog.component.html',
    styleUrls: ['./catalog.component.css']
})
export class CatalogComponent implements OnInit {
    products: any[] = [];

    constructor(private apiService: ApiService) { }

    ngOnInit(): void {
        this.apiService.getProducts().subscribe(data => {
            this.products = data;
        });
    }
}
