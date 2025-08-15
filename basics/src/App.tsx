import { useState, type FormEvent } from 'react';
import './App.css';

type Todo = {
  id: number;
  title: string;
  description: string;
};

function App() {
  const [title, setTitle] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [todos, setTodos] = useState<Todo[]>([]);

  function showTodo(e: FormEvent<HTMLButtonElement>) {
    e.preventDefault(); // prevent page reload

    if (title.trim() === '' || description.trim() === '') {
      alert('Please enter a valid title and description.');
      return;
    }

    const newTodo: Todo = {
      id: Date.now(),
      title,
      description,
    };

    setTodos([...todos, newTodo]);
    setTitle('');
    setDescription('');
  }

  return (
    <>
      <h1>Todo List</h1>
      <form>
        <input
          type="text"
          placeholder="Set title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br />
        <br />
        <input
          type="text"
          placeholder="Set description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <br />
        <br />
        <button type="submit" onClick={showTodo}>
          Show Content
        </button>
      </form>
      <div>
        <ul>
          {todos.map((todo) => (
            <li key={todo.id}>
              <h3>{todo.title}</h3>
              <p>{todo.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;
