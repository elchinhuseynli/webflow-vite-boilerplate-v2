console.log('Event collection loaded');

const body = document.body;
body.style.backgroundColor = '#f0f0f0';

const info = document.createElement('p');
info.textContent = 'This is a collection page handled by src/collections/event.js';
body.appendChild(info);
