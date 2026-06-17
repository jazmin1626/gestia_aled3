import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-servicios',
  imports: [CommonModule, FormsModule],
  templateUrl: './servicios.html',
  styleUrl: './servicios.scss',
})

export class Servicios {

  /* =========================================
     MODAL
  ========================================= */
  servicioSeleccionado: any = null;

  abrirModal(servicio: any): void {
    this.servicioSeleccionado = servicio;
  }

  cerrarModal(): void {
    this.servicioSeleccionado = null;
  }

  /* =========================================
     SERVICES DATA
  ========================================= */
  readonly servicios = [
    {
      icono: 'bi bi-bag-check-fill',
      titulo: 'Gestión de Pedidos',
      descripcion: 'Administrá pedidos en tiempo real desde salón, take away y delivery.',
      detalle: 'Centralizá todos los pedidos en una sola pantalla y agiliza la atención al cliente.',
      caracteristicas: ['Pedidos en vivo','Estados automáticos','Integración con cocina','Historial de ventas'],
      precio: 'Desde $300',
      duracion: 'Implementación inmediata',
    },
    {
      icono: 'bi bi-box-seam-fill',
      titulo: 'Control de Stock',
      descripcion: 'Controlá ingredientes, productos y movimientos de inventario fácilmente.',
      detalle: 'Evitá faltantes y mantené actualizado el stock automáticamente.',
      caracteristicas: ['Stock automático','Alertas de faltantes','Control por categorías','Gestión de proveedores'],
      precio: 'Desde $250',
      duracion: '1 a 2 semanas',
    },
    {
      icono: 'bi bi-credit-card-2-front-fill',
      titulo: 'Facturación y Caja',
      descripcion: 'Gestioná cobros, facturación y cierres de caja desde un solo lugar.',
      detalle: 'Registrá ventas, controlá ingresos y simplificá la administración diaria.',
      caracteristicas: ['Facturación rápida','Control de caja diaria','Métodos de pago','Reportes automáticos'],
      precio: 'Desde $400',
      duracion: '1 semana',
    },
    {
      icono: 'bi bi-people-fill',
      titulo: 'Gestión de Clientes',
      descripcion: 'Guardá datos de clientes y mejorá la atención con historial de compras.',
      detalle: 'Conocé mejor a tus clientes y fidelizalos con promociones personalizadas.',
      caracteristicas: ['Base de clientes','Historial de pedidos','Promociones personalizadas','Fidelización'],
      precio: 'Desde $200',
      duracion: '3 a 5 días',
    },
    {
      icono: 'bi bi-bar-chart-line-fill',
      titulo: 'Reportes y Estadísticas',
      descripcion: 'Visualizá ventas, productos más vendidos y rendimiento del negocio.',
      detalle: 'Tomá decisiones basadas en datos reales y métricas actualizadas.',
      caracteristicas: ['Reportes diarios','Estadísticas de ventas','Productos destacados','Gráficos automáticos'],
      precio: 'Desde $350',
      duracion: '1 semana',
    },
    {
      icono: 'bi bi-scooter',
      titulo: 'Delivery y Take Away',
      descripcion: 'Organizá entregas y retiros con seguimiento de pedidos en tiempo real.',
      detalle: 'Mejorá los tiempos de entrega y mantené informados a tus clientes.',
      caracteristicas: ['Gestión de delivery','Seguimiento de pedidos','Tiempo estimado','Gráficos automáticos'],
      precio: 'Desde $300',
      duracion: '1 semana',
    }
  ];

}