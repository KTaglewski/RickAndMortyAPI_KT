import { HttpClient } from "@angular/common/http";
import { Component, inject, OnInit } from "@angular/core";
import { Router, RouterOutlet } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

export interface Character {
    id: number;
    name: string;
    status: string;
    species: string;
    type: string;
    gender: string;
    origin: {
        name: string;
        url: string;
    };
    location: {
        name: string;
        url: string;
    };
    image: string;
    episode: string[];
    url: string;
    created: string;
}

export interface CharacterAPIResponse {
    info: {
        count: number;
        pages: number;
        next: string | null;
        prev: string | null;
    };
    results: Character[];
}

@Component ({
    selector: 'app-people-list',
    imports: [CommonModule, FormsModule],
    template: `
    <div class="Filtry">
        <input (input)="Search($event)"/>
        <br>
        <button (click) = "fetchCharacters()">Wyszukaj</button>
        <br>
        <h3>Filtry:</h3>
            <Label><input type="radio" id="name" name="Filter" value="name" [(ngModel)]="selectedFiltr" checked >Name</Label>
            <Label><input type="radio" id="status" name="Filter" value="status" [(ngModel)]="selectedFiltr">Status</Label>
            <Label><input type="radio" id="species" name="Filter" value="species" [(ngModel)]="selectedFiltr">Species</Label>
            <Label><input type="radio" id="type" name="Filter" value="type" [(ngModel)]="selectedFiltr">Type</Label>
            <Label><input type="radio" id="gender" name="Filter" value="gender" [(ngModel)]="selectedFiltr">Gender</Label>
        <br>
    </div>
    <div class="Guziki">
        <label>{{this.page}}/{{this.maxPage}}</label>
        <br>
        <button (click) = "fetchFirst()">First</button>
        <button (click) = "fetchPrev()"><</button>
        <button (click) = "fetchNext()">></button>
        <button (click) = "fetchLast()">Last</button>
    </div>
    <div>
        <div *ngFor="let character of characters">
            <div class="Data">
                <img [src]="character.image" [alt]="character.name">
                <p>Name: {{ character.name }}<br>
                Status: {{ character.status }}<br>
                Species: {{ character.species }}<br>
                Type: {{character.type}}<br>
                Gender: {{ character.gender }}</p>      
            </div>
        </div>
    </div>
    `,
    styles: [],
})

export class listPeople implements OnInit{
    private router = inject(Router);
    httpClient = inject(HttpClient);

    characters: Character[] =[];
    page: number = 1;

    filtr: string = '';
    selectedFiltr: 'name' | 'status' | 'species' | 'type' | 'gender' = 'name';

    curentUrl = this.router.url;

    maxPage: number = 0;

    fetchCharacters(): void {
  let url = `https://rickandmortyapi.com/api/character/?page=${this.page}`;

  if (this.filtr.trim() !== '') {
    url = `https://rickandmortyapi.com/api/character/?${this.selectedFiltr}=${encodeURIComponent(this.filtr)}`;
  }

  this.httpClient.get<CharacterAPIResponse>(url).subscribe({
    next: (data) => {
      this.characters = data.results;
      this.maxPage = data.info.pages;
    },
    error: (error) => {
      console.error('Błąd wczytywania', error);
      this.characters = [];
    }
  });
}
    ngOnInit(): void {
        this.fetchCharacters();
    }

    fetchNext(): void{
        if(this.page != this.maxPage){
        this.page = this.page + 1;
        this.fetchCharacters();
        }
    }
    fetchPrev(): void{
        if(this.page != 1){
        this.page = this.page - 1;
        this.fetchCharacters();
        }
    }
    fetchFirst(): void{
        this.page = 1;
        this.fetchCharacters();
    }

    fetchLast(): void{
        this.page = this.maxPage;
        this.fetchCharacters();
    }

    refresh(): void{
        this.page = 1;
        this.fetchCharacters();
    }

    Search(event: Event) {
    this.filtr = (event.target as HTMLInputElement).value;
    this.page = 1;
  }

}