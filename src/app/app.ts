import { Component } from '@angular/core';
import { HeroFormComponent } from './Components/hero-form-component/hero-form-component';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeroFormComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = ('TourOfHeroesForm');
}
