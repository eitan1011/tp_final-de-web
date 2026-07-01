import { Component } from '@angular/core';
import { producto } from '../../models/producto/producto';
import { ProductoCardComponent } from '../../components/producto-card/producto-card';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [ProductoCardComponent],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class ProductosComponent {

  productos: producto[] = [
    {
      id: 1,
      nombre: 'Camiseta Blanca con la Mascota de Estados Unidos del Mundial 2026 - Unisex',
      precio: 32.00,
      descripcion: 'Camiseta oficial FIFA',
      imagen: 'camisetaAMERICANA.avif',
      disponible: false
    },
    {
      id: 2,
      nombre: 'Argentina 2024 Messi Home Jersey - Mens',
      precio: 32.00,
      descripcion: 'Camiseta oficial FIFA',
      imagen: 'fifa2.2.avif',
      disponible: true
    },
    {
      id: 3,
      nombre: 'Camiseta Blanca con la Mascota de Canadá del Mundial 2026 - Unisex',
      precio: 32.00,
      descripcion: 'Camiseta oficial FIFA',
      imagen: 'FIFA3.avif',
      disponible: false
    },
    {
      id: 4,
      nombre: 'Pantalones de chándal Oro de México , hombre',
      precio: 90.00,
      descripcion: 'Pantalones de chándal oficiales FIFA',
      imagen: 'FIFA4.1.avif',
      disponible: true
    },
    {
      id: 5,
      nombre: 'Pantalones de chándal Beckenbauer de la selección sueca , hombre',
      precio: 90.00,
      descripcion: 'Pantalones de chándal oficiales FIFA',
      imagen: 'FIFA5.avif',
      disponible: true
    },
    {
      id: 6,
      nombre: 'Pantalones de uniforme 50.º aniversario de la selección argentina , hombre',
      precio: 85.00,
      descripcion: 'Pantalones de uniforme oficiales FIFA',
      imagen: 'FIFA6.avif',
      disponible: true
    },
    {
      id: 7,
      nombre: 'Camiseta legado de Brasil (unisex)',
      precio: 85.00,
      descripcion: 'Camiseta legado oficiales FIFA',
      imagen: 'fifa7.avif',
      disponible: true
    },
    {
      id: 8,
      nombre: 'Camiseta 125.º aniversario de Alemania , hombre',
      precio: 85.00,
      descripcion: 'Camiseta deportiva oficial FIFA',
      imagen: 'FIFA8.avif',
      disponible: true
    }
  ];

    realizarCompras: boolean = true;

   realizarCompra(): void {
    this.realizarCompras = !this.realizarCompras;
  }

  onCompra(producto: producto): void {
  alert(producto.nombre + ' agregado al carrito');
}

}