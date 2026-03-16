<svelte:head>
	<title>Basket - Eva Bags Handmade Bags</title>
</svelte:head>

<script lang="ts">
import { PLACEHOLDER_IMG } from '$lib/data/products';
import { basket } from '$lib/stores/basket';
</script>

<div class="container">
	<a href="/" class="back-link">← Continue Shopping</a>
	<h1>Your Basket</h1>

	{#if $basket.length === 0}
		<div class="empty-basket">
			<h2>Your basket is empty</h2>
			<p>Add some beautiful handmade bags to get started!</p>
			<a href="/" class="checkout-btn" style="display: inline-block; text-decoration: none">Continue Shopping</a>
		</div>
	{:else}
		<div>
			{#each $basket as item, index}
				<div class="basket-item">
					<img
						src={item.img}
						alt={item.name}
						loading="lazy"
						decoding="async"
						onerror={(e) => (e.currentTarget!.src = PLACEHOLDER_IMG)}
					/>
					<div class="basket-item-info">
						<div class="basket-item-name">{item.name}</div>
						<div class="basket-item-price">£{item.price}</div>
					</div>
					<div class="basket-item-actions" style="display: flex; gap: 10px; align-items: center">
						<button class="remove-btn" type="button" onclick={() => basket.remove(index)}>Remove</button>
					</div>
				</div>
			{/each}
		</div>
		<div class="basket-summary">
			<h3>Order Summary</h3>
			<div class="basket-total">Total: £{$basket.reduce((s, i) => s + i.price, 0)}</div>
			<a href="https://www.instagram.com/ewaduszek_handmade" target="_blank" rel="noopener noreferrer" class="checkout-btn" style="display: inline-block; text-decoration: none">Proceed to Checkout Pre Order</a>
		</div>
	{/if}
</div>
