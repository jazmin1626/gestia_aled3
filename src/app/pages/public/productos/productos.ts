import { Component } from '@angular/core';

declare const bootstrap: any;

@Component({
  selector: 'app-productos',
  imports: [],
  templateUrl: './productos.html',
  styleUrl: './productos.scss',
})

export class Productos {

  /* =========================================
     CATEGORIES
  ========================================= */
  readonly categories: string[] = [
    'Todos',
    'Tortas',
    'Catering',
    'Box Dulce'
  ];

  /* =========================================
     PRODUCTS
  ========================================= */
  readonly productos = [

    /* TORTAS */
    {
      nombre: 'Cheesecake Frutal',
      descripcion: 'Cheesecake con frutos rojos',
      precio: '22000',
      categoria: 'Tortas',
      imagen: 'products/cheesecake.jpg'
    },
    {
      nombre: 'Torta Oreo',
      descripcion: 'Torta con crema y galletitas Oreo',
      precio: '25000',
      categoria: 'Tortas',
      imagen: 'products/torta-oreo.jpg'
    },
    {
      nombre: 'Red Velvet',
      descripcion: 'Torta clásica Red Velvet con frosting',
      precio: '27000',
      categoria: 'Tortas',
      imagen: 'products/red-velvet.jpg'
    },

    /* CATERING */
    {
      nombre: 'Catering Ejecutivo',
      descripcion: 'Mini sandwiches, bocados y bebidas',
      precio: '85000',
      categoria: 'Catering',
      imagen: 'products/catering-ejecutivo.jpg'
    },
    {
      nombre: 'Coffee Break',
      descripcion: 'Servicio de café y pastelería',
      precio: '60000',
      categoria: 'Catering',
      imagen: 'products/coffee-break.jpg'
    },
    {
      nombre: 'Catering Premium',
      descripcion: 'Mesa dulce y salada para eventos',
      precio: '120000',
      categoria: 'Catering',
      imagen: 'products/catering-premium.jpg'
    },

    /* BOX DULCE */
    {
      nombre: 'Box Desayuno',
      descripcion: 'Desayuno completo con medialunas y café',
      precio: '18000',
      categoria: 'Box Dulce',
      imagen: 'products/box-desayuno.jpg'
    },
    {
      nombre: 'Box Cumpleaños',
      descripcion: 'Caja dulce con mini torta y golosinas',
      precio: '24000',
      categoria: 'Box Dulce',
      imagen: 'products/box-cumple.jpg'
    },
    {
      nombre: 'Box Merienda',
      descripcion: 'Cookies, brownies y alfajores artesanales',
      precio: '20000',
      categoria: 'Box Dulce',
      imagen: 'products/box-merienda.jpg'
    }
  ];

  /* =========================================
     FILTER
  ========================================= */
  selectedCategory: string = 'Todos';
  selectCategory(category: string): void {
    this.selectedCategory = category;
  }

  get filteredProductos() {

    return this.selectedCategory === 'Todos'
      ? this.productos
      : this.productos.filter(
          producto => producto.categoria === this.selectedCategory
        );

  }

  /* =========================================
     SECTIONS
  ========================================= */
  private readonly sections: string[] = [
    'producto-header',
    'filters',
    'products-grid',
  ];

  /* =========================================
     TOAST
  ========================================= */
  agregarAlCarrito(): void {

    const toastElement = document.getElementById('carritoToast');
    if (!toastElement) return;
    const toast = new bootstrap.Toast(toastElement);
    toast.show();

  }

}