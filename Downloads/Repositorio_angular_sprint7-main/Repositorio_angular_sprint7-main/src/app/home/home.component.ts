// ARQUIVO COMPLETO E CORRIGIDO para: src/app/components/home/home.component.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// 1. IMPORTE O ROUTERLINK AQUI
import { RouterLink } from '@angular/router';

// Importe o MenuComponent para que o <app-menu> funcione
import { MenuComponent } from '../menu/menu.component';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    MenuComponent,
    RouterLink // <-- 2. ADICIONE O ROUTERLINK AQUI
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

}