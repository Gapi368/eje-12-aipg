import { Injectable } from '@angular/core';
import { ProductoModel } from './models-producto/models-producto-module';

@Injectable({
  providedIn: 'root',
})
export class SerivicesProducto {
  private productos: ProductoModel[] = [];
  private idContador = 0;

  constructor() {
    // Datos iniciales
    this.productos = [
      { id: 1, nombre: 'Tornillo 3/8', precio: 5.50, categoria: 'Herramientas' },
      { id: 2, nombre: 'Pinzas Electricista', precio: 120.00, categoria: 'Herramientas' },
      { id: 5, nombre: 'Martillo Trupper', precio: 250.00, categoria: 'Herramientas' },
      { id: 6, nombre: 'Clavos', precio: 30.00, categoria: 'Materiales' },
    ];
    this.idContador = 6;
  }

  findAll(): ProductoModel[] {
    return this.productos;
  }

  findById(id: number): ProductoModel | undefined {
    return this.productos.find((p) => p.id === id);
  }

  save(producto: ProductoModel): void {
    const index = this.productos.findIndex((p) => p.id === producto.id);
    if (index !== -1) {
      // Actualizar existente
      this.productos[index] = { ...producto };
    } else {
      // Nuevo registro
      this.idContador++;
      producto.id = this.idContador;
      this.productos.push({ ...producto });
    }
  }

  delete(id: number): void {
    this.productos = this.productos.filter((p) => p.id !== id);
  }
}
