import { Routes } from '@angular/router';
import { listPeople } from './Lists/listPeople';
import { ListEpisode } from './Lists/listEpisode';
import { ListLocation } from './Lists/listLocation';

export const routes: Routes = [
    {
        path: 'list-people',
        component: listPeople,
    },
    {
        path: 'list-episode',
        component: ListEpisode,
    },
    {
        path: 'list-location',
        component: ListLocation,
    }
];
