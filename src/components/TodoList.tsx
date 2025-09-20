import { ListGroup } from 'react-bootstrap';
import TodoItem from './TodoItem';
import type { Todo } from '../hooks/useLocalStorage';

interface Props {
	todos: Todo[];
	setTodos: React.Dispatch<React.SetStateAction<Todo[]>>;
}

export default function TodoList({ todos, setTodos }: Props) {
	const uncompletedTodos = todos.filter((todo) => !todo.done);
	const doneTodos = todos.filter((todo) => todo.done);

	const toggleTodo = (id: number) => {
		setTodos(todos.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo)));
	};

	const deleteTodo = (id: number) => {
		setTodos(todos.filter((todo) => todo.id !== id));
	};

	return (
		<>
			<ListGroup className='mt-3'>
				{uncompletedTodos.map((todo) => (
					<TodoItem todo={todo} deleteTodo={deleteTodo} toggleTodo={toggleTodo} />
				))}
			</ListGroup>
			{doneTodos.length > 0 && (
				<>
					<h2 className='mt-3'>Done</h2>
					<ListGroup className='mt-3'>
						{doneTodos.map((todo) => (
							<TodoItem todo={todo} deleteTodo={deleteTodo} toggleTodo={toggleTodo} />
						))}
					</ListGroup>
				</>
			)}
		</>
	);
}
