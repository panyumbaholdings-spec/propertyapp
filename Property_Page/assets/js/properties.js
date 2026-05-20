let allProperties = [];
let filteredProperties = [];
let currentPage = 1;
const itemsPerPage = 6;
let currentView = 'grid'; // 'grid' or 'list'

async function fetchProperties() {
  if (allProperties.length === 0) {
    try {
      const response = await fetch('data/properties.json');
      allProperties = await response.json();
    } catch (error) {
      console.error('Error fetching properties:', error);
    }
  }
}

function renderPropertyCard(property, viewType) {
  let badgeClass = 'bg-blue-600';
  let badgeText = 'For Sale';
  if (property.type === 'rent') {
    badgeClass = 'bg-green-600';
    badgeText = 'To Rent';
  } else if (property.type === 'lodging') {
    badgeClass = 'bg-purple-600';
    badgeText = 'Lodging';
  }

  const card = document.createElement('a');
  card.href = `details.html?id=${property.id}`;
  
  if (viewType === 'list') {
    card.className = 'bg-white rounded-3xl overflow-hidden shadow-xl card-hover flex flex-col md:flex-row mb-8 w-full';
    card.innerHTML = `
      <div class="relative w-full md:w-1/3 h-64 md:h-auto overflow-hidden image-zoom">
        <img src="${property.image}" loading="lazy" class="w-full h-full object-cover" alt="${property.title}">
        <div class="absolute top-4 left-4 ${badgeClass} text-white px-3 py-1 rounded-full text-sm font-bold shadow-md">
          ${badgeText}
        </div>
      </div>
      <div class="p-7 flex-1 flex flex-col justify-center">
        <h3 class="text-2xl font-bold mb-3 text-primary">${property.title}</h3>
        <div class="flex items-center gap-2 text-muted mb-6">
          <span class="material-symbols-outlined text-base">location_on</span>
          ${property.location}
        </div>
        <div class="flex items-center justify-between pt-6 border-t border-gray-100 mt-auto">
          <div class="flex gap-5 text-muted">
            ${property.bedrooms > 0 ? `<div class="flex items-center gap-1"><span class="material-symbols-outlined">bed</span> ${property.bedrooms}</div>` : ''}
            ${property.bathrooms > 0 ? `<div class="flex items-center gap-1"><span class="material-symbols-outlined">bathtub</span> ${property.bathrooms}</div>` : ''}
            ${property.parking > 0 ? `<div class="flex items-center gap-1"><span class="material-symbols-outlined">directions_car</span> ${property.parking}</div>` : ''}
          </div>
          <div class="text-secondary text-2xl font-bold">${property.price}</div>
        </div>
      </div>
    `;
  } else {
    card.className = 'bg-white rounded-3xl overflow-hidden shadow-xl card-hover block w-full';
    card.innerHTML = `
      <div class="relative h-72 overflow-hidden image-zoom">
        <img src="${property.image}" loading="lazy" class="w-full h-full object-cover" alt="${property.title}">
        <div class="absolute top-4 left-4 ${badgeClass} text-white px-3 py-1 rounded-full text-sm font-bold shadow-md">
          ${badgeText}
        </div>
      </div>
      <div class="p-7">
        <h3 class="text-2xl font-bold mb-3 text-primary">${property.title}</h3>
        <div class="flex items-center gap-2 text-muted mb-6">
          <span class="material-symbols-outlined text-base">location_on</span>
          ${property.location}
        </div>
        <div class="flex items-center justify-between pt-6 border-t border-gray-100">
          <div class="flex gap-5 text-muted">
            ${property.bedrooms > 0 ? `<div class="flex items-center gap-1"><span class="material-symbols-outlined">bed</span> ${property.bedrooms}</div>` : ''}
            ${property.bathrooms > 0 ? `<div class="flex items-center gap-1"><span class="material-symbols-outlined">bathtub</span> ${property.bathrooms}</div>` : ''}
            ${property.parking > 0 ? `<div class="flex items-center gap-1"><span class="material-symbols-outlined">directions_car</span> ${property.parking}</div>` : ''}
          </div>
          <div class="text-secondary text-2xl font-bold">${property.price}</div>
        </div>
      </div>
    `;
  }
  
  return card;
}

async function initHomeProperties() {
  const container = document.getElementById('properties-container');
  const isHome = document.getElementById('featured') && !document.getElementById('advanced-search-form');
  if (!isHome || !container) return;

  await fetchProperties();
  
  container.innerHTML = '';
  // Show top 3 properties on home page
  const homeProperties = allProperties.slice(0, 3);
  
  container.className = 'grid md:grid-cols-2 xl:grid-cols-3 gap-10';
  
  homeProperties.forEach(prop => {
    container.appendChild(renderPropertyCard(prop, 'grid'));
  });
}

async function initPropertiesPage() {
  const container = document.getElementById('properties-container');
  const isSearchPage = document.getElementById('advanced-search-form');
  if (!isSearchPage || !container) return;

  await fetchProperties();

  // Parse URL params from index.html form
  const params = new URLSearchParams(window.location.search);
  const locParam = params.get('location');
  let typeParam = params.get('type');
  const priceParam = params.get('price');

  // Map index.html types to actual types
  if(typeParam === 'For Sale') typeParam = 'sale';
  else if(typeParam === 'For Rent') typeParam = 'rent';
  else if(typeParam === 'Lodging') typeParam = 'lodging';

  if (locParam) document.getElementById('filter-location').value = locParam === 'Any Location' ? 'any' : locParam;
  if (typeParam) document.getElementById('filter-type').value = typeParam === 'Any Type' ? 'any' : typeParam;
  if (priceParam) document.getElementById('filter-price').value = priceParam === 'Any Price' ? 'any' : priceParam;

  // View toggle bindings
  document.getElementById('btn-grid-view').addEventListener('click', () => { 
    currentView = 'grid'; 
    updateViewButtons(); 
    renderCurrentPage(); 
  });
  
  document.getElementById('btn-list-view').addEventListener('click', () => { 
    currentView = 'list'; 
    updateViewButtons(); 
    renderCurrentPage(); 
  });

  // Apply filters on initialization
  applyAdvancedFilters();
}

function updateViewButtons() {
  const gridBtn = document.getElementById('btn-grid-view');
  const listBtn = document.getElementById('btn-list-view');
  if (currentView === 'grid') {
    gridBtn.className = 'p-2 rounded bg-primary text-white hover:bg-opacity-90';
    listBtn.className = 'p-2 rounded bg-gray-100 text-gray-600 hover:bg-gray-200';
  } else {
    gridBtn.className = 'p-2 rounded bg-gray-100 text-gray-600 hover:bg-gray-200';
    listBtn.className = 'p-2 rounded bg-primary text-white hover:bg-opacity-90';
  }
}

window.applyAdvancedFilters = function() {
  currentPage = 1;
  const loc = document.getElementById('filter-location').value;
  const type = document.getElementById('filter-type').value;
  const price = document.getElementById('filter-price').value;
  const sort = document.getElementById('sort-by').value;

  filteredProperties = [...allProperties];

  // Location filter
  if (loc && loc !== 'any') {
    filteredProperties = filteredProperties.filter(p => p.location.toLowerCase().includes(loc.toLowerCase()));
  }

  // Type filter
  if (type && type !== 'any') {
    filteredProperties = filteredProperties.filter(p => p.type.toLowerCase() === type.toLowerCase());
  }

  // Price filter
  if (price && price !== 'any') {
    const [min, max] = price.split('-').map(Number);
    filteredProperties = filteredProperties.filter(p => {
      // Parse price string (e.g. "$250,000" or "$800/mo") to number
      const numStr = p.price.replace(/[^0-9.]/g, '');
      if (!numStr) return false;
      const numVal = parseFloat(numStr);
      // For rent, we might need a different scale or just skip price filtering for rent. 
      // Assuming straightforward comparison for now.
      return numVal >= min && numVal <= max;
    });
  }

  // Sorting
  if (sort === 'price-low') {
    filteredProperties.sort((a, b) => {
      const pA = parseFloat(a.price.replace(/[^0-9.]/g, '')) || 0;
      const pB = parseFloat(b.price.replace(/[^0-9.]/g, '')) || 0;
      return pA - pB;
    });
  } else if (sort === 'price-high') {
    filteredProperties.sort((a, b) => {
      const pA = parseFloat(a.price.replace(/[^0-9.]/g, '')) || 0;
      const pB = parseFloat(b.price.replace(/[^0-9.]/g, '')) || 0;
      return pB - pA;
    });
  } else if (sort === 'newest') {
    // Sort by id descending
    filteredProperties.sort((a, b) => b.id - a.id);
  }

  renderCurrentPage();
}

function renderCurrentPage() {
  const container = document.getElementById('properties-container');
  const countEl = document.getElementById('results-count');
  
  if (filteredProperties.length === 0) {
    container.innerHTML = '<div class="col-span-full text-center text-gray-500 py-10 font-medium">No properties found matching your criteria. Try adjusting your filters.</div>';
    countEl.innerText = '0 properties found';
    renderPagination();
    return;
  }

  const startIdx = (currentPage - 1) * itemsPerPage;
  const endIdx = startIdx + itemsPerPage;
  const currentBatch = filteredProperties.slice(startIdx, endIdx);

  countEl.innerText = `Showing ${startIdx + 1}-${Math.min(endIdx, filteredProperties.length)} of ${filteredProperties.length} properties`;

  container.innerHTML = '';
  
  if (currentView === 'list') {
    container.className = 'flex flex-col w-full';
  } else {
    container.className = 'grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8';
  }

  currentBatch.forEach(prop => {
    container.appendChild(renderPropertyCard(prop, currentView));
  });

  renderPagination();
}

function renderPagination() {
  const pagContainer = document.getElementById('pagination-controls');
  if (!pagContainer) return;
  pagContainer.innerHTML = '';

  const totalPages = Math.ceil(filteredProperties.length / itemsPerPage);
  if (totalPages <= 1) return;

  // Prev Button
  const prevBtn = document.createElement('button');
  prevBtn.className = 'pagination-btn';
  prevBtn.innerText = 'Previous';
  prevBtn.disabled = currentPage === 1;
  prevBtn.onclick = () => { if(currentPage > 1) { currentPage--; renderCurrentPage(); window.scrollTo(0,0); } };
  pagContainer.appendChild(prevBtn);

  // Page Numbers
  for (let i = 1; i <= totalPages; i++) {
    const pageBtn = document.createElement('button');
    pageBtn.className = `pagination-btn ${i === currentPage ? 'active' : ''}`;
    pageBtn.innerText = i;
    pageBtn.onclick = () => { currentPage = i; renderCurrentPage(); window.scrollTo(0,0); };
    pagContainer.appendChild(pageBtn);
  }

  // Next Button
  const nextBtn = document.createElement('button');
  nextBtn.className = 'pagination-btn';
  nextBtn.innerText = 'Next';
  nextBtn.disabled = currentPage === totalPages;
  nextBtn.onclick = () => { if(currentPage < totalPages) { currentPage++; renderCurrentPage(); window.scrollTo(0,0); } };
  pagContainer.appendChild(nextBtn);
}

async function initPropertyDetails() {
  const isDetailsPage = document.getElementById('detail-title');
  if (!isDetailsPage) return;

  const params = new URLSearchParams(window.location.search);
  const propertyId = parseInt(params.get('id'));

  if (!propertyId) return;

  await fetchProperties();
  const property = allProperties.find(p => p.id === propertyId);

  if (property) {
    document.getElementById('detail-title').innerText = property.title;
    document.getElementById('detail-location').innerText = property.location;
    document.getElementById('detail-price').innerText = property.price;
    const descEl = document.getElementById('detail-desc');
    if (descEl) descEl.innerText = property.description;
    
    const bedsEl = document.getElementById('detail-beds');
    if (bedsEl) bedsEl.innerText = property.bedrooms;
    const bathsEl = document.getElementById('detail-baths');
    if (bathsEl) bathsEl.innerText = property.bathrooms;
    const parkingEl = document.getElementById('detail-parking');
    if (parkingEl) parkingEl.innerText = property.parking;

    const mainImg = document.getElementById('detail-main-img');
    if (mainImg) mainImg.src = property.image;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initHomeProperties();
  initPropertiesPage();
  initPropertyDetails();
});