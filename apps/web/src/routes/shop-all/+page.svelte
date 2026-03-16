<svelte:head>
	<title>Shop All Products - Eva Bags</title>
</svelte:head>

<script lang="ts">
import { goto } from '$app/navigation';
import { bagProducts, macrameProducts, PLACEHOLDER_IMG } from '$lib/data/products';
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

	<h1 class="page-title">Shop All Products</h1>

	<h2 class="section-head" style="font-family: 'Playfair Display', serif; font-size: 24px; margin: 40px 0 20px; text-align: center">Bags Collection</h2>
	<div class="grid">
		{#each bagProducts as product}
			<article class="card">
				<div role="button" tabindex="0" class="product-image-container" style="cursor: pointer" onclick={() => goto(`/product/${product.slug}`)} onkeydown={(e) => e.key === 'Enter' && goto(`/product/${product.slug}`)}>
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
					<h3 class="title">{product.name}</h3>
					<div class="price">£{product.price}</div>
				</div>
				<div class="card__actions">
					<button class="btn" type="button" onclick={() => goto(`/product/${product.slug}`)}>View</button>
					<button class="btn" type="button" onclick={() => addToBasket(product)}>Add to Bag</button>
				</div>
			</article>
		{/each}
	</div>

	<h2 class="section-head" style="font-family: 'Playfair Display', serif; font-size: 24px; margin: 40px 0 20px; text-align: center">Macramé Collection</h2>
	<div class="grid">
		{#each macrameProducts as product}
			<article class="card">
				<div role="button" tabindex="0" class="product-image-container" style="cursor: pointer" onclick={() => goto(`/product/${product.slug}`)} onkeydown={(e) => e.key === 'Enter' && goto(`/product/${product.slug}`)}>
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
					<h3 class="title">{product.name}</h3>
					<div class="price">£{product.price}</div>
				</div>
				<div class="card__actions">
					<button class="btn" type="button" onclick={() => goto(`/product/${product.slug}`)}>View</button>
					<button class="btn" type="button" onclick={() => addToBasket(product)}>Add to Bag</button>
				</div>
			</article>
		{/each}
	</div>
</div>
