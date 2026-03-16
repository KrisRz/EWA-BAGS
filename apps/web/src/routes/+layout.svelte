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

	<div class="prefooter">
		<div class="container usps">
			<div class="usp">
				<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
				<h3>Handmade in the UK</h3>
				<p>Every bag crafted with care in our London studio.</p>
			</div>
			<div class="usp">
				<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
				<h3>Secure Checkout</h3>
				<p>Fast, safe payments via PayPal.</p>
			</div>
			<div class="usp">
				<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
				<h3>UK Delivery</h3>
				<p>Carefully packaged and shipped across the UK.</p>
			</div>
		</div>
	</div>

	<footer>
		<div class="container footer-grid">
			<div class="footer-col footer-brand">
				<div class="footer-logo">EVA BAGS</div>
				<p>Luxury handmade bags and macrame designs crafted with love in London.</p>
				<div class="footer-social">
					<a href="https://www.instagram.com/ewaduszek_handmade" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
						<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
					</a>
					<a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
						<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
					</a>
				</div>
			</div>

			<div class="footer-col">
				<h4>Shop</h4>
				<ul>
					<li><a href="/shop-all">All Products</a></li>
					<li><a href="/bags-collection">Bags Collection</a></li>
					<li><a href="/macrame-collection">Macrame Collection</a></li>
					<li><a href="/basket">Your Basket</a></li>
				</ul>
			</div>

			<div class="footer-col">
				<h4>Help</h4>
				<ul>
					<li><a href="/contact">Contact Us</a></li>
					<li><a href="/shipping">Shipping & Returns</a></li>
					<li><a href="/faq">FAQ</a></li>
					<li><a href="/care-guide">Care Guide</a></li>
				</ul>
			</div>

			<div class="footer-col">
				<h4>Legal</h4>
				<ul>
					<li><a href="/terms">Terms & Conditions</a></li>
					<li><a href="/privacy">Privacy Policy</a></li>
					<li><a href="/cookies">Cookie Policy</a></li>
				</ul>
			</div>
		</div>

		<div class="container footer-bottom">
			<p>&copy; {new Date().getFullYear()} Eva Bags &middot; London, UK &middot; All rights reserved</p>
			<p class="footer-credit">Design by <a href="https://www.andywcv.com" target="_blank" rel="noopener noreferrer">Andy W</a></p>
		</div>
	</footer>
</div>
