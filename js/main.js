
// Common JS for interactions
document.addEventListener('DOMContentLoaded', function(){
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      e.preventDefault();
      document.querySelector(this.getAttribute('href'))?.scrollIntoView({behavior:'smooth'});
    });
  });

  // Back to top
  const back = document.createElement('button');
  back.className = 'btn btn-primary back-to-top';
  back.innerText = '↑';
  document.body.appendChild(back);
  back.addEventListener('click', ()=>window.scrollTo({top:0,behavior:'smooth'}));
  window.addEventListener('scroll', ()=> {
    back.style.display = (window.scrollY>300)?'block':'none';
  });

  // Contact form validation
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      let valid = true;
      ['name','email','message'].forEach(id=>{
        const el = document.getElementById(id);
        if(!el.value.trim()){ el.classList.add('is-invalid'); valid=false; } else { el.classList.remove('is-invalid'); }
      });
      const email = document.getElementById('email').value;
      if(email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ document.getElementById('email').classList.add('is-invalid'); valid=false; }
      if(valid){
        // Static demo: show thank you alert
        alert('Thank you! Your message has been submitted (demo).');
        form.reset();
      }
    });
  }

  // Lightbox for gallery
  document.querySelectorAll('[data-lightbox]').forEach(el=>{
    el.addEventListener('click', function(e){
      e.preventDefault();
      const src = this.getAttribute('href') || this.dataset.src;
      const img = document.getElementById('lightboxImg');
      if(img){ img.src = src; var lb = new bootstrap.Modal(document.getElementById('lightbox')); lb.show(); }
    });
  });

  // Destination cards injection (if destinations.js loaded)
  if(window.destinationsData && document.getElementById('destCards')){
    const container = document.getElementById('destCards');
    window.destinationsData.forEach(d=>{
      const col = document.createElement('div');
      col.className = 'col-md-4 mb-4';
      col.innerHTML = `<div class="card h-100 shadow-sm">
        <img src="${d.images[0]}" class="card-img-top" alt="${d.name}">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${d.name}</h5>
          <p class="card-text">${d.short}</p>
          <div class="mt-auto">
            <a class="btn btn-sm btn-primary" href="destination.html?id=${d.id}">View Details</a>
          </div>
        </div>
      </div>`;
      container.appendChild(col);
    });
  }

  // Gallery injection
  if(window.destinationsData && document.getElementById('galleryGrid')){
    const grid = document.getElementById('galleryGrid');
    const images = [];
    window.destinationsData.forEach(d=> images.push(...d.images.slice(0,2)));
    images.slice(0,12).forEach(src=>{
      const col = document.createElement('div');
      col.className = 'col-6 col-md-4';
      col.innerHTML = `<a href="${src}" data-lightbox class="d-block mb-3"><img src="${src}" class="img-fluid rounded"></a>`;
      grid.appendChild(col);
    });
  }

  // Destination detail injection
  if(window.destinationsData && document.getElementById('destDetail')){
    const params = new URLSearchParams(location.search);
    const id = params.get('id') || 'sigiriya';
    const d = window.destinationsData.find(x=>x.id===id);
    const container = document.getElementById('destDetail');
    if(!d){
      container.innerHTML = '<div class="alert alert-warning">Destination not found.</div>';
    } else {
      container.innerHTML = `
        <div class="row g-4">
          <div class="col-lg-8">
            <h1>${d.name}</h1>
            <p class="text-muted">${d.short}</p>
            <div class="mb-3">
              ${d.images.map(i=>`<img src="${i}" class="img-fluid mb-2 rounded">`).join('')}
            </div>
            <h4>Description</h4>
            <p>${d.description}</p>
            <h5>Historical / Cultural Importance</h5>
            <p>${d.history}</p>
            <h5>Best time to visit</h5>
            <p>${d.best_time}</p>
            <h5>Things to do</h5>
            <ul>${d.things_to_do.map(t=>`<li>${t}</li>`).join('')}</ul>
            <h5>How to visit & Transport</h5>
            <p>${d.how_to_visit}</p>
            <h5>Common routes</h5>
            <p>${d.common_routes}</p>
            <h5>Travel tips</h5>
            <p>${d.tips}</p>
          </div>
          <div class="col-lg-4">
            <div class="card sticky-top p-3 mb-3">
              <h5>Location</h5>
              <p>${d.location_text}</p>
              <div class="ratio ratio-4x3 mb-2">
                <iframe src="https://www.google.com/maps?q=${d.coords[0]},${d.coords[1]}&output=embed"></iframe>
              </div>
              <p><strong>Transport:</strong> ${d.transport.join(', ')}</p>
            </div>
          </div>
        </div>
      `;
    }
  }

});
