import { TodosComponent } from './todos/todos.component';
import { TodoFormComponent } from './todo-form/todo-form.component';
import { Component } from "@angular/core";

@Component({
  imports: [TodosComponent, TodoFormComponent],
  selector: "app-root",
  templateUrl: "./app.component.html",
  styleUrls: ["./app.component.scss"]
})
export class AppComponent {
  appTitle = "Angular todo application";


}
