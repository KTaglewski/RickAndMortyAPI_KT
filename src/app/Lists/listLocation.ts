import { HttpClient } from "@angular/common/http";
import { Component, inject, OnInit } from "@angular/core";
import { Router, RouterOutlet } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

export interface Location {
  id: number;
  name: string;
  type: string;
  dimension: string;
  residents: string[];
  url: string;
  created: string;
}

export interface LocationApiResponse {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  results: Location[];
}

@Component({
  selector: 'app-listLocation',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div>
        <div  class="Filtry">
            <input (input)="Search($event)"/>
            <br>
            <button (click) = "fetchLocations()">Wyszukaj</button>
            <br>
            <Label><input type="radio" id="name" name="Filter" value="name" [(ngModel)]="selectedFiltr" checked >Name</Label>
            <Label><input type="radio" id="status" name="Filter" value="status" [(ngModel)]="selectedFiltr">Status</Label>
            <Label><input type="radio" id="dimension" name="Filter" value="dimension" [(ngModel)]="selectedFiltr">Dimension</Label>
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
        <div class="Data">
            <div *ngFor="let location of locations">
                <p>Name: {{ location.name }}<br>
                Type: {{ location.type }}<br>
                Dimension: {{ location.dimension }}</p>
            </div>
        </div>
    </div>`,
    styles: [],
})
export class ListLocation implements OnInit {

  private http = inject(HttpClient);

  locations: Location[] = [];
  page = 1;
  maxPage = 1;

  filtr = '';
  selectedFiltr: 'name' | 'status' | 'dimension' = 'name';

  ngOnInit(): void {
    this.fetchLocations();
  }

  fetchLocations(): void {
    let url = `https://rickandmortyapi.com/api/location?page=${this.page}`;

    if (this.filtr.trim()) {
      url += `&${this.selectedFiltr}=${this.filtr}`;
    }

    this.http.get<LocationApiResponse>(url).subscribe({
      next: data => {
        this.maxPage = data.info.pages;
        this.locations = data.results;
      },
      error: () => {
        this.locations = [];
      }
    });
  }

  fetchNext(): void {
    if (this.page < this.maxPage) {
      this.page++;
      this.fetchLocations();
    }
  }

  fetchPrev(): void {
    if (this.page > 1) {
      this.page--;
      this.fetchLocations();
    }
  }

  fetchFirst(): void {
    this.page = 1;
    this.fetchLocations();
  }

  fetchLast(): void {
    this.page = this.maxPage;
    this.fetchLocations();
  }

  Search(event: Event): void {
    this.filtr = (event.target as HTMLInputElement).value;
    this.page = 1;
    this.fetchLocations();
  }
}
