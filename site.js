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

  const gallery = $('#gameplay');
  const [previous, next, close] = gallery.querySelectorAll('button');
  const cards = [...document.querySelectorAll('.cards button')];
  const covers = cards.map(button => button.querySelector('img'));
  const shots = [
    covers[0],
    {src:'assets/Airborne-Nitro.webp', alt:'Caldra jumping past a rival at 208 km/h with nitro active'},
    {src:'assets/Cockpit-Overtake.webp', alt:'Cockpit view between two rivals on the coastal straight'},
    covers[1],
    {src:'assets/Guardrail-Break.webp', alt:'Green Sova breaking through the guardrail above the sea'},
    covers[2],
    {src:'assets/VictoryResult.png', alt:'Race results and the victory reward'},
    {src:'assets/RewardsPanel.png', alt:'Daily streak and challenge rewards'}
  ];
  let currentShot = 0;
  function showShot(index) {
    currentShot = (index + shots.length) % shots.length;
    const {src, alt} = shots[currentShot];
    Object.assign(gallery.querySelector('img'), {src, alt});
    gallery.querySelector('output').value = (currentShot + 1) + ' / ' + shots.length;
  }
  cards.forEach((button, i) => {
    button.onclick = () => {
      showShot(shots.indexOf(covers[i]));
      gallery.showModal();
    };
  });
  previous.onclick = () => showShot(currentShot - 1);
  next.onclick = () => showShot(currentShot + 1);
  close.onclick = () => gallery.close();
  gallery.onkeydown = event => {
    if (event.key === 'ArrowLeft') previous.click();
    if (event.key === 'ArrowRight') next.click();
  };
  gallery.onclick = event => {
    if (event.target === gallery) gallery.close();
  };

  function carousel(selector, items, render) {
    let index = 0;
    $(selector).querySelectorAll('button').forEach((button, i) => {
      button.onclick = () => {
        index = (index + (i ? 1 : -1) + items.length) % items.length;
        render(items[index], index);
      };
    });
  }
  const scenes = [
    ['Torqen', $('#scene').alt, 'Drevakro Torqen'],
    ['Veyl', 'White Veyl with its crystal badge', 'Orvesqir Veyl'],
    ['Kest', 'Yellow Kest with its kingfisher badge', 'Talsryx Kest']
  ];
  carousel('.slides', scenes, ([file, description, model], index) => {
    $('.stage').dataset.frame = index;
    const photo = 'assets/' + file + 'Front';
    $('#scene').srcset = photo + '.webp 1280w, ' + photo + '.png 2400w';
    $('#scene').src = photo + '.webp';
    $('.slides .badge').src = 'assets/badges/' + file + '.png';
    $('#model').textContent = model;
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
    $('.identity .badge').src = 'assets/badges/' + model + '.png';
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
