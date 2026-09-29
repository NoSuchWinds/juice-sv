import { createContext } from 'svelte';
import { uuid } from '$lib/utils.js';

export class SharedResizeObserver {
	observer: ResizeObserver;
	tasks: {
		element: Element;
		callback: (entry: ResizeObserverEntry) => void;
		id: string;
	}[] = [];

	constructor() {
		this.observer = new ResizeObserver((entries) => {
			for (const entry of entries) {
				for (const task of this.tasks) {
					if (task.element === entry.target) {
						task.callback(entry);
					}
				}
			}
		});
	}

	observe(element: Element, callback: (entry: ResizeObserverEntry) => void): string {
		const id = uuid();
		this.tasks.push({ element, callback, id });
		this.observer.observe(element);
		return id;
	}

	unobserve(id: string): boolean {
		const taskIndex = this.tasks.findIndex((task) => task.id === id);
		if (taskIndex !== -1) {
			const task = this.tasks[taskIndex];
			this.tasks.splice(taskIndex, 1);
			// only unobserve if no other task is observing the same element
			if (!this.tasks.some((t) => t.element === task.element)) {
				this.observer.unobserve(task.element);
			}
			return true;
		}
		return false;
	}
}

export const [getResizeObserver, setResizeObserverContext] = createContext<SharedResizeObserver>();
