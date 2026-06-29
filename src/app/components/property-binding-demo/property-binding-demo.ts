import { Component } from '@angular/core';

@Component({
  selector: 'app-property-binding-demo',
  imports: [],
  templateUrl: './property-binding-demo.html',
  styleUrl: './property-binding-demo.css',
  standalone: true
})
export class PropertyBindingDemo {
  // input properties
  inputValue = 'Default Text';
  placeholderText = 'Masukkan Nama Anda . . .';
  maxlength = 50;
  isReadonly = false;
  colspan = 2;
  dataId = 'input-123';
  ariaLabel = 'Main Navigator';

  // button properties
  buttonText = 'Klik Saya';
  isButtonDisabled = false;
  buttonColor = '#0288D1';

  //image properties
  imageUrl = 'https://via.placeholder.com/300x200';
  imageAlt = 'Placeholder Image';
  imageWidth = 300;
  imageHeight = 200;

  //link properties
  websiteUrl = 'https://angular.io';
  websiteTitle = 'Angular Official Website';
  isExternal = true;

  //Style properties
  textColor = '#D32F2F';
  backgroundColor = '#ffebee';
  fontSize = 18;
  fontweight = 'bold';
  padding = '15px';

  //class binding
  isActive = true;
  isHighlighted = false;
  hasError = false;

  //multiple classes
  className = 'box primary large';

  //Dynamic styles
  boxWidth = 200;
  boxHeight = 150;
  boxBgColor = '#e1f5fe';

  //methods
  toggleDisable(): void {
    this.isButtonDisabled = !this.isButtonDisabled;
  }

  toggleReadonly(): void {
    this.isReadonly = !this.isReadonly;
  }

  changeImage(): void {
    this.imageUrl = 'https://via.placeholder.com/300x200/ff5722/ffffff';
  }

  increaseFontSize(): void {
    this.fontSize += 2;
    this.boxWidth += 20;
    this.boxHeight += 20;
  }

  decreaseSize(): void {
    if (this.fontSize > 10) this.fontSize -= 2;
    if (this.boxWidth > 100) this.boxWidth -= 20;
    if (this.boxHeight > 100) this.boxHeight -= 20;
  }

  toggleActive(): void {
    this.isActive = !this.isActive;
  }

  toggleHighlight(): void {
    this.isHighlighted = !this.isHighlighted;
  }
}
