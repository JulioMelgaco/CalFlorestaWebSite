const navbarToggle = document.querySelector('.navbar-toggle')

const navbarMenu = document.querySelector('.navbar-menu')

navbarToggle.addEventListener('click', () => { /*Quando clicar vai adicionar a classe active no css*/
    navbarToggle.classList.toggle('active')
    navbarMenu.classList.toggle('active')   
})