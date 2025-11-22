import './page-home.css';
import { greet } from '../../components/greet';
import { initSlider } from '../../components/slider';

console.log('Home page loaded');

// Example interaction
const heading = document.querySelector('h1');
if (heading) {
  heading.textContent = 'Home Page Active (Vite)';
  heading.classList.add('active');
}

greet('Visitor');

// Initialize slider if element exists
if (document.querySelector('.swiper')) {
  initSlider('.swiper');
}
