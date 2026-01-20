let currentPage = 1;

function changePage(pageNum, element) {
    const totalPages = 3; 

    // 1. Logika untuk menangani 'prev' dan 'next'
    if (pageNum === 'prev') {
        if (currentPage > 1) {
            currentPage--;
        } else {
            return; 
        }
    } else if (pageNum === 'next') {
        if (currentPage < totalPages) {
            currentPage++;
        } else {
            return; 
        }
    } else {
        currentPage = pageNum;
    }

    // 2. Sembunyikan semua konten halaman
    const pages = document.querySelectorAll('.page-content');
    pages.forEach(p => p.style.display = 'none');

    // 3. Tampilkan halaman yang aktif
    const targetPage = document.getElementById('page-' + currentPage);
    if (targetPage) {
        targetPage.style.display = 'block';
    }

    // 4. Update class 'active' pada elemen navigasi
    const navItems = document.querySelectorAll('.custom-pagination .page-item');
    navItems.forEach(li => li.classList.remove('active'));

    const targetLi = Array.from(navItems).find(li => 
        li.textContent.trim() == currentPage
    );
    
    if (targetLi) {
        targetLi.classList.add('active');
    }

    // 5. Scroll smooth
    window.scrollTo({ top: 200, behavior: 'smooth' });

   
   }