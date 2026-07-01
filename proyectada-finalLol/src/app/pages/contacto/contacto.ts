import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contacto.html',
  styleUrls: ['./contacto.css']
})
export class Contacto {
  nombre = '';
  email = '';
  mensaje = '';

  enviar() {
    console.log('Formulario enviado:', {
      nombre: this.nombre,
      email: this.email,
      mensaje: this.mensaje
    });
    alert('correo enviado gracias! igual no te vamos a responder pete');
    this.nombre = '';
    this.email = '';
    this.mensaje = '';
  }
}