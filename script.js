const mainContainer = document.querySelector('main');
const cursor = document.getElementById('cursor');
const image = document.querySelector('.image');

mainContainer.addEventListener('mousemove', event => {
    gsap.to(cursor, {
        x: event.x,
        y: event.y,
        duration: 1,
        ease: "back.out"
    })
});

image.addEventListener('mouseenter', () => {
    cursor.innerHTML = 'Learn More';
    gsap.to(cursor, {
        scale: 2,
        backgroundColor: '#ffffff8a'
    });
});

image.addEventListener('mouseleave', () => {
    cursor.innerHTML = '';
    gsap.to(cursor, {
        scale: 1,
        backgroundColor: '#fff',
    });
});