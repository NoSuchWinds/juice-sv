import { createContext, onMount } from 'svelte';
import { uuid } from '$lib/utils.js';

export class SharedResizeObserver {
	observer: any;
	tasks: {
		element: Element;
		callback: (entry: ResizeObserverEntry) => void;
		id: string;
	}[] = [];
	private mounted: boolean = false;
	private queuedElementsToObserve: Element[] = [];

	constructor() {
		onMount(() => {
			this.observer = new ResizeObserver((entries) => {
				for (const entry of entries) {
					for (const task of this.tasks) {
						if (task.element === entry.target) {
							task.callback(entry);
						}
					}
				}
			});
			this.mounted = true;
			this.queuedElementsToObserve.forEach((el) => this.observer.observe(el));
		});
	}

	observe(element: Element, callback: (entry: ResizeObserverEntry) => void): string {
		const id = uuid();
		this.tasks.push({ element, callback, id });
		if (this.mounted) this.observer.observe(element);
		else this.queuedElementsToObserve.push(element);
		return id;
	}

	unobserve(id: string): boolean {
		const taskIndex = this.tasks.findIndex((task) => task.id === id);
		if (taskIndex !== -1) {
			const task = this.tasks[taskIndex];
			this.tasks.splice(taskIndex, 1);
			// only unobserve if no other task is observing the same element
			if (!this.tasks.some((t) => t.element === task.element)) {
				if (this.mounted) this.observer.unobserve(task.element);
				else {
					const elementId = this.queuedElementsToObserve.findIndex((el) => el === task.element);
					if (elementId !== -1) this.queuedElementsToObserve.splice(taskIndex, 1);
				}
			}
			return true;
		}
		return false;
	}
}

export const [getResizeObserver, setResizeObserverContext] = createContext<SharedResizeObserver>();
