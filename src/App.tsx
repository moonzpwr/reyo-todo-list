import { Container, Row, Col } from 'react-bootstrap';
import AddForm from './components/AddForm';
import TodoList from './components/TodoList';
import { useLocalStorage, type Todo } from './hooks/useLocalStorage';

function App() {
	const { todos, setTodos, hydrated } = useLocalStorage();

	const addTodo = (task: string) => {
		if (task.trim() === '') return;
		const newTodo: Todo = {
			id: Date.now(),
			text: task,
			done: false,
		};
		setTodos((prevTodos) => [...prevTodos, newTodo]);
	};

	return (
		<Container className='mt-5'>
			<Row className='justify-content-center'>
				<Col md={6}>
					<h1 className='text-center mb-4'>📝 Todo List App</h1>
					{hydrated ? (
						<>
							<AddForm addTodo={addTodo} />
							<TodoList todos={todos} setTodos={setTodos} />
						</>
					) : (
						<div className='spinner-border' role='status'>
							<span className='visually-hidden'>Loading...</span>
						</div>
					)}
				</Col>
			</Row>
		</Container>
	);
}

export default App;
