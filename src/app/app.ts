import { Component, signal } from '@angular/core';

import {MatButtonModule, MatIconButton} from '@angular/material/button';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';

import {MatSidenavModule} from '@angular/material/sidenav';
import {MatListModule} from '@angular/material/list';
import { MatIconModule } from "@angular/material/icon";
import { AddProduct } from './pages/add-product/add-product';




@Component({
  selector: 'app-root',
  imports: [MatButtonModule, RouterLink,RouterOutlet, Header, MatButtonModule, MatSidenavModule, MatListModule, MatIconModule
    
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('admin-dashboard');
}
