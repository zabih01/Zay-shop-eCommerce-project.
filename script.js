 document.addEventListener('DOMContentLoaded', function() {
                const track = document.querySelector('.slider-track');
                const slides = document.querySelectorAll('.slide');
                const prevBtn = document.querySelector('.slider-btn.prev');
                const nextBtn = document.querySelector('.slider-btn.next');
                let currentIndex = 0;
                const totalSlides = slides.length;
                function updateSlider() {
                    track.style.transform = `translateX(-${currentIndex * 100}%)`;
                }
                nextBtn.addEventListener('click', () => {
                    currentIndex = (currentIndex + 1) % totalSlides;
                    updateSlider();
                });
                prevBtn.addEventListener('click', () => {
                    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
                    updateSlider();
                });
                // Optional: swipe support for mobile
                let startX = 0;
                track.addEventListener('touchstart', (e) => {
                    startX = e.touches[0].clientX;
                });
                track.addEventListener('touchend', (e) => {
                    let endX = e.changedTouches[0].clientX;
                    if (startX - endX > 50) nextBtn.click();
                    else if (endX - startX > 50) prevBtn.click();
                });
            });