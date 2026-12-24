import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { TodosFilterPipe } from '../shared/todos-filter.pipe';
import { inject, Component, OnInit, signal } from "@angular/core";
import { TodosService } from "../shared/todos.service";
import { delay } from "rxjs/operators";

@Component({
  imports: [FormsModule, DatePipe, TodosFilterPipe],
  selector: "app-todos",
  templateUrl: "./todos.component.html",
  styleUrls: ["./todos.component.scss"]
})
export class TodosComponent implements OnInit {
  readonly loading = signal(true);
  public searchString: string = "";

  readonly todosService = inject(TodosService);

  ngOnInit() {
    this.todosService
      .fetchTodos()
      .pipe(delay(500))
      .subscribe(() => {
        this.loading.set(false);
      });
  }

  onChange(id: number) {
    this.todosService.onToggle(id);
  }
  removeTodo(id: number) {
    this.todosService.removeTodo(id);
  }
}
