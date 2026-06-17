import { Component } from '@angular/core';

interface Pedido {
  id: number;
  producto: string;
  cantidad: number;
  fecha: string;
  estado: string;
  total: number;
  activo: boolean;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class Dashboard {

  pedidos: Pedido[] = [
    {
      id: 1,
      producto: 'Coffee Break',
      cantidad: 2,
      fecha: '2026-06-10',
      estado: 'Pendiente',
      total: 120000,
      activo: true
    },
    {
      id: 2,
      producto: 'Cheesecake Frutal',
      cantidad: 5,
      fecha: '2026-06-10',
      estado: 'En preparación',
      total: 110000,
      activo: true
    },
    {
      id: 3,
      producto: 'Box Merienda',
      cantidad: 1,
      fecha: '2026-06-09',
      estado: 'Entregado',
      total: 20000,
      activo: false
    },
    {
      id: 4,
      producto: 'Red Velvet',
      cantidad: 3,
      fecha: '2026-06-09',
      estado: 'Entregado',
      total: 81000,
      activo: false
    },
    {
      id: 5,
      producto: 'Catering Ejeutivo',
      cantidad: 3,
      fecha: '2026-06-09',
      estado: 'En preparación',
      total: 255000,
      activo: true
    }
  ];

  get totalPedidos(): number {
    return this.pedidos.length;
  }

  get ingresosTotales(): number {
    return this.pedidos.reduce(
      (acc, pedido) => acc + pedido.total,
      0
    );
  }

  get pedidosActivos(): number {
    return this.pedidos.filter(
      pedido => pedido.activo
    ).length;
  }

  get pedidosEntregados(): number {
    return this.pedidos.filter(
      pedido => pedido.estado === 'Entregado'
    ).length;
  }

  get pendientes(): number {
    return this.pedidos.filter(
      pedido => pedido.estado === 'Pendiente'
    ).length;
  }

  get preparando(): number {
    return this.pedidos.filter(
      pedido => pedido.estado === 'En preparación'
    ).length;
  }

  get entregados(): number {
    return this.pedidos.filter(
      pedido => pedido.estado === 'Entregado'
    ).length;
  }

  agregarPedido(): void {

    const nuevoPedido: Pedido = {
      id: this.pedidos.length + 1,
      producto: 'Nuevo producto',
      cantidad: 1,
      fecha: new Date().toISOString().split('T')[0],
      estado: 'Pendiente',
      total: 500,
      activo: true
    };

    this.pedidos.push(nuevoPedido);

  }

}