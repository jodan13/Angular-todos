import { inject, Injectable, signal } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { tap } from "rxjs/operators";

export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  date?: Date | string | number;
}

@Injectable({ providedIn: "root" })
export class TodosService {
  private readonly items = signal<Todo[]>([]);
  get todos(): Todo[] { return this.items(); }
  private readonly http = inject(HttpClient);

  fetchTodos(): Observable<Todo[]> {
    return this.http
      .get<Todo[]>("https://jsonplaceholder.typicode.com/todos?_limit=3")
      .pipe(tap(todos => this.items.set(todos)));
  }

  onToggle(id: number) {
    this.items.update(items => items.map(t => t.id === id ? {...t, completed: !t.completed} : t));
  }
  removeTodo(id: number) {
    this.items.update(items => items.filter(t => t.id !== id));
  }
  addTodo(todo: Todo) {
    this.items.update(items => [...items, todo]);
  }
}
