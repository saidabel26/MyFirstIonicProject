import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  IonApp, IonSplitPane, IonMenu, IonContent, IonList, IonListHeader,
  IonNote, IonMenuToggle, IonItem, IonIcon, IonLabel, IonRouterOutlet, IonRouterLink
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  homeOutline, homeSharp,
  addCircleOutline, addCircleSharp,
  languageOutline, languageSharp,
  gridOutline, gridSharp,
  playCircleOutline, playCircleSharp
} from 'ionicons/icons';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  imports: [
    RouterLink, RouterLinkActive,
    IonApp, IonSplitPane, IonMenu, IonContent, IonList, IonListHeader,
    IonNote, IonMenuToggle, IonItem, IonIcon, IonLabel, IonRouterLink, IonRouterOutlet
  ],
})
export class AppComponent {
  public appPages = [
    { title: 'Página Inicial',             url: '/home',        icon: 'home' },
    { title: 'Sumadora',                   url: '/sumadora',    icon: 'add-circle' },
    { title: 'Traductor de Números',       url: '/traductor',   icon: 'language' },
    { title: 'Tabla de Multiplicar',       url: '/tabla',       icon: 'grid' },
    { title: 'Experiencia Personal',       url: '/experiencia', icon: 'play-circle' },
  ];

  constructor() {
    addIcons({
      homeOutline, homeSharp,
      addCircleOutline, addCircleSharp,
      languageOutline, languageSharp,
      gridOutline, gridSharp,
      playCircleOutline, playCircleSharp,
    });
  }
}
