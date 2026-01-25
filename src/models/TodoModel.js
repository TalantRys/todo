export default class TodoModel {
  constructor() {
    this.todos = JSON.parse(localStorage.getItem('todos')) || [];
  }

  bindTodoListChanged(callback) {
    this.onTodoListChanged = callback;
  }

  #commit(todos) {
    this.onTodoListChanged(todos);
    localStorage.setItem('todos', JSON.stringify(todos));
  }

  addTodo(newText) {
    const newTodo = {
      id: parseInt(Date.now().toString()),
      text: newText,
      complete: false,
    };

    this.todos.push(newTodo);

    this.#commit(this.todos);
  }

  editTodo(id, newText) {
    this.todos = this.todos.map((todo) => {
      if (todo.id === id) {
        return {
          id: todo.id,
          text: newText,
          complete: todo.complete,
        };
      } else return todo;
    });

    this.#commit(this.todos);
  }

  deleteTodo(id) {
    this.todos = this.todos.filter((todo) => todo.id !== id);

    this.#commit(this.todos);
  }

  completeTodo(id) {
    this.todos = this.todos.map((todo) => {
      if (todo.id === id) {
        return {
          id: todo.id,
          text: todo.text,
          complete: !todo.complete,
        };
      } else return todo;
    });

    this.#commit(this.todos);
  }
}
