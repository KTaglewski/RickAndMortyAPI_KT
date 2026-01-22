import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { listPeople } from "./Lists/listPeople";
import { Navigation } from "./navigation";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navigation],
  template: `
  <h1>Rick and morty API</h1>
  <h2>Kamil Taglewski</h2>
  <app-navigation/>
  <router-outlet/>
  `,
  styleUrl: './app.scss'
})
export class App {
  
}
