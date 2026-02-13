import { Component } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Table } from '../../components/table/table';

@Component({
  selector: 'app-home',
  imports: [MatButtonModule, MatCardModule, MatIconModule,Table],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

}
