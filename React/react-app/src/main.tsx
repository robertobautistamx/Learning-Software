import {createRoot} from 'react-dom/client';
import MyButton from './sites_web/Components/Buttons/button';

// Create a button element and add an event listener
const Button = MyButton();
if (Button ) {
    onclick = () => {
        alert("Button clicked!");
    };
} else {
    console.error("Failed to create button");
}

//forms and inputs
const form=document.createElement('form');
const input=document.createElement('input');
input.type='text';
input.placeholder='Enter your name';
form.appendChild(input);
form.onsubmit=(e)=>{
    e.preventDefault();
    alert(`Hello, ${input.value}!`);
};


const rootElement = document.getElementById('root');
if (rootElement) {
    createRoot(rootElement).render(MyButton());
} else {
    console.error("Root element not found");
}