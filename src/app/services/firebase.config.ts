import { Injectable } from '@angular/core';
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { Producto } from '../models/producto';
import { db } from '../app.config';

@Injectable({
  providedIn: 'root'
})
export class ProductoFirebaseService {

  private ref = collection(db, 'productos');

  async getProductos(): Promise<Producto[]> {
    const snapshot = await getDocs(this.ref);
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Producto));
  }

  agregarProducto(producto: Producto) {
    return addDoc(this.ref, producto);
  }

  eliminarProducto(id: string) {
    const docRef = doc(db, 'productos', id);
    return deleteDoc(docRef);
  }

  actualizarProducto(producto: Producto) {
    const docRef = doc(db, 'productos', producto.id!);
    return updateDoc(docRef, {
      nombre: producto.nombre,
      precio: producto.precio,
      stock: producto.stock,
      categoria: producto.categoria
    });
  }
}
