(async function init() {
  const catSel = document.getElementById('cat');
  const cats = await API.getCategories();
  if (cats.success) cats.data.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c.id;
    opt.textContent = c.name;
    catSel.appendChild(opt);
  });

  const params = new URLSearchParams(location.search);
  const id = params.get('id');

  if (id) {
    document.getElementById('page-title').textContent = "Edit Event";
    const res = await API.getEvent(id);
    if (res.success) {
      const e = res.event;
      for (const k in e) {
        const el = document.querySelector(`[name="${k}"]`);
        if (el) el.value = e[k];
      }
    }
  }

  const form = document.getElementById('event-form');
  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());

    if (id) {
      const res = await API.updateEvent(id, data);
      alert(res.message);
    } else {
      const res = await API.createEvent(data);
      alert(res.message);
    }
    location.href = "index.html";
  });
})();
