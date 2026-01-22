import { Component, inject } from "@angular/core";
import { Router, RouterOutlet } from "@angular/router";

@Component ({
    selector: 'app-navigation',
    imports: [],
    template: `
    <div class="Guziki">
        <button (click)="navigateCharacters()">Postacie</button>
        <button (click)="navigateEpisodes()">Odcinki</button>
        <button (click)="navigateLocations()">Lokacje</button>
    </div>
   `,
  styles: []
})

export class Navigation{
    private router = inject(Router)
    navigateCharacters(){
        this.router.navigate(['/list-people']);
    }
    navigateEpisodes(){
        this.router.navigate(['/list-episode']);
    }
    navigateLocations(){
        this.router.navigate(['/list-location']);
    }
}
