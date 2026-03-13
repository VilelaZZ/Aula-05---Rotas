import { Product } from './../product';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ProductService } from '../product-service';

@Component({
  selector: 'app-product-component',
  standalone: false,
  templateUrl: './product-component.html',
  styleUrl: './product-component.css',
})
export class ProductComponent implements OnInit{


  formGroupProduct: FormGroup;

  products : Product [] = [];

  constructor(private formBuilder: FormBuilder, private productService: ProductService) {

    this.formGroupProduct = formBuilder.group({
      id: [''],
      name: [''],
      description: [''],
      price: ['']
    });
  }
  ngOnInit(): void {
    this.productService.getAllProducts().subscribe(
          {
              next: json => this.products = json
          }
      );
  }
save() {

    this.productService.save(this.formGroupProduct.value).subscribe(
      {
        next: json => {
                        this.products.push(json);
                        this.formGroupProduct.reset();
                      }
      }
    )
    
  }
}
