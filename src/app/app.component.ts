import { Component, signal } from '@angular/core';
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

  constructor(){
    console.log(`[Signal] counter value: ${this.counter()}`)
  }

    increment() {
        // this.counter++;
  
        console.log(`[Signal] counter value before increment: ${this.counter()}`)
        this.counter.set(this.counter() + 1);
        console.log(`[Signal] counter value after increment: ${this.counter()}`)

    }

}
