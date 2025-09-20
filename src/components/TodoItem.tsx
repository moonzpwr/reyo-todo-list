import { Button, ListGroup } from 'react-bootstrap';
import { format } from 'date-fns';
import type { Todo } from '../hooks/useLocalStorage';

interface Props {
	todo: Todo;
	toggleTodo: (id: number) => void;
	deleteTodo: (id: number) => void;
}

export default function TodoItem({ todo, toggleTodo, deleteTodo }: Props) {
	const { text, id, done } = todo;

	return (
		<ListGroup.Item className='d-flex align-items-center gap-3'>
			<div className='d-flex gap-3 w-50'>
				<span>
					<input className='form-check-input' type='checkbox' value='' checked={done} onClick={() => toggleTodo(id)} />
				</span>
				<span
					style={{
						textDecoration: done ? 'line-through' : 'none',
						cursor: 'pointer',
					}}
				>
					{text}
				</span>
			</div>
			<div className='d-flex justify-content-between align-items-center flex-grow-1'>
				<span>{format(id, 'dd-MM-yyyy HH:mm')}</span>
				<Button variant='warning' size='sm' onClick={() => deleteTodo(todo.id)}>
					<i className='bi bi-trash-fill'></i>
				</Button>
			</div>
		</ListGroup.Item>
	);
}
