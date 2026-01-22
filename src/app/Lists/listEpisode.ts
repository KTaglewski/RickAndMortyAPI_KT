import { HttpClient } from "@angular/common/http";
import { Component, inject, OnInit } from "@angular/core";
import { Router, RouterOutlet } from "@angular/router";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

export interface Episode {
  id: number;
  name: string;
  air_date: string;
  episode: string;
  characters: string[];
  url: string;
  created: string;
}

export interface EpisodeApiResponse {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  results: Episode[];
}

@Component({
  selector: 'app-listEpisode',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div>
        <div class="Filtry">
            <input (input)="Search($event)"/>
            <br>
            <button (click) = "fetchEpisodes()">Wyszukaj</button>
            <br>
            <h3>Filtry:</h3>
            <Label><input type="radio" id="name" name="Filter" value="name" [(ngModel)]="selectedFiltr" checked >Name</Label>
            <Label><input type="radio" id="episode" name="Filter" value="episode" [(ngModel)]="selectedFiltr">Episode</Label>
            <Label><input type="radio" id="air-date" name="Filter" value="air-date" [(ngModel)]="selectedFiltr">air-date</Label>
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
            <div *ngFor="let episode of episodes">
                <p>Name: {{ episode.name }}<br>
                Episode: {{ episode.episode }}<br>
                Air date: {{ episode.air_date}}</p>
            </div>
        </div>
    </div>`,
    styles: [],
    
})
export class ListEpisode implements OnInit {

  private http = inject(HttpClient);

  episodes: Episode[] = [];
  page = 1;
  maxPage = 1;

  filtr = '';
  selectedFiltr: 'name' | 'episode' | 'air-date' = 'name';

  ngOnInit(): void {
    this.fetchEpisodes();
  }

  fetchEpisodes(): void {
    let url = `https://rickandmortyapi.com/api/episode?page=${this.page}`;

    if (this.filtr.trim()) {
      url += `&${this.selectedFiltr}=${this.filtr}`;
    }

    this.http.get<EpisodeApiResponse>(url).subscribe({
      next: data => {
        this.maxPage = data.info.pages;
        this.episodes = data.results;
      },
      error: () => {
        this.episodes = [];
      }
    });
  }

  fetchNext(): void {
    if (this.page < this.maxPage) {
      this.page++;
      this.fetchEpisodes();
    }
  }

  fetchPrev(): void {
    if (this.page > 1) {
      this.page--;
      this.fetchEpisodes();
    }
  }

  fetchFirst(): void {
    this.page = 1;
    this.fetchEpisodes();
  }

  fetchLast(): void {
    this.page = this.maxPage;
    this.fetchEpisodes();
  }

  Search(event: Event): void {
    this.filtr = (event.target as HTMLInputElement).value;
    this.page = 1;
    this.fetchEpisodes();
  }
}
