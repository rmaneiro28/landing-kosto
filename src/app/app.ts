import { Component, OnInit } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone: true,
  imports: [
    LucideAngularModule
  ]
})
export class App implements OnInit {
  constructor(private titleService: Title, private metaService: Meta) {}

  ngOnInit() {
    this.titleService.setTitle('Kosto - Compara y Ahorra en tu Supermercado');
    this.metaService.addTags([
      { name: 'description', content: 'La aplicación colaborativa número 1 para ahorrar en salud, bienestar y tus compras diarias.' },
      { name: 'robots', content: 'index, follow' }
    ]);
  }
}
