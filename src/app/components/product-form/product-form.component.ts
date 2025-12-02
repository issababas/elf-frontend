import { Component } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-product-form',
    templateUrl: './product-form.component.html',
    styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent {
    product = {
        name: '',
        price: null,
        image_url: '',
        category_id: null
    };

    constructor(private apiService: ApiService, private router: Router) { }

    onSubmit() {
        if (this.product.name && this.product.price && this.product.category_id) {
            this.apiService.createProduct(this.product).subscribe(() => {
                alert('Product added successfully!');
                this.router.navigate(['/catalog']);
            }, err => {
                alert('Error adding product: ' + err.error.error);
            });
        }
    }
}
