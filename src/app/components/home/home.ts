// home.component.ts
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TodoService, Todo } from '../../services/todo'

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  private api = inject(TodoService);
  todos: Todo[] = [];
  loading = true;

  ngOnInit() {
    this.api.list().subscribe({
      next: d => { this.todos = d; this.loading = false; },
      error: _ => this.loading = false
    });
  }
}
