const $ = selector => document.querySelector(selector);
const menu = $('#menu');
if (menu) {
  function toggleMenu(open) {
    $('#nav').classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
  }
  menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true');
  $('#nav').onclick = () => toggleMenu(false);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') toggleMenu(false);
  });

  const trailer = $('dialog');
  const video = $('video');
  $('#play').onclick = () => {
    trailer.showModal();
    video.play().catch(() => {}); // Native controls remain available.
  };
  trailer.onclick = event => {
    if (event.target !== video) trailer.close();
  };
  trailer.onclose = () => video.pause();

  function carousel(selector, items, render) {
    let index = 0;
    $(selector).querySelectorAll('button').forEach((button, i) => {
      button.onclick = () => {
        index = (index + (i ? 1 : -1) + items.length) % items.length;
        render(items[index], index);
      };
    });
  }
  carousel('.slides', [
    ['TorqenFront', $('#scene').alt],
    ['VeylFront', 'White Orvesqir Veyl with its crystal badge'],
    ['KestFront', 'Yellow Talsryx Kest with its kingfisher badge']
  ], ([file, description], index) => {
    $('#scene').src = 'assets/' + file + '.webp';
    $('#scene').alt = description;
    $('#current').textContent = '0' + (index + 1);
    $('.track').style.setProperty('--x', index * 100 + '%');
  });

  const cars = ['Drevakro Torqen','Sorukevra Nivra','Keldryvo Seln','Brontvek Rusk',
    'Zenkavri Rynzo','Orvesqir Veyl','Talsryx Kest','Ravexori Caldra','Vantyrek Sova','Oryndavo Auvex'];
  let selected = cars[0];
  let angle = 'Front';
  function showCar() {
    const model = selected.split(' ')[1];
    $('#car').src = 'assets/' + model + (angle === 'Cockpit' ? 'Hub' : angle) + '.webp';
    $('#car').alt = selected + ' ' + angle + ' view';
    $('#name').textContent = selected;
  }
  carousel('.viewer', cars, name => {
    selected = name;
    showCar();
  });
  const views = document.querySelectorAll('#views button');
  views.forEach(button => button.onclick = () => {
    angle = button.textContent;
    views.forEach(view => view.setAttribute('aria-pressed', String(view === button)));
    showCar();
  });
}
