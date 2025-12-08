import { Component, computed, signal, untracked } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ObjectArray } from './object-array/object-array';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,ObjectArray],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  // Original counter implementation using regular number type (commented out)
  // counter: number = 0;
  // Signal-based counter initialized to 0 for reactivity
  counter = signal(0);
  // Multiplier property as a regular number type initialized to 0
  multiplier: number = 0;

  // Alternative implementation 1: Computed signal that multiplies counter by 10 (commented out)
  // derivedCounter = computed(() => {
  //   return this.counter() * 10
  // });

  // Alternative implementation 2: Uses untracked to prevent dependency tracking (commented out)
  // derivedCounter = computed(() => {
  //   return untracked(this.counter) * 10;
  // });

  // Computed signal that derives a value based on counter and multiplier
  derivedCounter = computed(() => {
    // Commented out alternative condition check for multiplier value
    // if (this.multiplier < 10) {
    // Check if counter signal equals 0
    if (this.counter() == 0) {
      // Return 0 if counter is zero
      return 0;
    } else {
      // Return the product of counter and multiplier if counter is non-zero
      return this.counter() * this.multiplier;
    }
  });

  // Constructor method that runs when the component is created
  constructor() {
    // Log the initial counter signal value to the browser console
    console.log(`[Signal] counter value: ${this.counter()}`);
  }

  // Method to increment the counter signal by 1
  increment() {
    // Log counter value before the increment operation
    console.log(`[Signal] counter value before increment: ${this.counter()}`);

    // Old way of incrementing (commented out, would not work with signals)
    // this.counter++;
    // Update counter signal by getting current value and adding 1
    this.counter.set(this.counter() + 1);
    // Alternative way to update signal using update method (commented out)
    // this.counter.update((value) => value + 1);

    // Log counter value after the increment operation
    console.log(`[Signal] counter value after increment: ${this.counter()}`);
  }
}
