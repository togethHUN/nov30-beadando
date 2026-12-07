/*
* File: app.routes.ts
* Author: Tóth Gergely
* Copyright: 2026, Tóth Gergely
* Group: Szoft II/N
* Date: 2026-12-07
* Github: https://github.com/togethHUN/
* Licenc: MIT
*/


import { Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { AboutComponent } from './about-component/about-component';
import { CityComponent } from './city-component/city-component';

export const routes: Routes = [
    {path: '', component: HomeComponent},
    {path: 'home', component: HomeComponent},
    {path: 'city', component: CityComponent},
    {path: 'about', component: AboutComponent},
];
