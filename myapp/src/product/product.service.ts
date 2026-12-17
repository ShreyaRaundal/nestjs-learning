import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductService {
    private products = [
        { id: 1, name: "Mobile", price: 2000 },
        { id: 2, name: "Tablet", price: 3000 },
        { id: 3, name: "Laptop", price: 4000 }

    ];
    getAllProducts() {
        return this.products;
    }

    getProductById(id: number) {
        return this.products.find(product)=>
        product.id === id);
    }

    getProductById(id: number) {
        return this.products.find((this.products)=> this.products.id === id)

    }
}
