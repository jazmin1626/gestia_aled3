import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type EstadoPedido =
  | 'Aceptado'
  | 'Rechazado'
  | 'Pendiente'
  | 'Listo'
  | 'En Preparación'
  | 'Entregado';

interface PedidoItem {
  nombre: string;
  cantidad: number;
  precio: number;
}

interface Pedido {
  id: number;
  fecha: string;
  estado: EstadoPedido;
  total: number;
  productos: PedidoItem[];
}

@Component({
  selector: 'app-pedidos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pedidos.html',
  styleUrl: './pedidos.scss',
})
export class Pedidos {

  busqueda = '';

  pedidos: Pedido[] = [
    {
      id: 1001,
      fecha: '08/06/2026',
      estado: 'En Preparación',
      total: 45000,
      productos: [
        {
          nombre: 'Box Cumpleaños',
          cantidad: 1,
          precio: 45000
        }
      ]
    },
    {
      id: 1002,
      fecha: '06/06/2026',
      estado: 'Entregado',
      total: 120000,
      productos: [
        {
          nombre: 'Coffee Break',
          cantidad: 2,
          precio: 60000
        }
      ]
    },
    {
      id: 1003,
      fecha: '04/06/2026',
      estado: 'Aceptado',
      total: 78000,
      productos: [
        {
          nombre: 'Torta Oreo',
          cantidad: 2,
          precio: 39000
        }
      ]
    },
    {
      id: 1004,
      fecha: '02/06/2026',
      estado: 'Pendiente',
      total: 32000,
      productos: [
        {
          nombre: 'Desayuno Premium',
          cantidad: 1,
          precio: 32000
        }
      ]
    }
  ];

  get pedidosFiltrados(): Pedido[] {

    return this.pedidos.filter((pedido) =>
      pedido.id.toString().includes(this.busqueda.trim())
    );

  }

}