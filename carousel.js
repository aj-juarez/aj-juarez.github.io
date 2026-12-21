// Arrow buttons for the photo carousels. Swiping works without this file.
document.querySelectorAll('.carousel').forEach(function (carousel) {
  var strip = carousel.querySelector('.strip');
  var buttons = carousel.querySelectorAll('button');
  var photos = Array.from(strip.children);
  var current = 0;
  var timer;

  function end() { return strip.scrollWidth - strip.clientWidth; }
  function position(i) { return Math.min(photos[i].offsetLeft - photos[0].offsetLeft, end()); }
  function update() {
    buttons[0].disabled = current === 0;
    buttons[1].disabled = position(current) >= end() - 5;
  }
  // After a swipe settles, work out which photo is in front.
  function settle() {
    current = Math.max(0, photos.findIndex(function (p, i) { return position(i) >= strip.scrollLeft - 5; }));
    update();
  }

  buttons.forEach(function (button) {
    button.hidden = false;
    button.addEventListener('click', function () {
      current = Math.max(0, Math.min(photos.length - 1, current + Number(button.dataset.step)));
      strip.scrollTo({ left: position(current) });
      update();
    });
  });
  strip.addEventListener('scroll', function () {
    clearTimeout(timer);
    timer = setTimeout(settle, 200);
  });
  window.addEventListener('resize', settle);
  update();
});
