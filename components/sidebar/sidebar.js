function toggleActive(link) {
    let pages = document.getElementById('pages');
    for (let i = 0; i < pages.children.length; i++) {
        pages.children[i].classList.remove('active');
    };
    link.classList.toggle('active')
}

function showSideBar() {
    return `
        
    `
}