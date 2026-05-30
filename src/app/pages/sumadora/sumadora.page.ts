import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonHeader, IonToolbar, IonButtons, IonMenuButton,
  IonTitle, IonContent, IonInput, IonButton, IonItem
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-sumadora',
  templateUrl: './sumadora.page.html',
  styleUrls: ['./sumadora.page.scss'],
  imports: [
    FormsModule,
    IonHeader, IonToolbar, IonButtons, IonMenuButton,
    IonTitle, IonContent, IonInput, IonButton, IonItem
  ],
})
export class SumadoraPage {
  numero1: number | null = null;
  numero2: number | null = null;
  resultado: number | null = null;
  calculado = false;

  sumar() {
    const n1 = this.numero1 ?? 0;
    const n2 = this.numero2 ?? 0;
    this.resultado = n1 + n2;
    this.calculado = true;
  }

  limpiar() {
    this.numero1 = null;
    this.numero2 = null;
    this.resultado = null;
    this.calculado = false;
  }
}
