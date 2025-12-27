document.addEventListener('DOMContentLoaded', function () {
    const toggleBtn = document.getElementById('toggle-toc');
    const tocContents = document.getElementById('toc-contents');
    const hamburgerIcon = document.querySelector('.hamburger-icon');
    const closeIcon = document.querySelector('.close-icon');
    const navitem = document.querySelectorAll('.navitem');
    let isExpanded = false;

    navitem.forEach(function (item) {
        item.addEventListener('click', function () {
            if (isExpanded) {
                tocContents.classList.toggle('expand');
                hamburgerIcon.style.display = 'block';
                closeIcon.style.display = 'none';
                isExpanded = false;
                toggleBtn.setAttribute('aria-expanded', isExpanded);
                console.log('clicked nav item', true);
            }
        });
    });

    toggleBtn.addEventListener('click', function () {
        isExpanded = !isExpanded;
        tocContents.classList.toggle('expand');
        toggleBtn.classList.toggle('rotated');

        if (isExpanded) {
            hamburgerIcon.style.display = 'none';
            closeIcon.style.display = 'block';
        } else {
            hamburgerIcon.style.display = 'block';
            closeIcon.style.display = 'none';
        }

        toggleBtn.setAttribute('aria-expanded', isExpanded);
        console.log('isexpanded', isExpanded);
    });
});
