(async function loadEvents() {
  const tbody = document.getElementById('event-table');
  const res = await API.getEvents();
  if (!res.success) return tbody.innerHTML = `<tr><td colspan="6">Error loading events</td></tr>`;

  tbody.innerHTML = res.data.map(ev => `
    <tr>
      <td>${ev.id}</td>
      <td>${ev.title}</td>
      <td>${ev.category_name || ''}</td>
      <td>${ev.city}</td>
      <td>${ev.status}</td>
      <td>${formatDateTime(ev.start_time)}</td>
      <td>
        <button class="btn" onclick="editEvent(${ev.id})">Edit</button>
        <button class="btn" style="background:#dc2626" onclick="deleteEvent(${ev.id})">Delete</button>
      </td>
    </tr>
  `).join('');
})();

function editEvent(id) {
  location.href = `edit.html?id=${id}`;
}

async function deleteEvent(id) {
  if (!confirm("Are you sure to delete this event?")) return;
  const res = await API.deleteEvent(id);
  if (!res.success) alert('❌ ' + res.message);
  else {
    alert('✅ Deleted!');
    location.reload();
  }
}
