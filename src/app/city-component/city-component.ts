/*
* File: city-component.ts
* Author: Tóth Gergely
* Copyright: 2026, Tóth Gergely
* Group: Szoft II/N
* Date: 2026-12-07
* Github: https://github.com/togethHUN/
* Licenc: MIT
*/



import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-city-component',
  styleUrl: './city-component.css',
  templateUrl: './city-component.html',
})
export class CityComponent {
  cities = [
    { name: 'Görcsöny', county: 'Baranya', area: 18.52, population: 1517, density: 81.53 },
    { name: 'Mozsgó', county: 'Baranya', area: 21.76, population: 959, density: 45.77 },
    { name: 'Kétújfalu', county: 'Baranya', area: 16.3, population: 689, density: 41.29 },
    { name: 'Beremend', county: 'Baranya', area: 48.26, population: 2306, density: 49.71 },
    { name: 'Sellye', county: 'Baranya', area: 25.18, population: 2448, density: 98.45 },
    { name: 'Lad', county: 'Somogy', area: 22.35, population: 572, density: 24.47 },
    { name: 'Babócsa', county: 'Somogy', area: 30.99, population: 1510, density: 48.73 }
  ];
}
