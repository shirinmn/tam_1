           //اسلایدر 

// دکمه‌های چپ و راست
const left_button  = document.getElementById('left');
const right_button = document.getElementById('right');

// همه اسلایدها (عکس + کپشن)
const images  = document.querySelectorAll('.image');
const captions = document.querySelectorAll('.caption');

let currentIndex = 0;

// نمایش اسلاید مشخص
function showSlide(index) {
    // مخفی کردن همه‌ی عکس‌ها
    images.forEach(img => img.classList.remove('active'));
    // مخفی کردن همه‌ی کپشن‌ها
    captions.forEach(cap => cap.classList.remove('active'));

    // نمایش عکس و کپشن انتخاب‌شده
    images[index].classList.add('active');
    captions[index].classList.add('active');

    currentIndex = index;
}

// اسلاید بعدی
function nextSlide() {
    let nextIndex = currentIndex + 1;
    if (nextIndex >= images.length) nextIndex = 0;
    showSlide(nextIndex);
}

// اسلاید قبلی
function prevSlide() {
    let prevIndex = currentIndex - 1;
    if (prevIndex < 0) prevIndex = images.length - 1;
    showSlide(prevIndex);
}

// رویداد کلیک دکمه‌ها
document.addEventListener('DOMContentLoaded', () => {

    const left_button  = document.getElementById('left');
    const right_button = document.getElementById('right');

    left_button.addEventListener('click', prevSlide);
    right_button.addEventListener('click', nextSlide);
});