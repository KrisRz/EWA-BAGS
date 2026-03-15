import { writable } from 'svelte/store';
import { browser } from '$app/environment';

export interface BasketItem {
	name: string;
	price: number;
	img: string;
}

const STORAGE_KEY = 'basket';

function load(): BasketItem[] {
	if (!browser) return [];
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		return raw ? JSON.parse(raw) : [];
	} catch {
		return [];
	}
}

function save(items: BasketItem[]) {
	if (browser) localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function createBasketStore() {
	const { subscribe, set, update } = writable<BasketItem[]>([]);

	return {
		subscribe,
		init: () => set(load()),
		add: (item: BasketItem) => {
			update((items) => {
				const next = [...items, item];
				save(next);
				return next;
			});
		},
		remove: (index: number) => {
			update((items) => {
				const next = items.filter((_, i) => i !== index);
				save(next);
				return next;
			});
		},
		clear: () => {
			set([]);
			save([]);
		}
	};
}

export const basket = createBasketStore();
