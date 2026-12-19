// Admin Dashboard logic

document.addEventListener('DOMContentLoaded', async () => {
  const config = window.APP_CONFIG || {};
  const sb = config.supabase;
  const isConfigured = config.isConfigured;

  const loginScreen = document.getElementById('login-screen');
  const dashboard = document.getElementById('dashboard');
  const loginForm = document.getElementById('login-form');
  const loginError = document.getElementById('login-error');
  const logoutBtn = document.getElementById('logout-btn');

  if (!isConfigured) {
    loginError.textContent = 'Supabase is not configured. Edit js/config.js with your Project URL and anon key.';
    loginError.classList.remove('hidden');
    return;
  }

  // Check existing session
  const { data: { session } } = await sb.auth.getSession();
  if (session) {
    showDashboard();
  }

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    loginError.classList.add('hidden');
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error) {
      loginError.textContent = error.message;
      loginError.classList.remove('hidden');
      return;
    }
    showDashboard();
  });

  logoutBtn?.addEventListener('click', async () => {
    await sb.auth.signOut();
    dashboard.classList.add('hidden');
    loginScreen.classList.remove('hidden');
  });

  function showDashboard() {
    loginScreen.classList.add('hidden');
    dashboard.classList.remove('hidden');
    loadAdminPhotos();
  }

  // Upload
  const uploadForm = document.getElementById('upload-form');
  const uploadBtn = document.getElementById('upload-btn');
  const uploadStatus = document.getElementById('upload-status');

  uploadForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    uploadBtn.disabled = true;
    uploadBtn.textContent = 'Uploading...';
    uploadStatus.classList.add('hidden');

    try {
      const fileInput = document.getElementById('photo-file');
      const file = fileInput.files[0];
      if (!file) throw new Error('Please select a photo');

      const title = document.getElementById('photo-title').value.trim();
      const description = document.getElementById('photo-desc').value.trim();
      const category = document.getElementById('photo-category').value;
      const published = document.getElementById('photo-publish').checked;

      // Unique file name
      const ext = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const filePath = `gallery/${fileName}`;

      // Upload to Storage
      const { error: uploadError } = await sb.storage
        .from('village-photos')
        .upload(filePath, file, { cacheControl: '3600', upsert: false });

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: urlData } = sb.storage.from('village-photos').getPublicUrl(filePath);
      const image_url = urlData.publicUrl;

      // Insert metadata
      const { error: insertError } = await sb.from('photos').insert({
        title,
        description,
        category,
        image_url,
        storage_path: filePath,
        published,
        hearts: 0
      });

      if (insertError) throw insertError;

      uploadStatus.textContent = 'Photo uploaded successfully!';
      uploadStatus.classList.remove('hidden', 'text-red-600');
      uploadStatus.classList.add('text-green-600');
      uploadForm.reset();
      loadAdminPhotos();
    } catch (err) {
      console.error(err);
      uploadStatus.textContent = err.message || 'Upload failed';
      uploadStatus.classList.remove('hidden', 'text-green-600');
      uploadStatus.classList.add('text-red-600');
    } finally {
      uploadBtn.disabled = false;
      uploadBtn.textContent = 'Upload Photo';
    }
  });

  document.getElementById('refresh-photos')?.addEventListener('click', loadAdminPhotos);

  async function loadAdminPhotos() {
    const list = document.getElementById('admin-photo-list');
    list.innerHTML = '<p class="text-gray-500 text-center py-10">Loading...</p>';

    try {
      const { data, error } = await sb
        .from('photos')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      if (!data || data.length === 0) {
        list.innerHTML = '<p class="text-gray-500 text-center py-10">No photographs yet. Upload the first one!</p>';
        return;
      }

      list.innerHTML = data.map(photo => `
        <div class="admin-card flex flex-col sm:flex-row gap-4" data-id="${photo.id}">
          <img src="${photo.image_url}" alt="" class="w-full sm:w-32 h-32 object-cover rounded-lg flex-shrink-0" />
          <div class="flex-1 min-w-0">
            <div class="flex items-start justify-between gap-2">
              <div>
                <h3 class="font-bold text-primary-900 truncate">${escapeHtml(photo.title)}</h3>
                <p class="text-sm text-gray-500">${photo.category} · ${formatDate(photo.created_at)}</p>
              </div>
              <span class="text-xs px-2 py-1 rounded-full ${photo.published ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}">
                ${photo.published ? 'Published' : 'Draft'}
              </span>
            </div>
            <p class="text-sm text-gray-600 mt-1 line-clamp-2">${escapeHtml(photo.description || '')}</p>
            <div class="flex items-center gap-4 mt-3 text-sm">
              <span>❤️ ${photo.hearts || 0}</span>
              <button class="text-primary-600 hover:underline toggle-publish" data-id="${photo.id}" data-published="${photo.published}">
                ${photo.published ? 'Unpublish' : 'Publish'}
              </button>
              <button class="text-red-600 hover:underline delete-photo" data-id="${photo.id}" data-path="${photo.storage_path || ''}">
                Delete
              </button>
            </div>
          </div>
        </div>
      `).join('');

      // Bind actions
      list.querySelectorAll('.toggle-publish').forEach(btn => {
        btn.addEventListener('click', async () => {
          const id = btn.dataset.id;
          const currently = btn.dataset.published === 'true';
          await sb.from('photos').update({ published: !currently }).eq('id', id);
          loadAdminPhotos();
        });
      });

      list.querySelectorAll('.delete-photo').forEach(btn => {
        btn.addEventListener('click', async () => {
          if (!confirm('Delete this photograph permanently?')) return;
          const id = btn.dataset.id;
          const path = btn.dataset.path;
          if (path) {
            await sb.storage.from('village-photos').remove([path]);
          }
          await sb.from('photos').delete().eq('id', id);
          loadAdminPhotos();
        });
      });
    } catch (err) {
      list.innerHTML = `<p class="text-red-600 text-center py-10">${err.message}</p>`;
    }
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function formatDate(d) {
    try {
      return new Date(d).toLocaleDateString('en-PK', { year: 'numeric', month: 'short', day: 'numeric' });
    } catch {
      return d;
    }
  }
});
