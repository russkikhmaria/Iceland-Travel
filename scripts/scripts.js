$(document).ready(function () {
  new WOW({
    boxClass: 'wow', // класс, который добавляется к элементам
    animateClass: 'animate__animated', // класс анимации
    offset: 150, // отступ от низа окна перед запуском
    mobile: true, // включить на мобильных
    live: true, // отслеживать новые элементы
  }).init();

  $(function () {
    let $items = $('.tour__program-item'),
      itemAmt = $items.length,
      currentIndex = 0,
      autoSlide;
    function cycleItems() {
      $items.hide().removeClass('active');
      const $item = $items.eq(currentIndex);
      $item.css('display', 'inline-block').addClass('active');
      updatePicture($item);
    }
    function updatePicture($activeItem) {
      $('.tour-day-picture').addClass('d-none');
      // Найдем класс дня у активного слайда, например dayone, daytwo и т.д.
      const classes = $activeItem.attr('class').split(/\s+/);
      const dayClass = classes.find(function (c) {
        return c.startsWith('day');
      });
      if (dayClass) {
        $('.tour-day-picture_' + dayClass).removeClass('d-none');
      }
    }
    function goToNext() {
      currentIndex = (currentIndex + 1) % itemAmt;
      cycleItems();
    }
    function goToPrev() {
      currentIndex = (currentIndex - 1 + itemAmt) % itemAmt;
      cycleItems();
    }
    autoSlide = setInterval(goToNext, 5000);
    $('.next').on('click', function () {
      clearInterval(autoSlide);
      goToNext();
    });
    $('.prev').on('click', function () {
      clearInterval(autoSlide);
      goToPrev();
    });
    // Инициализация
    cycleItems();
  });

  //слайдер с отзывами

  let currentIndexReview = 0;
  let itemsReview = $('.review');
  let itemAmtReview = itemsReview.length;

  const buttonPrev = $('.prevReview');
  const buttonNext = $('.nextReview');

  // Начальные стили
  buttonPrev.css({ 'border-color': '#a4a4a4' });
  buttonPrev.find('svg').css({ fill: '#a4a4a4' });

  // Функция обновления слайда
  function cycleItemsReview() {
    itemsReview.hide().removeClass('active');
    let itemReview = itemsReview.eq(currentIndexReview);
    itemReview.css('display', 'inline-block').addClass('active');
    updateControls();
  }

  // Функция обновления кнопок
  function updateControls() {
    // prev
    if (currentIndexReview <= 0) {
      buttonPrev
        .css('border-color', '#a4a4a4')
        .find('svg')
        .css('fill', '#a4a4a4');
    } else {
      buttonPrev.css('border-color', 'black').find('svg').css('fill', 'black');
    }

    // next
    if (currentIndexReview >= itemAmtReview - 1) {
      buttonNext
        .css('border-color', '#a4a4a4')
        .find('svg')
        .css('fill', '#a4a4a4');
    } else {
      buttonNext.css('border-color', 'black').find('svg').css('fill', 'black');
    }
  }

  // Автопрокрутка
  let autoSlideReview = setInterval(nextSlide, 7000);

  function nextSlide() {
    currentIndexReview = Math.min(currentIndexReview + 1, itemAmtReview - 1);
    cycleItemsReview();
  }

  function prevSlide() {
    currentIndexReview = Math.max(currentIndexReview - 1, 0);
    cycleItemsReview();
  }

  // Кнопки
  buttonNext.click(function () {
    clearInterval(autoSlideReview);
    nextSlide();
  });

  buttonPrev.click(function () {
    clearInterval(autoSlideReview);
    prevSlide();
  });

  // Запуск
  cycleItemsReview();

  //Функции
//   //Бургерное меню

$(document).ready(function() {
    const $burger = $('#burger');
    const $menu = $('#menu-adaptive');
    const $checkbox = $('#burger-checkbox');

    // Основной toggle: на изменение checkbox (label/SVG toggles его)
    $checkbox.on('change', function() {
        console.log('Checkbox changed to:', this.checked ? 'checked (open)' : 'unchecked (close)'); // Дебаг
        
        if (this.checked) {
            $menu.addClass('open').show(); // show() как fallback, если CSS не сработал
        } else {
            $menu.removeClass('open').hide(); // hide() fallback
        }

        // ARIA для доступности (добавьте в HTML: aria-expanded="false" на #burger)
        const isOpen = this.checked;
        $burger.attr('aria-expanded', isOpen);
        $burger.attr('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
    });

    // Закрытие по клику на ЛЮБУЮ ССЫЛКУ в адаптивном меню (делегировано, работает без классов)
    $menu.on('click', 'a', function(e) {
        console.log('Клик по ссылке в меню:', this.href); // Дебаг: покажет href, напр. "#about__iceland"
        
        // Uncheck checkbox — это триггерит 'change' и закроет меню
        $checkbox.prop('checked', false).trigger('change');
        
        // Остановка propagation, если есть конфликты (smooth-scroll и т.д.)
        e.stopPropagation();
        
        // Для якорных ссылок (#id): preventDefault + manual smooth scroll ПОСЛЕ закрытия
        if (this.hash) { // this.hash = "#about__iceland"
            e.preventDefault();
            // Ждём закрытия (setTimeout для анимации)
            setTimeout(function() {
                const target = $(this.hash); // $("[id='about__iceland']")
                if (target.length) {
                    $('html, body').animate({
                        scrollTop: target.offset().top - 80 // -80 для отступа под header
                    }, 600, 'swing'); // Smooth scroll 600ms
                }
            }.bind(this), 300); // 300ms задержка для закрытия меню
        }
        
        // ARIA сброс
        $burger.attr('aria-expanded', 'false');
        $burger.attr('aria-label', 'Открыть меню');
        
        console.log('После клика: Checkbox checked?', $checkbox.is(':checked')); // Дебаг: должно быть false
    });

    // Закрытие по клику на .close (если добавите кнопку закрытия в меню)
    // $menu.find('.close').on('click', function(e) { ... }); — раскомментируйте, если нужно

    // Закрытие при клике вне меню (полезно на десктопе/таблете)
    $(document).on('click', function(e) {
        if (!$burger.is(e.target) && $burger.has(e.target).length === 0 && 
            !$menu.is(e.target) && $menu.has(e.target).length === 0) {
            console.log('Клик вне меню — закрываем'); // Дебаг
            $checkbox.prop('checked', false).trigger('change');
            $burger.attr('aria-expanded', 'false');
            $burger.attr('aria-label', 'Открыть меню');
        }
    });

    // Инициализация: если меню открыто при загрузке (редко)
    if ($checkbox.is(':checked')) {
        $menu.addClass('open').show();
        $burger.attr('aria-expanded', 'true');
        $burger.attr('aria-label', 'Закрыть меню');
    }

    // Дебаг при загрузке
    console.log('Инициализация: Ссылок в #menu-adaptive:', $menu.find('a').length); // Должно быть 4
    console.log('Checkbox initial state:', $checkbox.is(':checked')); // false
});

  //Книпки забронировать и смотреть (из первого блока)

  $('.btn__booking').click(function () {
    $('.booking-journey')[0].scrollIntoView({ behavior: 'smooth' });
  });
  $('#btn__watch').click(function () {
    $('.travel__video')[0].scrollIntoView({ behavior: 'smooth' });
  });

  //Кнопкa смотреть (для видео)
  $(document).ready(function () {
    const video = $('.iceland__video');
    const preview = $('.travel__video-img');
    const btn = $('#travel__video-btn');

    btn.click(function () {
      preview.css('display', 'none'); // скрываем превью
      video.css('display', 'block'); // показываем видео

      // добавляем autoplay только если его ещё нет
      if (!video.attr('src').includes('autoplay=1')) {
        const src = video.attr('src');
        video.attr(
          'src',
          src + (src.includes('?') ? '&autoplay=1' : '?autoplay=1')
        );
      }

      btn.css('display', 'none'); // скрываем кнопку
    });
  });

  //Открывающиеся фотки

  $(document).ready(function () {
    $('.popup-gallery').magnificPopup({
      delegate: 'a',
      type: 'image',
      tLoading: 'Loading image #%curr%...',
      mainClass: 'mfp-img-mobile',
      gallery: {
        enabled: true,
        navigateByImgClick: true,
        preload: [0, 1], // Will preload 0 - before current, and 1 after the current image
      },
      image: {
        tError: '<a href=" ">The image #%curr%</a> could not be loaded.',
        titleSrc: function (item) {
          return item.el.attr('title');
        },
      },
    });
  });

  //маска номера для телефона
  let phone = $('#clientPhone');
  phone.mask('+375 ( 00 ) 000-00-00');
  //

  //Выбор количества человек в форме
  let choiceOfNumber = $('.radioInput');
  let num = 0;

  function bgwhite(event) {
    const target = $(event.target);
    $('.for-people.invalid-tooltip').removeClass('d-block');
    if (
      target.is(
        choiceOfNumber
          .css('background-color', 'transparent')
          .css('color', 'white')
          .css('border-color', 'white')
      )
    ) {
      target
        .css('background-color', 'white')
        .css('color', '#2c2c2c')
        .css('border-color', 'white');
    }
    num = target[0].innerText;
  }

  choiceOfNumber.click(bgwhite);

  //Отправка формы
  let bookingInfoForm = $('.booking-journey');
  let loader = $('.loader');
  let toBookBtn = $('#toBookBtn');
  let clientName = $('#clientName');
  let forHide = $('.forHide');
  //
  //
  toBookBtn.on('click', function () {
    if (clientName.val() && (num > 0 || num === '7+') && phone.val()) {
      //вставлем лоадер
      loader.css('display', 'flex');
      $.ajax({
        method: 'POST',
        url: 'https://testologia.ru/checkout',
        data: {
          name: clientName.val(),
        },
      }).done(function (message) {
        //скрываем лоадер
        loader.hide();
        if (
          message &&
          message.hasOwnProperty('success') &&
          message.success === 1
        ) {
          forHide.addClass('d-none');
          $('.success-order').css('display', 'flex');
          num = 0;
        }
        if (
          message &&
          message.hasOwnProperty('success') &&
          message.success === 0
        ) {
          swal(
            'Упс...Что-то пошло не так',
            'Ваша заявка не отправлена, попробуйте ещё раз',
            'error'
          );

          bookingInfoForm.removeClass('was-validated');
        }
      });
    }
  });

  //Валидация
  $('.needs-validation').each(function () {
    $(this).on('submit', function (event) {
      if (!this.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }
      $(this).addClass('was-validated');
    });
  });

  //Проверка квадратиков с количеством людей
  toBookBtn.on('click', function () {
    if (num === 0) {
      choiceOfNumber.css('border-color', '#dc3545');
      $('.for-people.invalid-tooltip').addClass('d-block');
    }
  });

  new WOW({
    animateClass: 'animated',
  }).init();

  $('.close-success-order').click(function () {
    $('.success-order').css('display', 'none');
    forHide.removeClass('d-none').addClass('d-block');
    bookingInfoForm[0].reset();
    choiceOfNumber.css('background-color', 'transparent').css('color', 'white');
    bookingInfoForm.removeClass('was-validated');
  });
  $('#btn-back-to-main').click(function () {
    $('.success-order').css('display', 'none');
    forHide.removeClass('d-none').addClass('d-block');
    bookingInfoForm[0].reset();
    choiceOfNumber.css('background-color', 'transparent').css('color', 'white');
    bookingInfoForm.removeClass('was-validated');
    $('.header')[0].scrollIntoView({ behavior: 'smooth' });
  });

  //Интересные места Исландиию Переключение кнопок на карте

  $(function () {
    $('.map-point').on('click', function () {
      const classes = $(this).attr('class').split(/\s+/);
      // Найти класс вида map-pointX, где X — номер
      const pointClass = classes.find(function (c) {
        return /^map-point\d+$/.test(c);
      });
      if (!pointClass) return;
      const pointNum = pointClass.replace('map-point', '');
      // Удаляем активные классы
      $('.about__place.activeItem').removeClass('activeItem');
      $('.map-point.activeMapPoint').removeClass('activeMapPoint');
      // Добавляем активные классы нужным элементам
      $('.place' + pointNum).addClass('activeItem');
      $('.' + pointClass).addClass('activeMapPoint');
    });
  });
   });
