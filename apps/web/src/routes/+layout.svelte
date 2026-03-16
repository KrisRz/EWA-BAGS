<script lang="ts">
import '../app.css';
import { browser } from '$app/environment';
import { basket } from '$lib/stores/basket';

let { children } = $props();

$effect(() => {
  if (browser) {
    basket.init();
    if (import.meta.env.VITE_ENABLE_AMPLIFY === 'true') {
      import('$lib/amplify');
    }
  }
});
</script>

<div class="eva">
	<header>
		<div class="container" style="display: flex; align-items: center; justify-content: space-between">
			<a href="/" class="brand">
				<div class="brand__title">EVA BAGS</div>
				<div class="brand__subtitle">Handmade London Design</div>
			</a>
			<nav class="menu" aria-label="primary" style="display: flex; gap: 20px; align-items: center">
				<a href="/">Home</a>
				<a href="/bags-collection">Bags Collection</a>
				<a href="/macrame-collection">Macramé Collection</a>
				<a href="/shop-all">Shop All</a>
				<a href="/contact">Contact</a>
				<a href="/basket" id="basket-link">Basket ({$basket.length})</a>
			</nav>
		</div>
	</header>

	<main id="main-content">
		{@render children?.()}
	</main>

	<footer>
		<div class="container usps footer-usps">
			<div class="usp">
				<h3>Handmade in the UK</h3>
				<p>Every bag crafted with care in our London studio.</p>
			</div>
			<div class="usp">
				<h3>Premium Materials</h3>
				<p>We use only the best product and macramé cords.</p>
			</div>
			<div class="usp">
				<h3>PayPal Secure Checkout</h3>
				<p>Fast, safe and easy payments via PayPal.</p>
			</div>
		</div>
		<div class="footer-copy">
			© {new Date().getFullYear()} Eva Bags Handmade Bags · UK delivery only · Full design by
			<a href="https://www.andywcv.com" target="_blank" rel="noopener noreferrer" style="color: #666; text-decoration: underline">Andy W</a>
		</div>
	</footer>
</div>
