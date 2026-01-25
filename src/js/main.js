import 'the-new-css-reset/css/reset.css';
import '../styles/style.css';

import TodoController from '../controllers/TodoController';
import TodoModel from '../models/TodoModel';
import TodoView from '../views/TodoView';

const View = new TodoView();
const Model = new TodoModel();
const Controller = new TodoController(View, Model);
