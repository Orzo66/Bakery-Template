document.addEventListener('DOMContentLoaded', () => {
	// --- Mobile Menu Toggle ---
	const menuToggle = document.querySelector('.mobileMenuToggle');
	const primaryNav = document.getElementById('navBar');

	if (menuToggle && primaryNav) {
		menuToggle.addEventListener('click', () => {
			// Toggle an 'is-active' class on the nav
			primaryNav.classList.toggle('is-active');

			// Toggle an 'is-open' class on the button for animation purposes
			menuToggle.classList.toggle('is-open');
		});
	}

	// --- Dynamic Copyright Year ---
	// Finds the span with the class 'copyright' and updates the year
	const copyrightElement = document.querySelector('.copyright');
	if (copyrightElement) {
		const currentYear = new Date().getFullYear();
		copyrightElement.innerHTML = `© ${currentYear} Ring & Roast Bakery.<br>All rights reserved.`;
	}
});
