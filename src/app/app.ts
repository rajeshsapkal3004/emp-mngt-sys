import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './core/header/header';
import { Sidebar } from './core/sidebar/sidebar';
import { Foote } from './core/foote/foote';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Sidebar, Foote],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('employee-management-system');
}
