document.addEventListener("DOMContentLoaded", () => {
  const ph = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="100%" height="100%" fill="%23e5e7eb"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="%236b7280" font-size="24">Imagen</text></svg>';

  const normalize = (s) => (s || '')
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();

  const imgMap = {
    [normalize('Lámparas Colgantes')]: 'Imagenes categorias/Lamparas Colgantes.jpg',
    [normalize('Esferas de Cristal')]: 'Imagenes categorias/Esferas de Cristal.webp',
    [normalize('Iluminación Smart WiFi')]: 'Imagenes categorias/Iluminacion Smart WiFi.jpg',
    [normalize('Lámparas LED Sobrespuestas')]: 'Imagenes categorias/Lamparas LED Sobrepuestas.webp',
    [normalize('Alumbrado Público')]: 'Imagenes categorias/Luminaria Alumbrado Público.webp',
    [normalize('Equipos de Emergencia')]: 'Imagenes categorias/Equipos de emergencia.webp',
    [normalize('Foco Proyector de área')]: 'Imagenes categorias/Foco Proyector de área.jpg',
    [normalize('Cintas LED Impermeables')]: 'Imagenes categorias/cintas LED impermeables.jpg',
    [normalize('Fuentes de Poder')]: 'Imagenes categorias/Fuente Poder Conmutada.webp',
    [normalize('Perfiles para Cinta LED')]: 'Imagenes categorias/Perfiles Cinta Led.jpg',
    [normalize('Lineales LED')]: 'Imagenes categorias/Lineales Led.webp',
    [normalize('Aplique Sobrepuesto Dirigible Porta Ampolleta')]: 'Imagenes categorias/Aplique Sobrepuesto Dirigible porta ampolleta.webp',
    [normalize('Aplique Interior Led')]: 'Imagenes categorias/Aplique interior led.webp',
    [normalize('Aplique Led Exterior')]: 'Imagenes categorias/Aplique led exterior.jpg',
    [normalize('Iluminación Led Solar')]: 'Imagenes categorias/Iluminacion led solar.webp',
    [normalize('Guirnaldas Porta Ampolleta')]: 'Imagenes categorias/guirnaldas porta ampolletas.jpg',
    [normalize('Faroles y estacas para Jardín')]: 'Imagenes categorias/Faroles y estacas para jardin.jpg',
    [normalize('Focos Riel Magnéticos y accesorios')]: 'Imagenes categorias/Focos riel Magneticos y accesorios.webp',
    [normalize('Focos Riel Monofásicos porta ampolleta')]: 'Imagenes categorias/Focos riel monofasico porta ampolleta.webp',
    [normalize('Foco Riel Monofásico Led Integrado')]: 'Imagenes categorias/Foco Riel monofasico led integrado.webp',
    [normalize('Accesorios Riel Monofásico Convencional')]: 'Imagenes categorias/accesorios riel monofasico convencional.jpg',
    [normalize('Accesorios Riel Monofásico Modelo Procyon')]: 'Imagenes categorias/Accesorios riel monofasico modelo procyon.webp',
    // Want
    [normalize('Blancos Metal')]: 'Imagenes categorias/Blancos metal.webp',
    [normalize('Plasteado/Blanco Metal')]: 'Imagenes categorias/PlasteadosBlanco metal enchufes.jpg',
    [normalize('Plasteado/Negro Metal')]: 'Imagenes categorias/Plasteados negro metal enchufes.jpg',
    [normalize('Dorado Metal')]: 'Imagenes categorias/Dorados metal.jpeg',
    [normalize('Blanco PC')]: 'Imagenes categorias/Blanco PC.jpg',
    [normalize('Módulos Want')]: 'Imagenes categorias/Modulos want enchufe.jpg',
    // Stanford
    [normalize('Interruptores, Tomacorrientes y Módulos')]: 'Imagenes categorias/Interruptores tomacorrientes y modulos.png',
    [normalize('Electricidad')]: 'Imagenes categorias/Electricidad.webp',
    [normalize('Cajas Derivación')]: 'Imagenes categorias/Caja derivacion.jpg',
    [normalize('Enchufes Industriales')]: 'Imagenes categorias/enchufe industrial.jpg',
    [normalize('Caja de Piso Pop-Up Metálicos')]: 'Imagenes categorias/Caja de Piso Pop-Up Metálicos.jpg',
    [normalize('Automáticos y diferenciales')]: 'Imagenes categorias/Automáticos y diferenciales.png',
    [normalize('Cables y cordones')]: 'Imagenes categorias/Cables y cordones.webp',
    [normalize('Herramientas Crown')]: 'Imagenes categorias/Herramientas Crown.webp',
    [normalize('Ferretería Eléctrica')]: 'Imagenes categorias/Ferretería Eléctrica.webp'
  };

  document.querySelectorAll('.card[data-category] img[data-placeholder]').forEach(img => {
    const card = img.closest('.card');
    const cat = normalize(card?.getAttribute('data-category'));
    const src = imgMap[cat];
    if (src) {
      img.loading = 'lazy';
      img.src = src;
      img.onerror = () => { img.src = ph; };
    } else {
      img.src = ph;
    }
  });
  const LED_DEFAULT = [
    'Cintas LED Impermeables',
    'Fuentes de Poder',
    'Perfiles para Cinta LED',
    'Lineales LED'
  ];

  const createDropdown = ({containerSelector, linkId, dropdownId, source, targetHash}) => {
    const container = document.querySelector(containerSelector);
    const link = document.getElementById(linkId);
    const dropdown = document.getElementById(dropdownId);
    const content = dropdown ? dropdown.querySelector('.dropdown-content') : null;
    if (!container || !link || !dropdown || !content) return;

    const open = () => {
      if (container.classList.contains('open')) return;
      const items = source();
      content.innerHTML = '';
      items.forEach(name => {
        const btn = document.createElement('button');
        btn.className = 'dropdown-item';
        btn.textContent = name;
        btn.addEventListener('click', () => {
          const onIndex = !!document.querySelector('.card[data-category]');
          if (onIndex) {
            const card = Array.from(document.querySelectorAll('.card[data-category]'))
              .find(c => (c.getAttribute('data-category') || '').trim() === name.trim());
            if (card) {
              document.querySelectorAll('.card').forEach(c=>c.classList.remove('active'));
              card.classList.add('active');
              card.scrollIntoView({behavior:'smooth', block:'center'});
            }
          } else {
            localStorage.setItem('categoriaSeleccionada', name);
            window.location.href = `index.html#${targetHash}`;
          }
          close();
        });
        content.appendChild(btn);
      });
      container.classList.add('open');
      if (dropdown.hasAttribute('hidden')) dropdown.removeAttribute('hidden');
      document.addEventListener('click', onDoc, { once: true });
    };
    const close = () => container.classList.remove('open');
    const onDoc = (e) => {
      if (!container || container.contains(e.target)) {
        document.addEventListener('click', onDoc, { once: true });
        return;
      }
      close();
    };
    link.addEventListener('click', (e) => {
      e.preventDefault();
      if (container.classList.contains('open')) close(); else open();
    });
  };

  createDropdown({
    containerSelector: '.nav-categories',
    linkId: 'nav-categorias',
    dropdownId: 'categorias-dropdown',
    source: () => {
      const els = Array.from(document.querySelectorAll('.card[data-category]'))
        .map(el => el.getAttribute('data-category'))
        .filter(Boolean);
      if (els.length) return [...new Set(els)];
      return Object.keys(imgMap);
    },
    targetHash: 'categorias'
  });

  createDropdown({
    containerSelector: '.nav-led',
    linkId: 'nav-led',
    dropdownId: 'led-dropdown',
    source: () => {
      const els = Array.from(document.querySelectorAll('#iluminacion-led .card[data-category]'))
        .map(el => el.getAttribute('data-category'))
        .filter(Boolean);
      if (els.length) return [...new Set(els)];
      return LED_DEFAULT;
    },
    targetHash: 'iluminacion-led'
  });
  if (document.querySelector('.card[data-category]')) {
    const storedCat = localStorage.getItem('categoriaSeleccionada');
    if (storedCat) {
      const card = Array.from(document.querySelectorAll('.card[data-category]'))
        .find(c => (c.getAttribute('data-category') || '').trim() === storedCat.trim());
      if (card) {
        document.querySelectorAll('.card').forEach(c=>c.classList.remove('active'));
        card.classList.add('active');
        card.scrollIntoView({behavior:'smooth', block:'center'});
      }
      localStorage.removeItem('categoriaSeleccionada');
    }
  }
  document.querySelectorAll('.card[data-category]').forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const value = card.getAttribute('data-category') || '';
      localStorage.setItem('categoriaSeleccionada', value);
      document.querySelectorAll('.card').forEach(c=>c.classList.remove('active'));
      card.classList.add('active');
      card.scrollIntoView({behavior:'smooth', block:'center'});
    });
  });
  const select = document.getElementById('categoria');
  if (select) {
    const stored = localStorage.getItem('categoriaSeleccionada');
    if (stored) {
      select.value = stored;
      localStorage.removeItem('categoriaSeleccionada');
    }
  }
  const form = document.getElementById('cotizar');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      alert('Gracias. Recibimos tu solicitud de cotización.');
      form.reset();
    });
  }
});
