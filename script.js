const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const reveals = document.querySelectorAll('.reveal');

// NAVBAR
hamburger.addEventListener('click', () => {
	navLinks.classList.toggle('show');
});

// SCROLL ANIMATION
function revealOnScroll() {
	reveals.forEach((el) => {
		const windowHeight = window.innerHeight;
		const elementTop = el.getBoundingClientRect().top;
		const revealPoint = 100;

		if (elementTop < windowHeight - revealPoint) {
			el.classList.add('active');
		}
	});
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);
