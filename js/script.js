// Craft Corner interactions: products, music controls, form checks, and pop-ups.

const products = [
  {
    name: 'Clay Flower Pot',
    price: 250,
    image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=700&q=80',
    description: 'A little handmade home for your favourite greens.',
    tag: 'Small batch',
  },
  {
    name: 'Everyday Jute Bag',
    price: 350,
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=80',
    description: 'A reusable companion, woven with care.',
    tag: 'Maker favourite',
  },
  {
    name: 'Handmade Earrings',
    price: 200,
    image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=80',
    description: 'Small, joyful details for everyday wear.',
    tag: 'One of a kind',
  },
  {
    name: 'Little Wall Art',
    price: 450,
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=80',
    description: 'A splash of colour for a favourite corner.',
    tag: 'Made to brighten',
  },
  {
    name: 'Woven Cushion Cover',
    price: 550,
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=700&q=80',
    description: 'A soft, thoughtful accent for a cosy room.',
    tag: 'Hand-finished',
  },
  {
    name: 'Clay Tea Cup',
    price: 180,
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=700&q=80',
    description: 'A handmade cup for your slowest mornings.',
    tag: 'Studio pottery',
  },
];

const productList = document.getElementById('product-list');
const cartCount = document.getElementById('cart-count');
const cartMessage = document.getElementById('cart-message');
const cartButton = document.getElementById('cart-button');
const bag = [];
const money = new Intl.NumberFormat('en-IN');

function updateBag(message) {
  cartCount.textContent = bag.length;
  cartButton.setAttribute(
    'aria-label',
    'Shopping bag, ' + bag.length + (bag.length === 1 ? ' item' : ' items'),
  );
  cartMessage.textContent = message;
}

function renderProducts() {
  products.forEach((product) => {
    const card = document.createElement('article');
    card.className = 'product-card';
    card.setAttribute('data-aos', 'fade-up');

    const image = document.createElement('img');
    image.src = product.image;
    image.alt = product.name;
    image.loading = 'lazy';

    const tag = document.createElement('span');
    tag.className = 'product-tag';
    tag.textContent = product.tag;

    const title = document.createElement('h3');
    title.textContent = product.name;

    const description = document.createElement('p');
    description.className = 'product-description';
    description.textContent = product.description;

    const footer = document.createElement('div');
    footer.className = 'product-footer';

    const price = document.createElement('strong');
    price.textContent = '₹' + money.format(product.price);

    const addButton = document.createElement('button');
    addButton.className = 'add-button';
    addButton.type = 'button';
    addButton.setAttribute('aria-label', 'Add ' + product.name + ' to bag');
    addButton.innerHTML =
      '<i class="fa-solid fa-plus" aria-hidden="true"></i><span>Add</span>';
    addButton.addEventListener('click', () => {
      bag.push(product);
      updateBag(product.name + ' added to your bag.');
    });

    footer.append(price, addButton);
    card.append(image, tag, title, description, footer);
    productList.append(card);
  });
}

function showPersonalGreeting() {
  const answer = window.prompt('What name should we put on your little hello?');

  if (answer === null) {
    return;
  }

  const name = answer.trim();
  const message = document.getElementById('personal-message');

  if (!name) {
    message.textContent =
      'Add a name when you are ready and we will make it personal.';
    return;
  }

  message.textContent =
    'Lovely to meet you, ' +
    name +
    '! Have a look around and find something made for you.';
}

function setMusicButton(isPlaying) {
  const button = document.getElementById('music-button');
  button.setAttribute('aria-pressed', String(isPlaying));
  button.innerHTML = isPlaying
    ? '<i class="fa-solid fa-pause" aria-hidden="true"></i><span>Pause studio music</span>'
    : '<i class="fa-solid fa-music" aria-hidden="true"></i><span>Play studio music</span>';
}

renderProducts();
document.getElementById('year').textContent = new Date().getFullYear();

if (window.AOS) {
  AOS.init({
    duration: 650,
    once: true,
    offset: 70,
  });
}

document.getElementById('personalize-button').addEventListener(
  'click',
  showPersonalGreeting,
);

document.getElementById('clear-cart-button').addEventListener('click', () => {
  if (!bag.length) {
    cartMessage.textContent = 'Your bag is already empty.';
    return;
  }

  if (window.confirm('Clear all the handmade pieces from your bag?')) {
    bag.length = 0;
    updateBag('Your bag is clear. Take your time browsing.');
  }
});

const backgroundMusic = document.getElementById('background-music');
const musicButton = document.getElementById('music-button');

musicButton.addEventListener('click', async () => {
  if (backgroundMusic.paused) {
    try {
      await backgroundMusic.play();
    } catch {
      setMusicButton(false);
    }
    return;
  }

  backgroundMusic.pause();
});

backgroundMusic.addEventListener('pause', () => setMusicButton(false));
backgroundMusic.addEventListener('play', () => setMusicButton(true));

// Try one time on page load. The visible control remains available for playback.
backgroundMusic.play().then(() => setMusicButton(true)).catch(() => setMusicButton(false));

document.getElementById('studio-audio').addEventListener('play', () => {
  if (!backgroundMusic.paused) {
    backgroundMusic.pause();
  }
});

const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  document.getElementById('name-error').textContent =
    name.length < 3 ? 'Please enter at least 3 characters.' : '';
  document.getElementById('email-error').textContent =
    !emailPattern.test(email) ? 'Please enter a valid email address.' : '';
  document.getElementById('message-error').textContent =
    message.length < 10 ? 'Please add a note of at least 10 characters.' : '';

  const isValid =
    name.length >= 3 && emailPattern.test(email) && message.length >= 10;
  const result = document.getElementById('form-result');

  if (!isValid) {
    result.textContent =
      'A couple of details need a little more love. Please check the fields above.';
    return;
  }

  if (!window.confirm('Ready to save this demo enquiry on this page?')) {
    result.textContent = 'No problem. Your note has not been submitted.';
    return;
  }

  result.textContent =
    'Thank you, ' +
    name +
    '! Your demo note is ready. This form does not send messages.';
  window.alert('Thanks for stopping by, ' + name + '! Your demo note is ready.');
});

document.querySelectorAll('.external-link').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (!window.confirm('Open Craft Corner social page in a new tab?')) {
      event.preventDefault();
    }
  });
});

const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  navLinks.classList.toggle('is-open', isOpen);
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
  });
});

const backToTop = document.getElementById('back-to-top');

window.addEventListener(
  'scroll',
  () => backToTop.classList.toggle('is-visible', window.scrollY > 450),
  { passive: true },
);

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
