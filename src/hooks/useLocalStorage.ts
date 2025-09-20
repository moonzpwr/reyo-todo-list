import { useState, useEffect } from 'react';

export interface Todo {
	id: number;
	text: string;
	done: boolean;
}

const TODOS_LOCAL_STORAGE_KEY = 'todos';

export function useLocalStorage() {
	const [todos, setTodos] = useState<Todo[]>(() => {
		if (typeof window !== 'undefined') {
			const stored = localStorage.getItem(TODOS_LOCAL_STORAGE_KEY);
			return stored ? JSON.parse(stored) : [];
		}
		return [];
	});
	const [hydrated, setHydrated] = useState(false);

	useEffect(() => {
		const stored = localStorage.getItem(TODOS_LOCAL_STORAGE_KEY);
		if (stored) setTodos(JSON.parse(stored));
		setHydrated(true);
	}, []);

	useEffect(() => {
		if (hydrated) {
			localStorage.setItem(TODOS_LOCAL_STORAGE_KEY, JSON.stringify(todos));
		}
	}, [todos, hydrated]);

	return { todos, setTodos, hydrated };
}
