// script.js kecil untuk interaksi sederhana dan lightbox dengan prev/next dan detail animasi

document.addEventListener('DOMContentLoaded', function(){
  var form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var name = document.getElementById('name').value.trim();
      var email = document.getElementById('email').value.trim();
      var message = document.getElementById('message').value.trim();
      if(!name || !email || !message){
        alert('Silakan isi semua kolom.');
        return;
      }
      alert('Terima kasih ' + name + '! Pesan Anda telah dikirim (simulasi).');
      form.reset();
    });
  }

  // Lightbox functionality with prev/next and animated details
  function createLightbox(){
    var overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';
    overlay.innerHTML = '<div class="lightbox-inner">'
      + '<button class="lightbox-close" aria-label="Close">&times;</button>'
      + '<div class="lightbox-nav">'
      + '<button class="lightbox-btn left" aria-label="Previous">&#8249;</button>'
      + '<button class="lightbox-btn right" aria-label="Next">&#8250;</button>'
      + '</div>'
      + '<img src="" alt="" />'
      + '<div class="lightbox-caption"></div>'
      + '<div class="lightbox-details">\n      <h3></h3>\n      <div class="price"></div>\n      <p class="desc"></p>\n      </div>'
      + '</div>';
    document.body.appendChild(overlay);
    return overlay;
  }

  var lightbox = createLightbox();
  var lbImg = lightbox.querySelector('img');
  var lbCaption = lightbox.querySelector('.lightbox-caption');
  var lbClose = lightbox.querySelector('.lightbox-close');
  var btnPrev = lightbox.querySelector('.lightbox-btn.left');
  var btnNext = lightbox.querySelector('.lightbox-btn.right');
  var lbDetails = lightbox.querySelector('.lightbox-details');
  var lbDetailsTitle = lbDetails.querySelector('h3');
  var lbDetailsPrice = lbDetails.querySelector('.price');
  var lbDetailsDesc = lbDetails.querySelector('.desc');

  var galleryImages = [];
  var currentIndex = 0;

  function collectGalleryImages(){
    galleryImages = [];
    var imgs = document.querySelectorAll('.gallery-grid img, .menu-banner, .menu-item img');
    imgs.forEach(function(img){
      // Read data attributes (if available) for title/price/desc
      galleryImages.push({
        src: img.src,
        alt: img.alt || '',
        title: img.getAttribute('data-title') || img.getAttribute('title') || img.alt || '',
        price: img.getAttribute('data-price') || '',
        desc: img.getAttribute('data-desc') || ''
      });
    });
  }

  function openLightboxAt(index){
    if(index < 0) index = galleryImages.length - 1;
    if(index >= galleryImages.length) index = 0;
    currentIndex = index;
    var item = galleryImages[currentIndex];
    lbImg.classList.remove('pop');
    lbDetails.classList.remove('pop');
    // small delay to allow transition
    setTimeout(function(){
      lbImg.src = item.src;
      lbImg.alt = item.alt || '';
      lbCaption.textContent = item.alt || item.title || '';
      lbDetailsTitle.textContent = item.title || '';
      lbDetailsPrice.textContent = item.price ? 'Harga: ' + item.price : '';
      lbDetailsDesc.textContent = item.desc || '';
      lightbox.classList.add('open');
      // trigger pop animation
      setTimeout(function(){ lbImg.classList.add('pop'); lbDetails.classList.add('pop'); }, 40);
    }, 50);
  }

  function closeLightbox(){
    lightbox.classList.remove('open');
    lbImg.src = '';
    lbCaption.textContent = '';
    lbDetailsTitle.textContent = '';
    lbDetailsPrice.textContent = '';
    lbDetailsDesc.textContent = '';
  }

  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function(e){ if(e.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape') closeLightbox();
    if(e.key === 'ArrowLeft') openLightboxAt(currentIndex - 1);
    if(e.key === 'ArrowRight') openLightboxAt(currentIndex + 1);
  });

  btnPrev.addEventListener('click', function(e){ e.stopPropagation(); openLightboxAt(currentIndex - 1); });
  btnNext.addEventListener('click', function(e){ e.stopPropagation(); openLightboxAt(currentIndex + 1); });

  // Initialize gallery images and attach click handlers
  function initClickables(){
    collectGalleryImages();
    var imgs = document.querySelectorAll('.gallery-grid img, .menu-banner, .menu-item img');
    imgs.forEach(function(img, idx){
      img.addEventListener('click', function(){
        // Re-collect in case DOM changed
        collectGalleryImages();
        // Find index again (match by src)
        var index = galleryImages.findIndex(function(i){ return i.src === img.src; });
        if(index === -1) index = idx;
        openLightboxAt(index);
      });
    });
  }

  initClickables();

});