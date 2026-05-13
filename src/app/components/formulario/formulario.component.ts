import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './formulario.component.html',
  styleUrl: './formulario.component.css'
})
export class FormularioComponent implements OnInit {

  nombre = '';
  libro = '';
  fecha = '';

  solicitudes: any[] = [];

  ngOnInit(): void {

    const datos = localStorage.getItem('solicitudes');

    if(datos){
      this.solicitudes = JSON.parse(datos);
    }

  }

  guardarSolicitud(){

    if(
      this.nombre.trim() === '' ||
      this.libro.trim() === '' ||
      this.fecha.trim() === ''
    ){
      alert('Todos los campos son obligatorios');
      return;
    }

    const nuevaSolicitud = {
      nombre: this.nombre,
      libro: this.libro,
      fecha: this.fecha
    };

    this.solicitudes.push(nuevaSolicitud);

    localStorage.setItem(
      'solicitudes',
      JSON.stringify(this.solicitudes)
    );

    alert('Solicitud registrada');

    this.nombre = '';
    this.libro = '';
    this.fecha = '';

  }

}