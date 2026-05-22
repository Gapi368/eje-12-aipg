import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductoModel } from '../../models-producto/models-producto-module';
import { SerivicesProducto } from '../../serivices-producto';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-producto',
  imports: [FormsModule],
  templateUrl: './producto.html',
  styleUrl: './producto.css',
})
export class Producto implements OnInit {
  productos: ProductoModel[] = [];

  producto: ProductoModel = {
    id: 0,
    nombre: '',
    precio: 0,
    categoria: 'Bebidas',
  };

  enEdicion = false;

  // Mensajes de error 
  errorNombre = '';
  errorPrecio = '';

  categorias: string[] = [
    'Bebidas',
    'Herramientas',
    'Materiales',
    'Electrónica',
    'Alimentos',
  ];

  constructor(private productoService: SerivicesProducto) { }

  ngOnInit(): void {
    this.listar();
  }

  listar(): void {
    this.productos = this.productoService.findAll();
  }

  validar(): boolean {
    this.errorNombre = '';
    this.errorPrecio = '';
    let valido = true;

    if (this.producto.nombre.trim().length < 3) {
      this.errorNombre = 'El nombre debe tener al menos 3 caracteres.';
      valido = false;
    }
    if (this.producto.precio <= 0) {
      this.errorPrecio = 'El precio debe ser mayor que 0.';
      valido = false;
    }
    return valido;
  }

  guardar(): void {
    if (!this.validar()) return;

    this.productoService.save(this.producto);
    this.limpiar();
    this.listar();
  }

  editar(producto: ProductoModel): void {
    this.producto = { ...producto };
    this.enEdicion = true;
    this.errorNombre = '';
    this.errorPrecio = '';
  }

  eliminar(id: number): void {
    if (confirm('¿Deseas eliminar este producto?')) {
      this.productoService.delete(id);
      this.listar();
    }
  }

  cancelar(): void {
    this.limpiar();
  }

  limpiar(): void {
    this.producto = { id: 0, nombre: '', precio: 0, categoria: 'Bebidas' };
    this.enEdicion = false;
    this.errorNombre = '';
    this.errorPrecio = '';
  }
}

