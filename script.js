const navbarToggle = document.querySelector('.navbar-toggle')

const navbarMenu = document.querySelector('.navbar-menu')

navbarToggle.addEventListener('click', () => { 
    navbarToggle.classList.toggle('active')
    navbarMenu.classList.toggle('active')   
})

const submenuToggle = document.querySelector('.submenu-toggle');

submenuToggle.addEventListener('click', (e) => {
    if (window.innerWidth <= 800) {
        e.preventDefault(); 
        const pai = submenuToggle.parentElement;
        pai.classList.toggle('active');
    }
});

