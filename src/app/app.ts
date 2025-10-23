import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Hero } from './hero.model';

@Component({
  selector: 'app-root',
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Tour of Heroes Form';
  
  powers = ['Super Strength', 'Super Speed', 'Flight', 'Telepathy', 'Invisibility'];
  
  model: Hero = {
    id: 1,
    name: '',
    superpower: '',
    alterEgo: ''
  };
  
  submitted = false;
  
  onSubmit() {
    this.submitted = true;
  }
  
  newHero() {
    this.model = {
      id: this.model.id + 1,
      name: '',
      superpower: '',
      alterEgo: ''
    };
    this.submitted = false;
  }
}
