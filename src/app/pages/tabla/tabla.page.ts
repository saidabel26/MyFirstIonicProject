import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonHeader, IonToolbar, IonButtons, IonMenuButton,
  IonTitle, IonContent, IonInput, IonButton, IonItem,
  IonList, IonLabel
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-tabla',
  templateUrl: './tabla.page.html',
  styleUrls: ['./tabla.page.scss'],
  imports: [
    FormsModule,
    IonHeader, IonToolbar, IonButtons, IonMenuButton,
    IonTitle, IonContent, IonInput, IonButton, IonItem,
    IonList, IonLabel
  ],
})
export class TablaPage {
  numero: number | null = null;
  filas: { multiplicador: number; resultado: number }[] = [];
  generado = false;

  generar() {
    if (this.numero === null || this.numero === undefined) return;
    const n = Math.floor(Number(this.numero));
    this.filas = [];
    for (let i = 1; i <= 13; i++) {
      this.filas.push({ multiplicador: i, resultado: n * i });
    }
    this.generado = true;
  }

  limpiar() {
    this.numero = null;
    this.filas = [];
    this.generado = false;
  }
}
