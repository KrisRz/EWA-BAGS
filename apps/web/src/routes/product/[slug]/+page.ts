import { error } from '@sveltejs/kit';
import { getProductBySlug } from '$lib/data/products';

export function load({ params }) {
	const product = getProductBySlug(params.slug);
	if (!product) {
		throw error(404, 'Product not found');
	}
	return { product };
}
