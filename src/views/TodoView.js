export default class TodoView {
  #temporaryTodoText = '';

  constructor() {
    this.root = this.getElement('#app');

    this.container = this.getElement('.todo');

    this.form = this.getElement('.todo-form');

    this.input = this.getElement('.todo-form__input');

    this.submitButton = this.getElement('.todo-form__submit');

    this.list = this.getElement('.todo-list');

    this.#initLocalListeners();
  }

  createElement(tag, className) {
    const element = document.createElement(tag);
    if (className) element.classList.add(className);
    return element;
  }

  getElement(selector) {
    return document.querySelector(selector);
  }

  get #todoText() {
    return this.input.value;
  }

  #resetInput() {
    this.input.value = '';
  }

  #initLocalListeners() {
    this.list.addEventListener('input', ({ target }) => {
      if (target.contentEditable == 'true') {
        this.#temporaryTodoText = target.innerText;
      }
    });
  }

  displayTodos(todos) {
    // Delete all nodes
    while (this.list?.firstChild) {
      this.list.removeChild(this.list.firstChild);
    }

    if (todos.length === 0) {
      const p = this.createElement('p', 'todo-list__empty');
      p.textContent = 'Нет задач';
      this.list.append(p);
    } else {
      todos.forEach((todo) => {
        const listItem = this.createElement('li', 'todo-list__item');
        listItem.id = todo.id;
        listItem.dataset.id = todo.id;

        const checkbox = this.createElement(
          'input',
          'todo-list__item-checkbox',
        );
        checkbox.id = todo.id;
        checkbox.type = 'checkbox';
        checkbox.checked = todo.complete;

        const span = this.createElement('span');
        span.contentEditable = true;
        span.className = 'editable';

        if (todo.complete) {
          const strike = this.createElement('s');
          strike.textContent = todo.text;
          span.append(strike);
        } else {
          span.textContent = todo.text;
        }

        const deleteButton = this.createElement('button', 'todo-list__delete');
        deleteButton.type = 'button';
        deleteButton.dataset.delete = true;
        deleteButton.textContent = 'Удалить';

        listItem.append(checkbox, span, deleteButton);
        this.list.append(listItem);
      });
    }
  }

  bindAddTodo(handler) {
    this.form.addEventListener('submit', (event) => {
      event.preventDefault();

      if (this.#todoText) {
        handler(this.#todoText);
        this.#resetInput();
      }
    });
  }

  bindDeleteTodo(handler) {
    this.list.addEventListener('click', ({ target }) => {
      if (target.dataset.delete === 'true') {
        const id = parseInt(target.parentElement.dataset.id);
        handler(id);
      }
    });
  }

  bindCompleteTodo(handler) {
    this.list.addEventListener('change', ({ target }) => {
      if (target.type === 'checkbox') {
        const id = parseInt(target.parentElement.dataset.id);
        handler(id);
      }
    });
  }

  bindEditTodo(handler) {
    this.list.addEventListener('focusout', ({ target }) => {
      if (this.#temporaryTodoText) {
        const id = parseInt(target.parentElement.dataset.id);

        handler(id, this.#temporaryTodoText);
        this.#temporaryTodoText = '';
      }
    });
  }
}
