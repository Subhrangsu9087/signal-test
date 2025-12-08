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


// VITE_SUPABASE_URL=https://xivjaznnzroaaufrbnck.supabase.co
// VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhpdmphem5uenJvYWF1ZnJibmNrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUxNzk3NTAsImV4cCI6MjA4MDc1NTc1MH0.AvcVTA79rGyHFxV45zrNQ__m4tZzApYrvUZi0DnaQJw