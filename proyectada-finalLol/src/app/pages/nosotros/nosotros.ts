import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-nosotros',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './nosotros.html',
  styleUrls: ['./nosotros.css']
})
export class Nosotros {
  sedeCentral = {
    nombre: 'Home of FIFA',
    direccion: 'FIFA-Strasse 20',
    ciudad: 'Zürich',
    pais: 'Suiza 🇨🇭',
    email: 'contact@fifa.org'
  };

  valores = [
    { icono: '⚽', titulo: 'Misión', texto: 'Promover el fútbol a nivel global, asegurando que el deporte llegue a todos los rincones del mundo.' },
    {icono: '🛡️',titulo: 'Visión',texto: 'Proteger la integridad del juego, garantizando competiciones justas, transparentes y accesibles para todos.'},
    {icono: '🌍',titulo: 'Valores',texto: 'Inclusión, respeto y desarrollo del talento, impulsando el crecimiento del fútbol base en cada federación.'}
  ];

  oficinas = [
    { nombre: 'FIFA Americas Office', direccion: '600 Brickell Avenue, Miami, Florida,', email: 'contact@fifa.org', imagen: '/fifaMIAMI.webp' },
    { nombre: 'FIFA Headquarters', direccion: 'FIFA-Strasse 20, 8044 Zürich, Suiza', email: 'contact@fifa.org', imagen: '/sedeFIFAsuiza.jpg' },
    { nombre: 'Asian Football Confederation', direccion: 'Kuala Lumpur, Malasia', email: 'contact@fifa.org', imagen: '/sedeFIFAasia.jpg' },
    { nombre: 'Confederation of African Football', direccion: 'Johannesburgo, Sudáfrica', email: 'contact@fifa.org', imagen: '/sedeFIFAafrica.jpg' }
  ];

  temasAyuda = [
    { titulo: 'Sitio de ayuda', texto: 'Visita nuestro sitio de ayuda para resolver tus dudas sobre torneos, reglas y competiciones.' },
    { titulo: 'Comunidad', texto: 'Únete a la comunidad de aficionados y comparte tu pasión por el fútbol.' },
    { titulo: 'Comunícate con nosotros', texto: 'Contacta a nuestro equipo de atención si no encuentras respuesta en el sitio de ayuda.' }
  ];
}