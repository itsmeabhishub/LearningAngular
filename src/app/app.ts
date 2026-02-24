import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  // template:`<h1>Template URL{{name}}</h1>`,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('book-shop-ang');
  name="Abhishek anand"
  email='ab@xxxxx.xxx'
  changeName(){
    return this.name
    // this is too show typescript
  }
}
