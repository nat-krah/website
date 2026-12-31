const sideBar = document.querySelector('.sidebar-nav');

//When hidden button is presssed, hide it
document.addEventListener('click', function (e) {
    const hideBtn = e.target.closest('#sidebar-hide');
    if (!hideBtn) return;

    const isHidden = sideBar.classList.toggle('hidden');
    hideBtn.classList.toggle('flipped', isHidden);
});

//Highlight each element on the side
document.querySelectorAll('.project-frame').forEach((section) => {
    const link = document.querySelector(`.sidebar-nav a[href="#${section.id}"]`);
    if (!link) return;

    section.addEventListener('mouseenter', () => link.classList.add('active'));
    section.addEventListener('mouseleave', () => link.classList.remove('active'));
});

document.addEventListener('click', function (e){
    let vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0)
    if (vw > 870){ return }
    
    const sideBarHidden = sideBar.classList.contains('hidden');
    const mobileQuery = window.matchMedia('(max-width: 870px)');

    function syncSidebar() {
        sideBar.classList.toggle('hidden', mobileQuery.matches);
        document.querySelector('#sidebar-hide')?.classList.remove('flipped');
    }

    syncSidebar();                                       // on page load
    mobileQuery.addEventListener('change', syncSidebar); // when crossing 870px

    if (sideBarHidden && e.target.closest('.sidebar-icon-mobile')){
        sideBar.classList.remove('hidden');
    } else if (!(e.target.closest('.sidebar-nav'))){
        sideBar.classList.add('hidden');
    }
});