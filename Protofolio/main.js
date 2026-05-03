const hamburger = document.getElementById('hamburger');
const navUl = document.querySelector('nav ul');

hamburger.addEventListener('click', () => {
hamburger.classList.toggle('active');
navUl.classList.toggle('open');
});

document.querySelectorAll('nav ul li a').forEach(link => {
link.addEventListener('click', () => {
hamburger.classList.remove('active');
navUl.classList.remove('open');
});
});