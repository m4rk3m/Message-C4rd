/* script.js - extracted from original file */

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', function() {
// Add random slight movement to floating icons
const floatingIcons = document.querySelectorAll('.floating-icon');
floatingIcons.forEach((icon, index) => {
setInterval(() => {
const randomX = Math.random() * 10 - 5; // -5 .. 5
const randomY = Math.random() * 10 - 5;
// This will override the CSS transform from keyframes, producing a combined effect
icon.style.transform = `translate(${randomX}px, ${randomY}px)`;
}, 3000 + index * 500);
});

```
// Entrance animation for the main container
const container = document.querySelector('.container');
if (container) {
    // Small delay so initial styles take effect, then animate to visible
    setTimeout(() => {
        container.style.transition = 'all 1s ease-out';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 100);
}

// Add hover effect to appreciation items (keeps JS-driven color/border updates)
const appreciationItems = document.querySelectorAll('.appreciation-item');
appreciationItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.borderColor = '#22c55e';
        this.style.backgroundColor = '#f0fdf4';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.borderColor = '#bbf7d0';
        this.style.backgroundColor = '';
    });
});
```

});
