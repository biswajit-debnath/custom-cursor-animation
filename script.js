const mainContainer = document.querySelector('main');
const cursor = document.getElementById('cursor');

mainContainer.addEventListener('mousemove', event => {
    gsap.to(cursor, {
        x: event.x,
        y: event.y
    })
})