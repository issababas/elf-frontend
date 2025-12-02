import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';

@Component({
    selector: 'app-order-form',
    templateUrl: './order-form.component.html',
    styleUrls: ['./order-form.component.css']
})
export class OrderFormComponent implements OnInit {
    order = {
        customer_name: '',
        email: '',
        product_id: null,
        quantity: 1
    };
    products: any[] = [];

    constructor(private apiService: ApiService, private router: Router) { }

    ngOnInit(): void {
        this.apiService.getProducts().subscribe(data => {
            this.products = data;
        });
    }

    onSubmit() {
        if (this.order.customer_name && this.order.email && this.order.product_id && this.order.quantity) {
            this.apiService.createOrder(this.order).subscribe(() => {
                alert('Order placed successfully!');
                this.router.navigate(['/']);
            }, err => {
                alert('Error placing order: ' + err.error.error);
            });
        }
    }
}
