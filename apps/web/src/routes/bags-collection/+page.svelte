<svelte:head>
	<title>Bags Collection - Eva Bags Handmade Bags</title>
</svelte:head>

<script lang="ts">
import { goto } from '$app/navigation';
import { bagProducts, PLACEHOLDER_IMG } from '$lib/data/products';
import { basket } from '$lib/stores/basket';

function addToBasket(product: { name: string; price: number; image: string }) {
  basket.add({ name: product.name, price: product.price, img: product.image });
  alert(`${product.name} added to basket!`);
}
</script>

<div class="container">
	<div class="back-link">
		<a href="/">← Back to Home</a>
	</div>
	<div class="page-header">
		<h1>Bags Collection</h1>
		<p>Discover our range of handmade leather bags, each crafted with care in our London studio.</p>
	</div>
	<div class="grid">
		{#each bagProducts as product}
			<article class="card">
				<div class="product-image-container" role="button" tabindex="0" onclick={() => goto(`/product/${product.slug}`)} onkeydown={(e) => e.key === 'Enter' && goto(`/product/${product.slug}`)}>
					<img
						src={product.image}
						alt={product.name}
						class="product-image"
						loading="lazy"
						decoding="async"
						onerror={(e) => (e.currentTarget!.src = PLACEHOLDER_IMG)}
					/>
				</div>
				<div class="card__body">
					<h2 class="title">{product.name}</h2>
					<p class="card__body description" style="font-size: 14px; color: #666; margin-bottom: 10px; line-height: 1.4">{product.description}</p>
					<div class="price">£{product.price}</div>
				</div>
				<div class="card__actions">
					<button class="btn" type="button" onclick={() => goto(`/product/${product.slug}`)}>View</button>
					<button class="btn primary" type="button" onclick={() => addToBasket(product)}>Add to Bag</button>
				</div>
			</article>
		{/each}
	</div>
</div>
