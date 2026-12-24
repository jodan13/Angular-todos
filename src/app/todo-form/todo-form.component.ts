import { FormsModule } from '@angular/forms';
import { inject, Component } from "@angular/core";
import { Todo, TodosService } from "../shared/todos.service";

@Component({
  imports: [FormsModule],
  selector: "app-todo-form",
  templateUrl: "./todo-form.component.html",
  styleUrls: ["./todo-form.component.scss"]
})
export class TodoFormComponent {
  title: string = "";

  private readonly todosService = inject(TodosService);

  addTodo() {
    const todo: Todo = {
      title: this.title,
      id: Date.now(),
      completed: false,
      date: new Date()
    };
    this.todosService.addTodo(todo);
    this.title = "";
  }
}
