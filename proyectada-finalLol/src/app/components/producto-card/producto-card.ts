import { Component, Input, Output, EventEmitter } from '@angular/core';
import { producto } from '../../models/producto/producto';

@Component({
  selector: 'app-producto-card',
  standalone: true,
  imports: [],
  templateUrl: './producto-card.html',
  styleUrl: './producto-card.css'
})
export class ProductoCardComponent {

  @Input() producto!: producto;

  @Output() comprar = new EventEmitter<producto>();

  realizarCompras = false;
  productoNoDisponible = false;

  realizarCompra(): void {

    if (!this.producto.disponible) {
      this.productoNoDisponible = true;
      alert('¡No hay stock!');
      return;
    }

    this.realizarCompras = true;
    this.comprar.emit(this.producto);
  }

}