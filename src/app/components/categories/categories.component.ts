import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';

@Component({
    selector: 'app-categories',
    templateUrl: './categories.component.html',
    styleUrls: ['./categories.component.css']
})
export class CategoriesComponent implements OnInit {
    categories: any[] = [];

    constructor(private apiService: ApiService) { }

    ngOnInit(): void {
        this.apiService.getCategories().subscribe(data => {
            this.categories = data;
        });
    }
}
