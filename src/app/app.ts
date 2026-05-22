import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Producto } from './components/producto/producto';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Producto],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('eje-12-aipg');
}
