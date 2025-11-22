import Swiper from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

/**
 * Initialize a Swiper instance
 * @param {string} selector - CSS selector for the swiper container
 */
export function initSlider(selector) {
  const swiper = new Swiper(selector, {
    modules: [Navigation, Pagination],
    direction: 'horizontal',
    loop: true,
    
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  });
  
  console.log('Swiper initialized:', swiper);
  return swiper;
}
