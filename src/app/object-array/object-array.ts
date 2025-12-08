import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-object-array',
  imports: [],
  templateUrl: './object-array.html',
  styleUrl: './object-array.css',
})
export class ObjectArray {
  list = signal(['Hello', 'World']);

  object = signal({
    id: 1,
    title: 'Angular For Beginners',
  });

  constructor() {

        this.list().push("Again");

        this.object().title = "overwriting title";
    }
}
