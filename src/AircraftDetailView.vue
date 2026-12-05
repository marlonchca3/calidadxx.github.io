<template>
  <section id="detalle-aeronave" class="aircraft-detail">
    <div class="detail-page-heading">
      <div>
        <p class="panel-sub">Ficha de aeronave</p>
        <h2>{{ aircraft.code }} <span>— {{ aircraft.name }}</span></h2>
      </div>
      <button class="table-btn" type="button" @click="emit('back')">← Aeronaves</button>
    </div>

    <div class="detail-grid">
      <section class="detail-section">
        <div class="detail-title">
          <h3><span class="detail-icon danger">♟</span> Puntos conocidos activos</h3>
          <span class="detail-count">{{ activeIssues.length }}</span>
          <button class="table-btn primary-btn" type="button" @click="issueFormOpen = !issueFormOpen">＋ Informar de un problema</button>
        </div>
        <form v-if="issueFormOpen" class="detail-inline-form" @submit.prevent="saveIssue">
          <label>Descripción del problema
            <input v-model.trim="issueDraft" required maxlength="240" placeholder="Describe el problema">
          </label>
          <div class="detail-actions"><button class="table-btn primary-btn" :disabled="!canEdit">Guardar problema</button><button class="table-btn" type="button" @click="issueFormOpen = false">Cancelar</button></div>
        </form>
        <div v-for="issue in activeIssues" :key="issue.id" class="detail-list-row">
          <strong>{{ issue.description }}</strong><time>{{ issue.date }}</time>
          <button class="table-btn" type="button" :disabled="!canEdit" @click="resolveIssue(issue)">Resolver</button>
        </div>
        <p v-if="!activeIssues.length && !issueFormOpen" class="detail-empty">No hay puntos conocidos activos.</p>
      </section>

      <section class="detail-section">
        <h3><span class="detail-icon">♧</span> Certificados</h3>
        <div v-for="certificate in aircraft.certificates || []" :key="certificate.id" class="certificate-row">
          <span class="expiry-badge">ⓘ {{ certificate.name }} vence el {{ certificate.expiresAt }}</span>
        </div>
        <p v-if="!(aircraft.certificates || []).length" class="detail-empty">No se han registrado certificados.</p>
      </section>

      <section class="detail-section">
        <h3><span class="detail-icon">▦</span> Masa y equilibrio</h3>
        <p class="detail-empty detail-message">La envolvente W&amp;B aún no está configurada.</p>
      </section>

      <section class="detail-section">
        <div class="detail-title">
          <h3><span class="detail-icon purple">▦</span> Reservas</h3>
          <button class="table-btn primary-btn" type="button" @click="reservationFormOpen = !reservationFormOpen">＋ Nueva reserva</button>
        </div>
        <form v-if="reservationFormOpen" class="detail-inline-form" @submit.prevent="saveReservation">
          <div class="detail-form-grid">
            <label>Fecha<input v-model="reservationDraft.date" type="date" required></label>
            <label>Desde<input v-model="reservationDraft.start" type="time" required></label>
            <label>Hasta<input v-model="reservationDraft.end" type="time" required></label>
            <label>Piloto<input v-model.trim="reservationDraft.pilot" required maxlength="120"></label>
          </div>
          <div class="detail-actions"><button class="table-btn primary-btn" :disabled="!canEdit">Guardar reserva</button><button class="table-btn" type="button" @click="reservationFormOpen = false">Cancelar</button></div>
        </form>
        <div v-for="reservation in reservations" :key="reservation.id" class="detail-list-row reservation-row">
          <span class="pending-badge">{{ reservation.status || 'Pendiente' }}</span>
          <time>{{ reservation.date }} {{ reservation.start }}</time><span>{{ reservation.end }}</span><span>{{ reservation.pilot }}</span>
        </div>
        <p v-if="!reservations.length && !reservationFormOpen" class="detail-empty">No hay reservas registradas.</p>
      </section>

      <section class="detail-section">
        <div class="detail-title">
          <h3><span class="detail-icon blue">▤</span> Vuelos recientes</h3>
          <div class="detail-actions">
            <button class="table-btn primary-btn" type="button" @click="emit('open-flights')">＋ Registrar un vuelo</button>
            <button class="table-btn" type="button" @click="emit('open-flights')">⌖ Importar GPS</button>
            <button class="table-btn" type="button" @click="scrollToRoutes">▥ Pistas</button>
          </div>
        </div>
        <div v-for="flight in recentFlights" :key="flight.id" class="recent-flight-row">
          <time>{{ flight.date }}</time><strong>{{ flight.departure }} → {{ flight.arrival }}</strong><span>{{ flight.flightTime ? `${flight.flightTime} h` : '—' }}</span>
        </div>
        <p v-if="!recentFlights.length" class="detail-empty">Aún no se han registrado vuelos.</p>
      </section>

      <section class="detail-section">
        <h3><span class="detail-icon orange">⚒</span> Mantenimiento</h3>
        <p v-if="upcomingMaintenance.length" class="expiry-badge">◷ {{ upcomingMaintenance.length }} próximamente</p>
        <div v-for="item in upcomingMaintenance" :key="item.id" class="maintenance-row">
          <strong>{{ item.name }}</strong><span>{{ maintenanceStatus(item, aircraft.maintenanceCounters).label }}</span>
        </div>
        <p v-if="!upcomingMaintenance.length" class="detail-empty detail-message">No hay mantenimientos próximos registrados.</p>
      </section>
    </div>

    <section id="rutas-gps" class="detail-section gps-section">
      <h3><span class="detail-icon teal">▱</span> Rutas GPS</h3>
      <div class="gps-placeholder">
        <p>No hay rutas GPS para mostrar.</p>
        <button class="table-btn" type="button" @click="emit('open-flights')">Importar una ruta desde Vuelos</button>
      </div>
    </section>

    <div class="detail-grid detail-lower-grid">
      <section class="detail-section">
        <h3><span class="detail-icon danger">♡</span> Aeronavegabilidad</h3>
        <p class="detail-empty detail-message">No se han configurado documentos de aeronavegabilidad.</p>
      </section>

      <section class="detail-section detail-wide">
        <h3>Componentes</h3>
        <div v-if="aircraft.rows?.length" class="detail-components">
          <div v-for="row in aircraft.rows" :key="`${row.component}-${row.series}`" class="detail-component-row">
            <strong>{{ row.component || 'Componente sin nombre' }}<small v-if="row.series"> · {{ row.series }}</small></strong>
            <span v-if="row.workshop">Taller: {{ row.workshop }}</span>
            <span v-if="row.overhaul">Overhaul: {{ row.overhaul }}</span>
          </div>
        </div>
        <p v-else class="detail-empty detail-message">No hay componentes registrados para esta aeronave.</p>
      </section>

      <section class="detail-section">
        <div class="detail-title">
          <h3><span class="detail-icon orange">▣</span> Registro de combustible</h3>
        </div>
        <div class="fuel-summary"><span>Combustible a bordo</span><strong>{{ aircraft.fuelOnBoard || 'Desconocido' }}</strong><small>Anota el combustible restante al final de cada vuelo para verlo aquí.</small></div>
        <p class="detail-empty detail-message">Aún no se han registrado repostajes.</p>
      </section>

      <section class="detail-section">
        <h3><span class="detail-icon blue">▱</span> Documentos</h3>
        <p class="detail-empty detail-message">No hay documentos registrados para esta aeronave.</p>
      </section>
    </div>
  </section>
</template>

<script setup>
import { computed, reactive, ref } from 'vue';
import { maintenanceStatus } from './maintenance.js';

const props = defineProps({
  aircraft: { type: Object, required: true },
  canEdit: Boolean
});
const emit = defineEmits(['back', 'open-flights', 'save-details']);
const issueFormOpen = ref(false);
const reservationFormOpen = ref(false);
const issueDraft = ref('');
const reservationDraft = reactive({ date: localDate(), start: '13:00', end: '15:00', pilot: '' });
const activeIssues = computed(() => (props.aircraft.knownIssues || []).filter(issue => !issue.resolved));
const reservations = computed(() => props.aircraft.reservations || []);
const recentFlights = computed(() => [...(props.aircraft.flights || [])].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3));
const upcomingMaintenance = computed(() => (props.aircraft.maintenance || []).filter(item => !item.completed).slice(0, 3));

function localDate() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function saveIssue() {
  if (!props.canEdit || !issueDraft.value) return;
  const issues = [...(props.aircraft.knownIssues || []), {
    id: crypto.randomUUID(),
    description: issueDraft.value,
    date: localDate(),
    resolved: false
  }];
  emit('save-details', { aircraftId: props.aircraft.id, knownIssues: issues });
  issueDraft.value = '';
  issueFormOpen.value = false;
}

function resolveIssue(issue) {
  if (!props.canEdit) return;
  const issues = (props.aircraft.knownIssues || []).map(item => item.id === issue.id ? { ...item, resolved: true } : item);
  emit('save-details', { aircraftId: props.aircraft.id, knownIssues: issues });
}

function saveReservation() {
  if (!props.canEdit || !reservationDraft.pilot.trim() || reservationDraft.end <= reservationDraft.start) return;
  const next = {
    ...reservationDraft,
    id: crypto.randomUUID(),
    status: 'Pendiente'
  };
  emit('save-details', { aircraftId: props.aircraft.id, reservations: [...reservations.value, next] });
  reservationDraft.date = localDate();
  reservationDraft.start = '13:00';
  reservationDraft.end = '15:00';
  reservationDraft.pilot = '';
  reservationFormOpen.value = false;
}

function scrollToRoutes() {
  document.getElementById('rutas-gps')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
</script>

<style scoped>
.aircraft-detail { display:grid; gap:30px; }
.detail-page-heading,.detail-title,.detail-actions { display:flex; align-items:center; gap:10px; flex-wrap:wrap; }
.detail-page-heading { justify-content:space-between; }
.detail-page-heading > div { min-width:0; }
.detail-page-heading h2 { margin:2px 0 0; overflow-wrap:anywhere; }
.detail-page-heading h2 span { color:var(--muted); font-weight:500; }
.detail-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:30px 22px; align-items:start; }
.detail-section { min-width:0; }
.detail-section h3 { display:flex; align-items:center; gap:9px; margin:0 0 14px; color:var(--text); font-size:clamp(19px,2vw,24px); }
.detail-title { min-height:42px; margin-bottom:12px; }
.detail-title h3 { margin:0; }
.detail-title .primary-btn { margin-left:auto; }
.detail-icon { width:28px; height:28px; display:inline-grid; place-items:center; flex:0 0 auto; border-radius:8px; color:#b8d5f7; background:rgba(90,145,204,.18); font-size:17px; }
.detail-icon.danger { color:#ff6565; background:rgba(195,35,35,.18); }
.detail-icon.purple { color:#d5a5ff; background:rgba(123,44,190,.22); }
.detail-icon.blue { color:#83c2ff; background:rgba(47,116,194,.22); }
.detail-icon.orange { color:#ff9f4b; background:rgba(200,91,16,.22); }
.detail-icon.teal { color:#5ce1c4; background:rgba(20,152,132,.2); }
.detail-count,.pending-badge { border-radius:6px; padding:3px 8px; color:#2b1d00; background:#ffbe16; font-size:12px; font-weight:700; white-space:nowrap; }
.detail-title .table-btn { min-height:36px; }
.primary-btn { background:linear-gradient(135deg,#39acd7,#2998c6); color:#fff; border-color:transparent; }
.detail-section .table-btn:hover { filter:brightness(1.08); }
.detail-list-row,.recent-flight-row,.maintenance-row,.certificate-row { min-height:42px; display:flex; align-items:center; gap:12px; padding:8px 12px; border-bottom:1px solid var(--line-strong); color:var(--muted); font-size:14px; }
.detail-list-row strong { flex:1; color:var(--text); line-height:1.45; }
.detail-list-row time { white-space:nowrap; }
.recent-flight-row { display:grid; grid-template-columns:minmax(90px,1fr) minmax(120px,1.3fr) auto; }
.recent-flight-row strong { color:var(--text); }
.detail-empty { margin:0; color:var(--muted); font-size:14px; }
.detail-message { min-height:52px; display:flex; align-items:center; padding:12px 14px; border:1px solid var(--line-strong); border-radius:12px; background:var(--card-bg); }
.expiry-badge { width:fit-content; padding:5px 9px; border-radius:14px; color:#f7c500; background:rgba(128,91,0,.32); font-size:12px; font-weight:700; }
.certificate-row { border-bottom:1px solid var(--line-strong); }
.detail-inline-form { display:grid; gap:12px; margin:10px 0; padding:14px; border:1px solid var(--line-strong); border-radius:10px; background:var(--card-bg); }
.detail-inline-form label,.detail-form-grid label { display:grid; gap:6px; color:var(--muted); font-size:13px; }
.detail-inline-form input { width:100%; min-width:0; min-height:38px; padding:8px 10px; border:1px solid var(--line-strong); border-radius:7px; color:var(--text); background:var(--bg-2); font:inherit; }
.detail-form-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; }
.detail-actions { justify-content:flex-start; }
.maintenance-row { justify-content:space-between; }
.gps-section { margin-top:2px; }
.gps-placeholder { min-height:220px; display:grid; place-content:center; justify-items:center; gap:14px; border:1px solid var(--line-strong); border-radius:14px; color:var(--muted); background-color:var(--card-bg); background-image:linear-gradient(26deg,transparent 48%,rgba(126,161,182,.07) 49%,rgba(126,161,182,.07) 50%,transparent 51%),linear-gradient(152deg,transparent 46%,rgba(126,161,182,.06) 47%,rgba(126,161,182,.06) 48%,transparent 49%); background-size:150px 100px,190px 120px; }
.gps-placeholder p { margin:0; }
.detail-lower-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
.detail-wide { grid-column:1 / -1; }
.detail-components { overflow:hidden; border:1px solid var(--line-strong); border-radius:12px; background:var(--card-bg); }
.detail-component-row { display:flex; justify-content:space-between; gap:12px; padding:12px 14px; border-bottom:1px solid var(--line-strong); color:var(--muted); font-size:14px; }
.detail-component-row:last-child { border-bottom:0; }
.detail-component-row strong { color:var(--text); }
.detail-component-row small { color:var(--muted); font-weight:400; }
.fuel-summary { display:grid; grid-template-columns:1fr auto; gap:5px 12px; padding:14px; border:1px solid var(--line-strong); border-radius:12px; background:var(--card-bg); color:var(--muted); }
.fuel-summary strong { color:var(--text); }
.fuel-summary small { grid-column:1/-1; }
.fuel-summary + .detail-message { margin-top:10px; }
@media(max-width:850px) {
  .detail-grid,.detail-lower-grid { grid-template-columns:1fr; gap:24px; }
  .detail-wide { grid-column:auto; }
}
@media(max-width:560px) {
  .detail-title { align-items:flex-start; }
  .detail-title .primary-btn { margin-left:0; }
  .detail-title .detail-actions { width:100%; }
  .detail-form-grid { grid-template-columns:1fr; }
  .detail-list-row { align-items:flex-start; flex-wrap:wrap; }
  .recent-flight-row { grid-template-columns:1fr auto; }
  .recent-flight-row strong { grid-column:1/-1; grid-row:2; }
  .detail-component-row { align-items:flex-start; flex-direction:column; }
}
</style>
