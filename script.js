// Yalnız Clock Gallery (Saat Qalereyası) üçün olan hissə
const gallerySlides = document.querySelectorAll('.gallery-slide');
const nextClockBtn = document.querySelector('.next-clock');
const prevClockBtn = document.querySelector('.prev-clock');
let galleryIndex = 0;

// Slaydı dəyişən əsas funksiya
function showSlide(index) {
    // Hazırkı aktiv slayddan "active" klassını silirik
    gallerySlides[galleryIndex].classList.remove('active');
    
    // Yeni indeksi hesablayırıq (Sona çatanda başa qayıtması üçün)
    galleryIndex = (index + gallerySlides.length) % gallerySlides.length;
    
    // Yeni slayda "active" klassını əlavə edirik
    gallerySlides[galleryIndex].classList.add('active');
}

// Növbəti düyməsinə klik
if (nextClockBtn) {
    nextClockBtn.addEventListener('click', () => {
        showSlide(galleryIndex + 1);
    });
}

// Əvvəlki düyməsinə klik
if (prevClockBtn) {
    prevClockBtn.addEventListener('click', () => {
        showSlide(galleryIndex - 1);
    });
}