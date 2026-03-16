<svelte:head>
	<title>Eva Bags Handmade Bags</title>
	<meta name="description" content="Luxury handmade bags and macramé designs crafted in the UK." />
	<link rel="preload" as="image" href="/img/products/hero-bags-optimized.jpg" imagesrcset="/img/products/hero-bags-optimized.jpg 1x" />
	<link rel="preload" as="image" href="/img/products/hero-macrame.jpg" imagesrcset="/img/products/hero-macrame.jpg 1x" />
</svelte:head>

<script lang="ts">
import { goto } from '$app/navigation';
import { bestsellers, PLACEHOLDER_IMG } from '$lib/data/products';
import { basket } from '$lib/stores/basket';

function addToBasket(product: { name: string; price: number; image: string }) {
  basket.add({ name: product.name, price: product.price, img: product.image });
  alert(`${product.name} added to basket!`);
}
</script>

<section class="hero">
	<h1>Handmade Bags</h1>
	<p>Luxury handmade bags and macramé designs crafted in the UK.</p>
	<a href="/shop-all" class="btn">Shop Now</a>
	<a href="/bags-collection" class="btn" style="margin-left: 10px; background: rgba(255,255,255,0.2); border: 1px solid rgba(255,255,255,0.5)">Bags Collection</a>
	<a href="/macrame-collection" class="btn" style="margin-left: 10px; background: rgba(255,255,255,0.2); border: 1px solid rgba(255,255,255,0.5)">Macramé Collection</a>
</section>

<section class="container" aria-label="Collections">
	<div class="grid">
		<div class="card">
			<a href="/bags-collection">
				<img src="/img/products/hero-bags-optimized.jpg" alt="Collection Bags" loading="eager" decoding="async" />
			</a>
			<div class="card__body">
				<h2 class="title">Bags Collection</h2>
				<p>Discover our range of handmade bags.</p>
				<a href="/bags-collection" class="btn" style="margin-top: 10px; display: inline-block">View Collection</a>
			</div>
		</div>
		<div class="card">
			<a href="/macrame-collection">
				<img src="/img/products/hero-macrame.jpg" alt="Collection Macrame" loading="eager" decoding="async" />
			</a>
			<div class="card__body">
				<h2 class="title">Macramé Collection</h2>
				<p>Unique pieces made with macramé cord.</p>
				<a href="/macrame-collection" class="btn" style="margin-top: 10px; display: inline-block">View Collection</a>
			</div>
		</div>
	</div>
</section>

<section class="container" id="bestsellers" aria-label="Bestsellers">
	<div class="section-head">
		<h2>Bestsellers</h2>
		<a href="/shop-all" class="muted">Shop all →</a>
	</div>
	<div class="grid">
		{#each bestsellers as product}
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
					<h3 class="title">{product.name}</h3>
					<div class="price">£{product.price}</div>
				</div>
				<div class="card__actions">
					<a class="btn" href="/product/{product.slug}">View</a>
					<button
						class="btn add-to-basket"
						type="button"
						onclick={() => addToBasket({ name: product.name, price: product.price, image: product.image })}
					>
						Add to Bag
					</button>
				</div>
			</article>
		{/each}
	</div>
</section>

<section class="story">
	<h2>Our Story</h2>
	<p>Eva Bags Handmade Bags is a UK-based studio crafting unique handbags and macramé designs. Each piece is handmade with precision and care, bringing timeless elegance to your everyday style.</p>
</section>
