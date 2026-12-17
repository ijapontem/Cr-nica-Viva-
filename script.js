(() => {
  const PETS_KEY = "patitasSpa_pets";
  const APPOINTMENTS_KEY = "patitasSpa_appointments";
  const $ = (selector) => document.querySelector(selector);
  const read = (key) => {
    try { return JSON.parse(localStorage.getItem(key)) || []; }
    catch { return []; }
  };
  const save = (key, data) => localStorage.setItem(key, JSON.stringify(data));
  let pets = read(PETS_KEY);
  let appointments = read(APPOINTMENTS_KEY);

  const petForm = $("#petForm");
  const appointmentForm = $("#appointmentForm");
  const petSelect = $("#petSelect");

  function render() {
    $("#petCount").textContent = pets.length;
    $("#appointmentCount").textContent = appointments.length;
    petSelect.innerHTML = pets.length
      ? '<option value="">Seleccionar mascota</option>' + pets.map(p => `<option value="${p.id}">${escapeHTML(p.name)} — ${escapeHTML(p.owner)}</option>`).join("")
      : '<option value="">Primero registra una mascota</option>';

    $("#petList").innerHTML = pets.length ? pets.map(p => `
      <article class="record-item">
        <div><strong>🐾 ${escapeHTML(p.name)} <span style="font-weight:400;color:#74817b">· ${escapeHTML(p.species)}</span></strong>
        <small>${escapeHTML(p.breed || "Raza no indicada")} · ${escapeHTML(p.age || "Edad no indicada")}<br>Dueño: ${escapeHTML(p.owner)} · ${escapeHTML(p.phone)}${p.notes ? "<br>Nota: " + escapeHTML(p.notes) : ""}</small></div>
        <button class="delete" data-delete-pet="${p.id}" type="button">Eliminar</button>
      </article>`).join("") : '<p class="empty">Aún no hay mascotas registradas.</p>';

    const sorted = [...appointments].sort((a,b) => (a.date + a.time).localeCompare(b.date + b.time));
    $("#appointmentList").innerHTML = sorted.length ? sorted.map(a => {
      const pet = pets.find(p => p.id === a.petId);
      return `<article class="record-item">
        <div><strong>📅 ${escapeHTML(a.date)} · ${escapeHTML(a.time)}</strong>
        <small>${escapeHTML(pet ? pet.name : "Mascota eliminada")} · ${escapeHTML(a.service)}${a.notes ? "<br>" + escapeHTML(a.notes) : ""}</small></div>
        <button class="delete" data-delete-appointment="${a.id}" type="button">Cancelar</button>
      </article>`;
    }).join("") : '<p class="empty">Todavía no hay citas agendadas.</p>';
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;"
    })[char]);
  }

  petForm.addEventListener("submit", event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(petForm).entries());
    pets.push({ ...data, id: String(Date.now()) });
    save(PETS_KEY, pets);
    petForm.reset();
    $("#petMessage").textContent = "¡Mascota registrada correctamente!";
    render();
  });

  appointmentForm.addEventListener("submit", event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(appointmentForm).entries());
    if (!pets.some(p => p.id === data.petId)) {
      $("#appointmentMessage").textContent = "Registra y selecciona una mascota antes de agendar.";
      return;
    }
    const chosen = new Date(`${data.date}T${data.time}:00`);
    if (chosen < new Date()) {
      $("#appointmentMessage").textContent = "Selecciona una fecha y hora futura.";
      return;
    }
    const occupied = appointments.some(a => a.date === data.date && a.time === data.time);
    if (occupied) {
      $("#appointmentMessage").textContent = "Ese horario ya está reservado. Elige otro.";
      return;
    }
    appointments.push({ ...data, id: String(Date.now()) });
    save(APPOINTMENTS_KEY, appointments);
    appointmentForm.reset();
    $("#appointmentMessage").textContent = "¡Cita agendada! Te esperamos con tu mascota.";
    render();
  });

  document.addEventListener("click", event => {
    const petId = event.target.dataset.deletePet;
    const appointmentId = event.target.dataset.deleteAppointment;
    if (petId) {
      pets = pets.filter(p => p.id !== petId);
      save(PETS_KEY, pets);
      render();
    }
    if (appointmentId) {
      appointments = appointments.filter(a => a.id !== appointmentId);
      save(APPOINTMENTS_KEY, appointments);
      render();
    }
  });

  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0,10);
  $("#appointmentDate").min = localToday;
  $("#year").textContent = today.getFullYear();
  render();
})();