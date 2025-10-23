import { Component } from '@angular/core';
import { Hero } from '../../heroModel';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-hero-form-component',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './hero-form-component.html',
  styleUrl: './hero-form-component.css'
})
export class HeroFormComponent {

  powers = ['Really Smart', 'Super Flexible', 'Super Hot', 'Weather Changer'];

  model = new Hero(18, 'Dr. IQ', this.powers[0], 'Dr. What');
  submitted = false;
  onsubmit() { this.submitted = true; }

  newHero() {
    this.model = new Hero(42, '', '');
  }
}

// Create a hero instance for testing
const myHero = new Hero(42, 'SkyDog', 'Fetch any object at any distance', 'Leslie Rollover');

console.log('My hero is called ' + myHero.name);
