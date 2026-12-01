const slider = document.querySelector('.slider');
const prevButton = document.querySelector('.prev-button');
const nextButton = document.querySelector('.next-button');
const slides = Array.from(slider.querySelectorAll('img'));
const slideCount = slides.length;
let slideIndex = 0;

let autoSlideInterval = setInterval(showNextSlide, 3000);

function resetTimer() {
  clearInterval(autoSlideInterval);
  autoSlideInterval = setInterval(showNextSlide, 3000);
}


prevButton.addEventListener('click', function() {
  showPreviousSlide();
  resetTimer();
});

nextButton.addEventListener('click', function() {
  showNextSlide();
  resetTimer();
});

function showPreviousSlide() {
  slideIndex = (slideIndex - 1 + slideCount) % slideCount;
  updateSlider();
}

function showNextSlide() {
  slideIndex = (slideIndex + 1) % slideCount;
  updateSlider();
}

function updateSlider() {
  slides.forEach((slide, index) => {
    if (index === slideIndex) {
      slide.style.display = 'block';
    } else {
      slide.style.display = 'none';
    }
  });
}

updateSlider();
function openFullscreenImage(element) {
  const fullscreenContainer = document.getElementById('fullscreen-container');
  const fullscreenImage = document.getElementById('fullscreen-image');
  fullscreenImage.src = element.src;
  fullscreenContainer.style.display = 'block';
}

function closeFullscreenImage() {
  const fullscreenContainer = document.getElementById('fullscreen-container');
  fullscreenContainer.style.display = 'none';
}

window.onscroll = function() {
  scrollFunction();
};

function scrollFunction() {
  if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
      document.getElementById('scrollToTopButton').style.display = 'block';
  } else {
      document.getElementById('scrollToTopButton').style.display = 'none';
  }
}

document.getElementById('scrollToTopButton').addEventListener('click', function() {
  scrollToTop();
});

function scrollToTop() {
  const scrollStep = -window.scrollY / 15;
  const scrollInterval = setInterval(function() {
      if (window.scrollY !== 0) {
          window.scrollBy(0, scrollStep);
      } else {
          clearInterval(scrollInterval);
      }
  }, 15);
}
// =========================================
// АВТОМАТИЧЕСКАЯ КАПЧА
// =========================================
let generatedCaptcha = '';

// Функция создания случайного кода из 5 символов
function generateCaptcha() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // Убрали похожие символы (0, O, 1, I)
  generatedCaptcha = '';
  for (let i = 0; i < 5; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    generatedCaptcha += chars[randomIndex];
  }
  document.getElementById('captcha-code').textContent = generatedCaptcha;
}


generateCaptcha();


document.getElementById('refresh-captcha').addEventListener('click', generateCaptcha);


document.querySelector('.obratnuj-zvonok').addEventListener('submit', function(event) {
  const userInput = document.getElementById('captcha-input').value.toUpperCase();
  if (userInput !== generatedCaptcha) {
    event.preventDefault(); 
    alert('Неверный код с картинки! Попробуйте еще раз.');
    generateCaptcha(); 
    document.getElementById('captcha-input').value = ''; 
  }
});

// =========================================
// АВТОЗАПОЛНЕНИЕ ЗАКАЗА ПРИ КЛИКЕ НА КАРТОЧКУ
// =========================================
function selectToy(toyName) {
  // Находим поле «Какую игрушку хотите заказать?»
  const messageInput = document.querySelector('input[name="message"]');
  // Вписываем туда название и цену выбранной игрушки
  messageInput.value = 'Хочу заказать: ' + toyName;
  // Плавно прокручиваем страницу вниз к форме заказа
  document.getElementById('section3').scrollIntoView({ behavior: 'smooth' });
}
