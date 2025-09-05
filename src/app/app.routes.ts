import { CounterPageComponent } from './pages/Counter-page/counter-page.component';
import { Routes } from '@angular/router';
import { HeroPageComponent } from './pages/hero/hero-page.component';
import { DragonBallPageComponent } from './pages/dragonball/dragonball-page.component';

export const routes: Routes = [
  { path: '', component: CounterPageComponent },
  { path: 'hero', component: HeroPageComponent },
  { path: 'dragonball', component: DragonBallPageComponent },
  { path: '**', redirectTo: '' },
];
