import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('book-shop-ang');
  name="Abhishek anand"

  changeNAme(){
    this.name='Abhi'
    // this is too show typescript
  }
}
