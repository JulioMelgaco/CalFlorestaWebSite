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

// API Maps

window.initMap = function() {
    const localizacao = { lat: -20.46537785439242, lng: -45.538485018341106 }; 
    
    const mapa = new google.maps.Map(document.getElementById("map"), {
        zoom: 15,
        center: localizacao,
    });

    new google.maps.Marker({
        position: localizacao,
        map: mapa,
        title: "Cal Floresta"
    });
};