export function greet(name) {
  console.log(`Hello, ${name}! from a shared component.`);
  const element = document.createElement('div');
  element.textContent = `Hello, ${name}! (Component)`;
  element.style.border = '1px solid #ccc';
  element.style.padding = '10px';
  element.style.marginTop = '10px';
  document.body.appendChild(element);
}
