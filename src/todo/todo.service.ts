import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { Todo } from './interfaces/todo.interface';

 
@Injectable()
export class TodoService {
  private todos: Todo[] = [];
  private idCounter = 1;

  create(dto: CreateTodoDto) {
    const todo = {
      id: this.idCounter++,
      ...dto,
      completed: dto.completed ?? false,
    };

    this.todos.push(todo);
    return todo;
  }

  findAll() {
    return this.todos;
  }

  findOne(id: number) {
    const todo = this.todos.find(item => item.id === id);

    if (!todo) {
      throw new NotFoundException('Todo not found');
    }

    return todo;
  }

  update(id: number, dto: UpdateTodoDto) {
    const todo = this.findOne(id);
    Object.assign(todo, dto);
    return todo;
  }

  remove(id: number) {
    const index = this.todos.findIndex(item => item.id === id);

    if (index === -1) {
      throw new NotFoundException('Todo not found');
    }

    this.todos.splice(index, 1);
    return { message: 'Todo deleted successfully' };
  }
}