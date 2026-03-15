<svelte:head>
	<title>{data.product.name} - Eva Bags Handmade Bags</title>
</svelte:head>

<script lang="ts">
	import { basket } from '$lib/stores/basket';
	import { PLACEHOLDER_IMG } from '$lib/data/products';

	let { data } = $props();
	const product = data.product;
	const backHref = product.category === 'bags' ? '/bags-collection' : '/macrame-collection';
	const backLabel = product.category === 'bags' ? 'Back to Bags Collection' : 'Back to Macramé Collection';

	function addToBasket() {
		basket.add({ name: product.name, price: product.price, img: product.image });
		alert(`${product.name} added to basket!`);
	}
	const images = product.images && product.images.length > 0 ? product.images : [product.image];
	let activeImage = $state(images[0]);
</script>

<div class="container">
	<a href={backHref} class="back-link">← {backLabel}</a>

	<div class="product-details">
		<div class="product-images">
			<div class="product-main">
				{#key activeImage}
					<img
						src={activeImage}
						alt="{product.name}"
						class="product-image"
						onerror={(e) => (e.currentTarget!.src = PLACEHOLDER_IMG)}
					/>
				{/key}
			</div>
			{#if images.length > 1}
				<div class="product-thumbs" role="tablist" aria-label="Wybierz zdjęcie produktu">
					{#each images as src, i}
						<button
							type="button"
							role="tab"
							aria-selected={src === activeImage}
							aria-label="Zdjęcie {i + 1}"
							class:selected={src === activeImage}
							onmouseenter={() => (activeImage = src)}
							onclick={() => (activeImage = src)}
						>
							<img
								src={src}
								alt="{product.name} – zdjęcie {i + 1}"
								onerror={(e) => (e.currentTarget!.src = PLACEHOLDER_IMG)}
							/>
						</button>
					{/each}
				</div>
			{/if}
		</div>
		<div class="product-info">
			<h1>{product.name}</h1>
			<div class="product-price">£{product.price}</div>
			<div class="product-description">{product.description}</div>
			<button class="btn primary" type="button" onclick={addToBasket}>Add to Bag</button>
		</div>
	</div>
</div>
