// Function to change background color sequentially on mouseover 
function changeBackgroundSequence() { 
    document.body.style.backgroundColor = 'Red'; 
 
    setTimeout(() => { 
        document.body.style.backgroundColor = 'Pink'; 
    }, 2000); 
 
setTimeout(() => { 
document.body.style.backgroundColor = 'Green'; 
}, 4000); 
setTimeout(() => { 
document.body.style.backgroundColor = 'Red'; 
}, 6000); 
} 
// Function to change input field background color on focus 
function highlightInput(element) { 
element.style.backgroundColor = 'lightyellow'; 
} 