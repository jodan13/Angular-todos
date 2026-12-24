import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { HttpClient } from '@angular/common/http';
import { TodosService } from './todos.service';
import { TodosFilterPipe } from './todos-filter.pipe';
import { of } from 'rxjs';

describe('Todo list', () => {
  it('fetches, toggles, adds and removes without a live backend', () => {
    const http = { get: vi.fn() };
    http.get.mockReturnValue(of([{ id: 1, title: 'Alpha', completed: false }]));
    TestBed.configureTestingModule({providers: [{provide: HttpClient, useValue: http}]});
    const service = TestBed.inject(TodosService);
    service.fetchTodos().subscribe();
    expect(service.todos.length).toBe(1);
    service.onToggle(1);
    expect(service.todos[0].completed).toBe(true);
    service.addTodo({ id: 2, title: 'Beta', completed: false });
    service.removeTodo(1);
    expect(service.todos.map(todo => todo.id)).toEqual([2]);
  });

  it('filters titles without case sensitivity and ignores an empty search', () => {
    const pipe = new TodosFilterPipe();
    const todos = [{ id: 1, title: 'Alpha', completed: false }];
    expect(pipe.transform(todos, 'ALP')).toEqual(todos);
    expect(pipe.transform(todos, 'beta')).toEqual([]);
    expect(pipe.transform(todos, ' ')).toEqual(todos);
  });
});
