import { Component, signal } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { RouterLink } from "@angular/router";
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-contacto',
  imports: [RouterLink, FormsModule],
  templateUrl: './contacto.html',
  styleUrl: './contacto.scss',
})
export class Contacto {
  enviado = signal(false);
  error = signal(false);
  cargando = signal(false);

  constructor(private http: HttpClient) {}

  enviarConsulta(e: Event): void {
    e.preventDefault();
    this.cargando.set(true);
    this.error.set(false);

    const form = e.target as HTMLFormElement;
    const body = {
      name: (form.elements.namedItem('user_name') as HTMLInputElement).value,
      apellido: (form.elements.namedItem('user_apellido') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      asunto: (form.elements.namedItem('asunto') as HTMLInputElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
    };

    this.http.post(
      'https://formspree.io/f/mdavnjbv',
      body,
      { headers: new HttpHeaders({ Accept: 'application/json' }) }
    ).subscribe({
      next: () => {
        this.enviado.set(true);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set(true);
        this.cargando.set(false);
      }
    });
  }
}
