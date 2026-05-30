import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonHeader, IonToolbar, IonButtons, IonMenuButton,
  IonTitle, IonContent, IonInput, IonButton, IonItem
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-traductor',
  templateUrl: './traductor.page.html',
  styleUrls: ['./traductor.page.scss'],
  imports: [
    FormsModule,
    IonHeader, IonToolbar, IonButtons, IonMenuButton,
    IonTitle, IonContent, IonInput, IonButton, IonItem
  ],
})
export class TraductorPage {
  numero: number | null = null;
  resultado: string = '';
  traducido = false;
  error = '';

  private unidades = [
    '', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve',
    'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis',
    'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidós',
    'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete',
    'veintiocho', 'veintinueve'
  ];

  private decenas = [
    '', '', '', 'treinta', 'cuarenta', 'cincuenta',
    'sesenta', 'setenta', 'ochenta', 'noventa'
  ];

  traducir() {
    this.error = '';
    this.traducido = false;

    const n = this.numero;

    if (n === null || n === undefined || isNaN(Number(n))) {
      this.error = 'Por favor, ingresa un número válido.';
      return;
    }

    const num = Math.floor(Number(n));

    if (num < 1 || num > 1000) {
      this.error = 'El número debe estar entre 1 y 1000.';
      return;
    }

    this.resultado = this.convertir(num);
    this.resultado = this.resultado.charAt(0).toUpperCase() + this.resultado.slice(1);
    this.traducido = true;
  }

  private convertir(n: number): string {
    if (n === 1000) return 'mil';

    if (n < 30) {
      return this.unidades[n];
    }

    if (n < 100) {
      const decena = Math.floor(n / 10);
      const unidad = n % 10;
      if (unidad === 0) {
        return this.decenas[decena];
      }
      return this.decenas[decena] + ' y ' + this.unidades[unidad];
    }

    if (n < 1000) {
      const centena = Math.floor(n / 100);
      const resto = n % 100;

      let centenaStr = '';
      if (n === 100) return 'cien';
      if (centena === 1) centenaStr = 'ciento';
      else if (centena === 5) centenaStr = 'quinientos';
      else if (centena === 7) centenaStr = 'setecientos';
      else if (centena === 9) centenaStr = 'novecientos';
      else centenaStr = this.unidades[centena] + 'cientos';

      if (resto === 0) return centenaStr;
      return centenaStr + ' ' + this.convertir(resto);
    }

    return '';
  }

  limpiar() {
    this.numero = null;
    this.resultado = '';
    this.traducido = false;
    this.error = '';
  }
}
