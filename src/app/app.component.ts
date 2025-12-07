import { Component, computed, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  // counter: number = 0;
  counter = signal(0);

  derivedCounter = computed(() => this.counter() * 10);

  constructor() {
    console.log(`[Signal] counter value: ${this.counter()}`)
  }

  increment() {
    console.log(`[Signal] counter value before increment: ${this.counter()}`);

    // this.counter++;
    // this.counter.set(this.counter() + 1);
    this.counter.update(value => value + 1);

    console.log(`[Signal] counter value after increment: ${this.counter()}`)

  }

}
