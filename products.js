const products = [
  { Category: 'Headset', Name: 'SteelSeries Arctis Nova Pro Wireless', Image_URL: 'https://steelseries.com/gaming-headsets/arctis-nova-pro-wireless', Price: '$350.00' },
  { Category: 'Headset', Name: 'HyperX Cloud III Wireless', Image_URL: 'https://hyperx.com/products/hyperx-cloud-iii-wireless-gaming-headset', Price: '$170.00' },
  { Category: 'Headset', Name: 'Logitech G Pro X 2 Lightspeed', Image_URL: 'https://www.logitechg.com/en-us/products/gaming-audio/pro-x-2-wireless-headset.html', Price: '$230.00' },
  { Category: 'Headset', Name: 'Sony PULSE Elite', Image_URL: 'https://www.playstation.com/en-us/accessories/pulse-elite-wireless-headset/', Price: '$149.99' },
  { Category: 'Headset', Name: 'Microsoft Xbox Wireless Headset', Image_URL: 'https://www.xbox.com/en-US/accessories/headsets/xbox-wireless-headset', Price: '$100.00' },
  { Category: 'Headset', Name: 'HyperX Cloud Core Wired', Image_URL: 'https://hyperx.com/products/hyperx-cloud-core-wired-gaming-headset', Price: '$70.00' },
  { Category: 'Headset', Name: 'Audeze Maxwell 2 Wireless', Image_URL: 'https://www.audeze.com/products/maxwell-wireless-gaming-headset', Price: '$329.00' },
  { Category: 'Headset', Name: 'Alienware Pro Wireless Headset', Image_URL: 'https://www.dell.com/en-us/shop/alienware-pro-wireless-gaming-headset', Price: '$229.99' },
  { Category: 'Headset', Name: 'Beyerdynamic MMX 300 Pro', Image_URL: 'https://north-america.beyerdynamic.com/mmx-300-pro.html', Price: '$299.99' },
  { Category: 'Headset', Name: 'Razer BlackShark V3 Pro', Image_URL: 'https://www.razer.com/gaming-headsets/razer-blackshark-v3-pro', Price: '$249.99' },
  { Category: 'Earphone', Name: 'Sennheiser CX 80U', Image_URL: 'https://www.sennheiser-hearing.com/en-US/p/cx-80s/', Price: '$39.99' },
  { Category: 'Earphone', Name: 'SoundMagic E11C', Image_URL: 'https://www.soundmagicheadphones.com/products/soundmagic-e11c', Price: '$45.99' },
  { Category: 'Earphone', Name: 'Sennheiser IE 900', Image_URL: 'https://www.sennheiser-hearing.com/en-US/p/ie-900/', Price: '$1,299.95' },
  { Category: 'Earphone', Name: 'Sennheiser IE 200', Image_URL: 'https://www.sennheiser-hearing.com/en-US/p/ie-200/', Price: '$149.95' },
  { Category: 'Earphone', Name: 'Kiwi Ears Cadenza II', Image_URL: 'https://kiwiears.com/products/kiwi-ears-cadenza', Price: '$39.00' },
  { Category: 'Earphone', Name: 'Simgot EG280', Image_URL: 'https://www.simgot.com/', Price: '$79.00' },
  { Category: 'Earphone', Name: 'Meze Audio Alba', Image_URL: 'https://mezeaudio.com/products/alba', Price: '$159.00' },
  { Category: 'Earphone', Name: 'Etymotic ER4XR', Image_URL: 'https://www.etymotic.com/product/er4xr/', Price: '$285.00' },
  { Category: 'Earphone', Name: 'Softears Volume S', Image_URL: 'https://softears.com/', Price: '$319.00' },
  { Category: 'Earphone', Name: 'FiiO FA19', Image_URL: 'https://www.fiio.com/fa19', Price: '$999.00' },
  { Category: 'Earbuds', Name: 'Sony WF-1000XM6', Image_URL: 'https://electronics.sony.com/audio/headphones/truly-wireless-earbuds/p/wf1000xm6', Price: '$329.99' },
  { Category: 'Earbuds', Name: 'Apple AirPods Pro 3', Image_URL: 'https://www.apple.com/airpods-pro/', Price: '$249.00' },
  { Category: 'Earbuds', Name: 'Bose QuietComfort Ultra Earbuds (2nd Gen)', Image_URL: 'https://www.bose.com/p/earbuds/bose-quietcomfort-ultra-earbuds/QCUE-HEADPHONEIN.html', Price: '$299.00' },
  { Category: 'Earbuds', Name: 'Samsung Galaxy Buds4 Pro', Image_URL: 'https://www.samsung.com/us/mobile-audio/galaxy-buds4-pro/', Price: '$249.00' },
  { Category: 'Earbuds', Name: 'Sennheiser Momentum True Wireless 5', Image_URL: 'https://www.sennheiser-hearing.com/en-US/p/momentum-true-wireless-5/', Price: '$299.95' },
  { Category: 'Earbuds', Name: 'JBL Tour Pro 3', Image_URL: 'https://www.jbl.com/wireless-earbuds/TOUR-PRO-3.html', Price: '$299.95' },
  { Category: 'Earbuds', Name: 'Technics EAH-AZ100', Image_URL: 'https://us.technics.com/products/hi-fi-true-wireless-earbuds-eah-az100', Price: '$279.00' },
  { Category: 'Earbuds', Name: 'Anker Soundcore Liberty 5 Pro', Image_URL: 'https://www.soundcore.com/products/liberty-5-pro', Price: '$170.00' },
  { Category: 'Earbuds', Name: 'Beats Powerbeats Pro 2', Image_URL: 'https://www.beatsbydre.com/earbuds/powerbeats-pro-2', Price: '$249.00' },
  { Category: 'Earbuds', Name: 'Sony WF-C710N', Image_URL: 'https://electronics.sony.com/audio/headphones/truly-wireless-earbuds/p/wfc710n', Price: '$99.00' }
];

const imageAliases = {
  'JBL Tour Pro 3': 'images/pulse-wireless-earbuds.svg',
  'Sony WF-1000XM6': 'Sony WF-1000XM5.jpg',
  'Sony WF-C710N': 'Sony WF-1000XM5.jpg',
  'Sennheiser Momentum True Wireless 5': 'Sennheiser Momentum True Wireless 4.jpg',
  'Anker Soundcore Liberty 5 Pro': 'Anker Soundcore Liberty 4 NC.jpg',
  'Bose QuietComfort Ultra Earbuds (2nd Gen)': 'Bose QuietComfort Ultra.jpg',
  'Apple AirPods Pro 3': 'Apple AirPods Pro 2.jpg',
  'Audeze Maxwell 2 Wireless': 'Audeze Maxwell Wireless.jpg',
  'Simgot EG280': 'Simgot EW200.jpg',
  'Kiwi Ears Cadenza II': 'Kiwi Ears Cadenza.jpg',
  'Beats Powerbeats Pro 2': 'Beats Studio Buds +.jpg',
  'Softears Volume S': 'Softears Volume.jpg',
  'Technics EAH-AZ100': 'images/pulse-wireless-earbuds.svg',
  'Samsung Galaxy Buds4 Pro': 'Samsung Galaxy Buds3 Pro.jpg'
};

const categoryStyles = {
  Headset: 'image-one',
  Earbuds: 'image-two',
  Earphone: 'image-three'
};

const grid = document.querySelector('#product-grid');
if (grid) {
  const category = grid.dataset.category;
  const categoryProducts = category
    ? products.filter((product) => product.Category === category)
    : products;
  const visibleProducts = category
    ? categoryProducts
    : [products[0], products[20], products[10], products[1]];

  grid.innerHTML = visibleProducts
    .map((product) => {
      const originalName = imageAliases[product.Name] || `${product.Name}.jpg`;
      const asset = originalName.startsWith('images/')
        ? originalName
        : `assets/catalog/audio_products_images_jpg/${encodeURIComponent(originalName)}`;
      const url = product.Image_URL;

      return `
        <article class="product-card imported-product">
          <a class="product-image ${categoryStyles[product.Category]}" href="${url}" target="_blank" rel="noopener" aria-label="View ${product.Name} at retailer">
            <img src="${asset}" alt="${product.Name}" loading="lazy">
          </a>
          <div class="product-meta">
            <div>
              <h3>${product.Name}</h3>
              <p>${product.Category}</p>
            </div>
            <strong>${product.Price}</strong>
          </div>
          <a class="details-link" href="${url}" target="_blank" rel="noopener">View product <span aria-hidden="true">→</span></a>
        </article>`;
    })
    .join('');
}
