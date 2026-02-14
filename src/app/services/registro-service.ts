import { Injectable } from '@angular/core';
import { Producto } from '../models/producto';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  private productos: Producto[] = [];

  getProductos(): Observable<Producto[]> {
    return of(this.productos);
  }

  agregarProducto(producto: Producto) {
    producto.id = Date.now().toString();
    this.productos.push(producto);
  }

  actualizarProducto(productoEditado: Producto) {
    this.productos = this.productos.map(p =>
      p.id === productoEditado.id ? productoEditado : p
    );
  }

  eliminarProducto(id: string) {
    this.productos = this.productos.filter(p => p.id !== id);
  }
}
