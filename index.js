const bars = document.getElementById('menuBar')
const cross = document.getElementById('menuCross')
const navLinks = document.getElementById('navLinks')
bars.addEventListener('click', () => {
    navLinks.classList.add('active')
})
cross.addEventListener('click', () => {
    navLinks.classList.remove('active')
})

const testimonials = document.querySelectorAll('.testimonialCard');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');

let index = 0;

function showTestimonial(i) {
  testimonials.forEach(card => card.classList.remove('active'));
  testimonials[i].classList.add('active');
}

nextBtn.addEventListener('click', () => {
  index = (index + 1) % testimonials.length;
  showTestimonial(index);
});

prevBtn.addEventListener('click', () => {
  index = (index - 1 + testimonials.length) % testimonials.length;
  showTestimonial(index);
});


