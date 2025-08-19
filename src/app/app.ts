import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './core/header';
import { Footer } from './core/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'news';
}
