import { useState } from 'react';
import { Alert, Button, Form } from 'react-bootstrap';

interface Props {
	addTodo: (task: string) => void;
}

export default function AddForm({ addTodo }: Props) {
	const [task, setTask] = useState('');
	const [error, setError] = useState('');

	const validateTask = (text: string): string | null => {
		if (!text.trim()) {
			return "❌ Shouldn't be empty";
		}
		if (/^\d+$/.test(text.trim())) {
			return '❌ Only numbers are not allowed';
		}
		if (text.trim().length < 3) {
			return '❌ Minimum 3 characters required';
		}
		return null;
	};

	const handleAddTodo = () => {
		const validationError = validateTask(task);
		if (validationError) {
			setError(validationError);
			return;
		}
		addTodo(task);
		setTask('');
		setError('');
	};

	return (
		<>
			<Form
				onSubmit={(e) => {
					e.preventDefault();
					addTodo(task);
				}}
				className='d-flex'
			>
				<Form.Control
					type='text'
					placeholder='Enter a new task...'
					value={task}
					onChange={(e) => setTask(e.target.value)}
				/>

				<Button variant='primary' className='ms-2' onClick={handleAddTodo}>
					Add
				</Button>
			</Form>
			{error && (
				<Alert variant='danger' className='mt-2'>
					{error}
				</Alert>
			)}
		</>
	);
}
