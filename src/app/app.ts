import { Component } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone: true,
  imports: [
    LucideAngularModule
  ]
})
export class App {
  // Ahora la configuración de iconos reside centralizada en app.config.ts
}
