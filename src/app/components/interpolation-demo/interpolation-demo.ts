import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-interpolation-demo',
  imports: [CommonModule],
  templateUrl: './interpolation-demo.html',
  styleUrls: ['./interpolation-demo.css'],
})
export class InterpolationDemo {
  // basic properties
  title ='Praktikum Interpolar';
  description = 'Praktikum Interpolation';
  

  //number
  price = 150000;
  quantity = 5;

  //boolean
  isAvailable = true;
  isDiscount = false;

  //array
  colors = ['Red', 'Yellow', 'Blue', 'Green'];

  //object
  product = {
    name: 'Laptop Asus',
    category: 'Electronics',
    price: 15000000,
    stock: 15
  };

  user = {
    firstName: 'Budi',
    lastName: 'Santoso',
    email: 'budi.santoso@gmail.com',
    age: 19
  };

  today = new Date();
  Math = Math;

  //method yang mengembalikan nilai
  getFullName(): string {
    return `${this.user.firstName} ${this.user.lastName}`;
  }

  getTotalPrice(): number {
    return this.price * this.quantity;
  }

  getDiscountPrice(): number {
    return this.product.price * 0.9;
  }

  getGreeting(): string {
    const hour = new Date().getHours();
    if (hour < 12) {
      return 'Selamat Pagi!';
    } else if (hour < 18) {
      return 'Selamat Siang!';
    } else {
      return 'Selamat Malam!';
    }
  }

  // expression helper
  formatCurrency(amount: number): string {
    return 'Rp ' + amount.toLocaleString('id-ID');
  }
}
