import { Component, signal, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Producto } from '../../models/producto';
import { ProductoFirebaseService } from '../../services/firebase.config';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './formulario.html'
})
export class FormularioComponent implements OnInit {

  productos = signal<Producto[]>([]);
  productoForm: FormGroup;
  editando: boolean = false;
  idEditando: string = '';

  constructor(
    private fb: FormBuilder,
    private ProductoService: ProductoFirebaseService
  ) {
    this.productoForm = this.fb.group({
      nombre: ['', Validators.required],
      precio: [0, Validators.required],
      stock: [0, Validators.required],
      categoria: ['', Validators.required]
    });
  }

  async ngOnInit() {
    const data = await this.ProductoService.getProductos();
    this.productos.set(data);
  }

  async guardar() {
    if (this.productoForm.invalid) return;

    if (this.editando) {
      await this.ProductoService.actualizarProducto({
        id: this.idEditando,
        ...this.productoForm.value
      });
      this.editando = false;
    } else {
      await this.ProductoService.agregarProducto(this.productoForm.value);
    }

    this.productoForm.reset();
    this.ngOnInit(); // recargar lista
  }

  editar(producto: Producto) {
    this.editando = true;
    this.idEditando = producto.id!;
    this.productoForm.patchValue(producto);
  }

  async eliminar(id: string) {
    await this.ProductoService.eliminarProducto(id);
    this.ngOnInit();
  }
}
