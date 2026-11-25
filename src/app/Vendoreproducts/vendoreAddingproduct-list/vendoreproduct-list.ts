import { Component } from '@angular/core';
import { AddingNewProducytApis } from '../../vendoreProductServices/addingNewProduct/adding-new-producyt-apis';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-vendoreproduct-list',
  standalone: false,
  styleUrl: './vendoreproduct-list.css',
  templateUrl: './vendoreproduct-list.html',
})
export class VendoreproductList {
  productForm!: FormGroup;
  isSubmitting = false;

  categories: string[] = ['Electronics', 'Clothing', 'Home & Kitchen', 'Books', 'Other'];

  constructor(
    private fb: FormBuilder,
    private productService: AddingNewProducytApis
  ) { }

  ngOnInit(): void {
    this.productForm = this.fb.group({
      product_name: ['', [Validators.required, Validators.minLength(2)]],
      brand_name: ['', Validators.required],
      category: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(15)]],
      bullet_points: this.fb.array([
        this.fb.control('', Validators.required)
      ]),
      product_price: [null, [Validators.required, Validators.min(1)]],
      product_mrp: [null, [Validators.required, Validators.min(1)]],
      product_quantity: [null, [Validators.required, Validators.min(0)]]
    });
  }

  get bulletPoints(): FormArray {
    return this.productForm.get('bullet_points') as FormArray;
  }

  addBulletPoint(): void {
    this.bulletPoints.push(this.fb.control('', Validators.required));
  }

  removeBulletPoint(index: number): void {
    if (this.bulletPoints.length > 1) {
      this.bulletPoints.removeAt(index);
    }
  }

  onSubmit(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    const payload = this.productForm.value;

    this.productService.addingSingleProduct(payload).subscribe({
      next: (res) => {
        this.isSubmitting = false;
        alert('Product added successfully!');
        this.productForm.reset({ category: '' });
        this.bulletPoints.clear();
        this.addBulletPoint();
      },
      error: (err) => {
        this.isSubmitting = false;
        console.error('Failed to add product:', err);
        alert(err.error?.message || 'Error saving product');
      }
    });
  }
}
