import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { InterpolationDemo } from './components/interpolation-demo/interpolation-demo';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, InterpolationDemo],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-databinding-praktikum');
}
