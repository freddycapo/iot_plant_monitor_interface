import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Todo { id:number; title:string; completed:boolean; }

@Injectable({ providedIn: 'root' })
export class TodoService {
  private http = inject(HttpClient);
  private base = 'https://jsonplaceholder.typicode.com/todos'; //

  list(): Observable<Todo[]> {
    return this.http.get<Todo[]>(this.base + '?_limit=5');
  }
}
