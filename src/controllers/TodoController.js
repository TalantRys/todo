export default class TodoController {
  constructor(view, model) {
    this.view = view;
    this.model = model;

    this.view.bindAddTodo(this.handleAddTodo);
    this.view.bindDeleteTodo(this.handleDeleteTodo);
    this.view.bindCompleteTodo(this.handleCompleteTodo);
    this.view.bindEditTodo(this.handleEditTodo);

    this.model.bindTodoListChanged(this.onTodoListChanged);

    this.onTodoListChanged(this.model.todos);
  }

  onTodoListChanged = (todos) => {
    this.view.displayTodos(todos);
  };

  handleAddTodo = (todoText) => {
    this.model.addTodo(todoText);
  };

  handleEditTodo = (id, todoText) => {
    this.model.editTodo(id, todoText);
  };

  handleDeleteTodo = (id) => {
    this.model.deleteTodo(id);
  };

  handleCompleteTodo = (id) => {
    this.model.completeTodo(id);
  };
}
