// Interactive Village Gallery with hearts and comments
// Works with Supabase when configured; falls back to demo mode

(function () {
  const config = window.APP_CONFIG || {};
  const sb = config.supabase;
  const isConfigured = config.isConfigured;

  let photos = [];
  let currentFilter = 'all';
  let currentIndex = 0;
  let page = 0;
  const PAGE_SIZE = 9;

  // Local storage key for visitor reaction tracking (simple anti-duplicate)
  const REACTED_KEY = 'gckp_reacted_photos';

  function getReacted() {
    try {
      return JSON.parse(localStorage.getItem(REACTED_KEY) || '[]');
    } catch {
      return [];
    }
  }

  function setReacted(ids) {
    localStorage.setItem(REACTED_KEY, JSON.stringify(ids));
  }

  function hasReacted(photoId) {
    return getReacted().includes(photoId);
  }

  function toggleLocalReacted(photoId) {
    let list = getReacted();
    if (list.includes(photoId)) {
      list = list.filter(id => id !== photoId);
    } else {
      list.push(photoId);
    }
    setReacted(list);
  }

  // Demo photos when Supabase is not configured
  const DEMO_PHOTOS = [
    {
      id: 'demo-1',
      title: 'Village Landscape',
      description: 'A peaceful view of Goth Chakar Khan Panhwar',
      category: 'village-views',
      image_url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',
      created_at: '2024-12-01',
      hearts: 12,
      comment_count: 3
    },
    {
      id: 'demo-2',
      title: 'School Building',
      description: 'Government Boys Lower Secondary School',
      category: 'school',
      image_url: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80',
      created_at: '2024-12-02',
      hearts: 8,
      comment_count: 1
    },
    {
      id: 'demo-3',
      title: 'Mosque',
      description: 'Goth Chakar Khan Panhwar Masjid',
      category: 'mosque',
      image_url: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?w=800&q=80',
      created_at: '2024-12-03',
      hearts: 15,
      comment_count: 4
    },
    {
      id: 'demo-4',
      title: 'Community Gathering',
      description: 'Residents coming together',
      category: 'community',
      image_url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80',
      created_at: '2024-12-04',
      hearts: 20,
      comment_count: 6
    },
    {
      id: 'demo-5',
      title: 'Hospital Building',
      description: 'Completed hospital – not yet operational',
      category: 'hospital',
      image_url: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80',
      created_at: '2024-12-05',
      hearts: 9,
      comment_count: 2
    },
    {
      id: 'demo-6',
      title: 'Nature Around the Village',
      description: 'Fields and open skies of Badin',
      category: 'nature',
      image_url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80',
      created_at: '2024-12-06',
      hearts: 11,
      comment_count: 0
    }
  ];

  async function loadPhotos() {
    const grid = document.getElementById('gallery-grid');
    const loading = document.getElementById('gallery-loading');

    if (!isConfigured) {
      photos = DEMO_PHOTOS;
      renderGallery();
      if (loading) loading.classList.add('hidden');
      return;
    }

    try {
      const { data, error } = await sb
        .from('photos')
        .select('*, comments(count)')
        .eq('published', true)
        .order('created_at', { ascending: false });

      if (error) throw error;

      photos = (data || []).map(p => ({
        ...p,
        hearts: p.hearts || 0,
        comment_count: p.comments?.[0]?.count || 0
      }));

      renderGallery();
    } catch (err) {
      console.error('Gallery load error:', err);
      photos = DEMO_PHOTOS;
      renderGallery();
    } finally {
      if (loading) loading.classList.add('hidden');
    }
  }

  function renderGallery() {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;

    const filtered = currentFilter === 'all'
      ? photos
      : photos.filter(p => p.category === currentFilter);

    const visible = filtered.slice(0, (page + 1) * PAGE_SIZE);

    if (visible.length === 0) {
      grid.innerHTML = `
        <div class="col-span-full text-center py-16 text-gray-500">
          <p class="text-lg">No photographs in this category yet.</p>
          <p class="text-sm mt-2">New photos will appear here after the administrator publishes them.</p>
        </div>`;
      return;
    }

    grid.innerHTML = visible.map((photo, idx) => {
      const liked = hasReacted(photo.id);
      return `
        <article class="gallery-card" data-id="${photo.id}" data-index="${photos.indexOf(photo)}">
          <div class="relative overflow-hidden">
            <img src="${photo.image_url}" alt="${escapeHtml(photo.title)}" loading="lazy" />
            <div class="absolute top-3 right-3">
              <button class="heart-btn ${liked ? 'liked' : ''}" data-id="${photo.id}" aria-label="Heart this photo">
                <span>${liked ? '❤️' : '🤍'}</span>
                <span class="heart-count">${photo.hearts || 0}</span>
              </button>
            </div>
          </div>
          <div class="p-4">
            <h3 class="font-bold text-primary-900 truncate">${escapeHtml(photo.title)}</h3>
            <p class="text-sm text-gray-500 mt-1 line-clamp-2">${escapeHtml(photo.description || '')}</p>
            <div class="flex items-center justify-between mt-3 text-xs text-gray-400">
              <span>${formatDate(photo.created_at)}</span>
              <span class="flex items-center gap-1">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
                ${photo.comment_count || 0}
              </span>
            </div>
          </div>
        </article>`;
    }).join('');

    // Bind events
    grid.querySelectorAll('.gallery-card').forEach(card => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('.heart-btn')) return;
        const idx = parseInt(card.dataset.index, 10);
        openLightbox(idx);
      });
    });

    grid.querySelectorAll('.heart-btn').forEach(btn => {
      btn.addEventListener('click', async (e) => {
        e.stopPropagation();
        await toggleHeart(btn.dataset.id, btn);
      });
    });

    // Load more button
    const loadMore = document.getElementById('load-more-btn');
    if (loadMore) {
      if (visible.length < filtered.length) {
        loadMore.classList.remove('hidden');
        loadMore.onclick = () => {
          page++;
          renderGallery();
        };
      } else {
        loadMore.classList.add('hidden');
      }
    }
  }

  async function toggleHeart(photoId, btnEl) {
    const photo = photos.find(p => p.id === photoId);
    if (!photo) return;

    const already = hasReacted(photoId);
    const delta = already ? -1 : 1;

    // Optimistic UI
    photo.hearts = Math.max(0, (photo.hearts || 0) + delta);
    toggleLocalReacted(photoId);

    const liked = !already;
    btnEl.classList.toggle('liked', liked);
    btnEl.querySelector('span:first-child').textContent = liked ? '❤️' : '🤍';
    btnEl.querySelector('.heart-count').textContent = photo.hearts;

    if (isConfigured) {
      try {
        // Update hearts count
        await sb.from('photos').update({ hearts: photo.hearts }).eq('id', photoId);

        // Optional: log reaction row for better analytics / anti-spam
        // await sb.from('reactions').upsert({ photo_id: photoId, visitor_id: getVisitorId(), created_at: new Date() });
      } catch (err) {
        console.error('Heart update failed', err);
        // Revert on error
        photo.hearts -= delta;
        toggleLocalReacted(photoId);
        btnEl.classList.toggle('liked', already);
        btnEl.querySelector('span:first-child').textContent = already ? '❤️' : '🤍';
        btnEl.querySelector('.heart-count').textContent = photo.hearts;
      }
    }
  }

  // Lightbox
  function openLightbox(index) {
    currentIndex = index;
    const photo = photos[currentIndex];
    if (!photo) return;

    const lb = document.getElementById('lightbox');
    document.getElementById('lightbox-img').src = photo.image_url;
    document.getElementById('lightbox-title').textContent = photo.title;
    document.getElementById('lightbox-caption').textContent = photo.description || '';
    document.getElementById('lightbox-hearts').textContent = photo.hearts || 0;
    document.getElementById('lightbox-comment-count').textContent = photo.comment_count || 0;

    const heartBtn = document.getElementById('lightbox-heart');
    const liked = hasReacted(photo.id);
    heartBtn.querySelector('span').textContent = liked ? '❤️' : '🤍';

    lb.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    document.getElementById('lightbox').classList.add('hidden');
    document.body.style.overflow = '';
  }

  function navigateLightbox(dir) {
    currentIndex = (currentIndex + dir + photos.length) % photos.length;
    openLightbox(currentIndex);
  }

  // Filters
  document.getElementById('gallery-filters')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.category;
    page = 0;
    renderGallery();
  });

  // Lightbox controls
  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev')?.addEventListener('click', () => navigateLightbox(-1));
  document.getElementById('lightbox-next')?.addEventListener('click', () => navigateLightbox(1));
  document.getElementById('lightbox')?.addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (document.getElementById('lightbox').classList.contains('hidden')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  });

  document.getElementById('lightbox-heart')?.addEventListener('click', async () => {
    const photo = photos[currentIndex];
    if (!photo) return;
    const btn = document.querySelector(`.heart-btn[data-id="${photo.id}"]`);
    await toggleHeart(photo.id, btn || document.getElementById('lightbox-heart'));
    document.getElementById('lightbox-hearts').textContent = photo.hearts;
    document.getElementById('lightbox-heart').querySelector('span').textContent = hasReacted(photo.id) ? '❤️' : '🤍';
  });

  // Helpers
  function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function formatDate(d) {
    if (!d) return '';
    try {
      return new Date(d).toLocaleDateString('en-PK', { year: 'numeric', month: 'short', day: 'numeric' });
    } catch {
      return d;
    }
  }

  // Init
  document.addEventListener('DOMContentLoaded', loadPhotos);
})();
