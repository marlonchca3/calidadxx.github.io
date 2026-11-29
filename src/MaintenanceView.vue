<template>
  <section id="mantenimiento" class="panel maintenance-view">
    <div class="maintenance-heading">
      <div><h2>Mantenimiento</h2><p class="panel-sub">Programa inspecciones y controla los vencimientos de tus aeronaves.</p></div>
      <button class="table-btn" :disabled="!canEdit || !aircrafts.length" @click="openForm()">+ Añadir mantenimiento</button>
    </div>
    <div class="maintenance-sync" :class="{ 'has-error': cloudError }" role="status" aria-live="polite">
      <strong>Firebase · {{ cloudStatus }}</strong>
      <span v-if="cloudError">No se pudo confirmar la sincronización. {{ cloudErrorMessage }}</span>
      <span v-else-if="cloudStatus === 'Guardando'">Guardando los cambios en Firebase…</span>
      <span v-else-if="cloudStatus === 'Guardado' || cloudStatus === 'Sincronizado'">Datos sincronizados con Firebase.</span>
      <span v-else>El estado de conexión se actualiza automáticamente.</span>
    </div>
    <label class="maintenance-filter">Aeronave
      <select v-model="filter"><option value="">Todas las aeronaves</option><option v-for="aircraft in aircrafts" :key="aircraft.id" :value="aircraft.id">{{ aircraft.code }} — {{ aircraft.name }}</option></select>
    </label>
    <form v-if="activeAircraft" class="maintenance-counters" @submit.prevent="saveCounters">
      <label>Horas de motor actuales<input v-model.number="counters.engine" type="number" min="0" step="0.1" :disabled="!canEdit"></label>
      <label>Horas de vuelo actuales<input v-model.number="counters.flight" type="number" min="0" step="0.1" :disabled="!canEdit"></label>
      <label>Aterrizajes actuales<input v-model.number="counters.landings" type="number" min="0" step="1" :disabled="!canEdit"></label>
      <button class="table-btn" :disabled="!canEdit">Guardar lecturas</button>
    </form>
    <p v-if="!canEdit" class="panel-sub">Solo lectura. Los editores pueden gestionar mantenimientos.</p>
    <p role="status" class="panel-sub">{{ message }}</p>

    <form v-if="draft" class="maintenance-form" @submit.prevent="saveItem">
      <h3>{{ draft.id ? 'Editar mantenimiento' : 'Nuevo mantenimiento' }}</h3>
      <fieldset :disabled="!canEdit">
        <div class="maintenance-fields">
          <label>Aeronave *<select v-model="draft.aircraftId" required :disabled="Boolean(draft.id)"><option v-for="aircraft in aircrafts" :key="aircraft.id" :value="aircraft.id">{{ aircraft.code }}</option></select></label>
          <label>Nombre *<input v-model.trim="draft.name" required maxlength="160" placeholder="Ej. Cambio de aceite y filtro de 50 h"></label>
          <label>Tipo *<select v-model="draft.type" @change="draft.due = ''; draft.interval = ''; draft.warning = 10"><option value="calendar">Calendario (por fecha)</option><option value="hours">Horas</option><option value="landings">Aterrizajes</option></select></label>
          <label>Componente (opcional)<input v-model.trim="draft.component" maxlength="120" list="maintenance-components" placeholder="Célula / general"><datalist id="maintenance-components"><option>Célula / general</option><option>Motor izquierdo</option><option>Motor derecho</option><option>Hélice izquierda</option><option>Hélice derecha</option></datalist></label>
          <label v-if="draft.type === 'hours'">Medido respecto a<select v-model="draft.basis"><option value="engine">Horas de motor</option><option value="flight">Horas de vuelo</option></select></label>
          <label>Vencimiento ({{ unit(draft) }}) *<input v-model="draft.due" required :type="draft.type === 'calendar' ? 'date' : 'number'" min="0" :step="draft.type === 'landings' ? 1 : 0.1"></label>
          <label>Repetir cada ({{ draft.type === 'calendar' ? 'días' : unit(draft) }}, opcional)<input v-model.number="draft.interval" type="number" :min="draft.type === 'hours' ? 0.1 : 1" :step="draft.type === 'hours' ? 0.1 : 1"></label>
          <label>Avisar antes ({{ draft.type === 'calendar' ? 'días' : unit(draft) }})<input v-model.number="draft.warning" required type="number" min="0" :step="draft.type === 'hours' ? 0.1 : 1"></label>
          <label>Último servicio<input v-model="draft.lastService" type="date" :max="localDate()"></label>
        </div>
        <div class="maintenance-actions"><button class="table-btn" type="submit">Guardar mantenimiento</button><button class="table-btn" type="button" @click="draft = null">Cancelar</button></div>
      </fieldset>
    </form>

    <form v-if="service" class="maintenance-form" @submit.prevent="finishService">
      <h3>Registrar servicio: {{ service.item.name }}</h3>
      <div class="maintenance-fields"><label>Fecha del servicio *<input v-model="service.date" type="date" required :max="localDate()"></label><label v-if="service.item.type !== 'calendar'">Lectura al realizar el servicio ({{ unit(service.item) }}) *<input v-model.number="service.reading" type="number" min="0" :step="service.item.type === 'landings' ? 1 : 0.1" required></label></div>
      <p class="panel-sub">Si hay un intervalo, el próximo vencimiento se calcula desde este servicio.</p>
      <div class="maintenance-actions"><button class="table-btn" :disabled="!canEdit">Confirmar servicio</button><button type="button" class="table-btn" @click="service = null">Cancelar</button></div>
    </form>

    <div class="maintenance-table-wrap"><table class="maintenance-table">
      <thead><tr><th>Aeronave</th><th>Ítem / componente</th><th>Tipo</th><th>Vencimiento</th><th>Intervalo</th><th>Último servicio</th><th>Estado</th><th>Acciones</th></tr></thead>
      <tbody><tr v-for="entry in entries" :key="`${entry.aircraft.id}-${entry.item.id}`">
        <td><button class="table-btn" @click="filter = entry.aircraft.id">{{ entry.aircraft.code }}</button></td>
        <td><strong>{{ entry.item.name }}</strong><small>{{ entry.item.component || 'Célula / general' }}</small></td>
        <td>{{ types[entry.item.type] }}<small v-if="entry.item.type === 'hours'">{{ entry.item.basis === 'flight' ? 'Horas de vuelo' : 'Horas de motor' }}</small></td>
        <td>{{ entry.item.due }} {{ entry.item.type === 'calendar' ? '' : unit(entry.item) }}</td>
        <td>{{ entry.item.interval ? `${entry.item.interval} ${entry.item.type === 'calendar' ? 'días' : unit(entry.item)}` : 'Sin repetición' }}</td>
        <td>{{ entry.item.lastService || '—' }}</td>
        <td><span class="maintenance-status" :class="status(entry).tone">{{ status(entry).label }}</span></td>
        <td><div class="maintenance-actions"><button class="table-btn" :disabled="!canEdit || entry.item.completed" @click="startService(entry)">Realizado</button><button class="table-btn" :disabled="!canEdit" @click="openForm(entry)">Editar</button><button class="table-btn" :disabled="!canEdit" @click="remove(entry)">Eliminar</button></div></td>
      </tr><tr v-if="!entries.length"><td colspan="8" class="maintenance-empty">No hay mantenimientos registrados. Añade el primero para programar su seguimiento.</td></tr></tbody>
    </table></div>
  </section>
</template>

<script setup>
import { computed, ref, watch } from 'vue';
import { localDate, maintenanceStatus, completeMaintenance } from './maintenance.js';
const props = defineProps({ aircrafts: { type: Array, required: true }, selectedId: String, canEdit: Boolean, cloudStatus: { type: String, default: 'Conectando' }, cloudError: Boolean, cloudErrorMessage: String });
const emit = defineEmits(['save']);
const filter = ref('');
const draft = ref(null);
const service = ref(null);
const message = ref('');
const counters = ref({});
const types = { calendar: 'Calendario', hours: 'Horas', landings: 'Aterrizajes' };
const activeAircraft = computed(() => props.aircrafts.find(a => a.id === filter.value));
watch(() => activeAircraft.value?.maintenanceCounters, value => { counters.value = { engine: '', flight: '', landings: '', ...value }; }, { immediate: true, deep: true });
const entries = computed(() => props.aircrafts.filter(a => !filter.value || a.id === filter.value).flatMap(aircraft => (aircraft.maintenance || []).map(item => ({ aircraft, item }))));
const unit = item => item.type === 'calendar' ? 'fecha' : item.type === 'landings' ? 'aterrizajes' : 'h';
const status = entry => maintenanceStatus(entry.item, entry.aircraft.maintenanceCounters);
function persist(aircraft, items, readings = aircraft.maintenanceCounters || {}) {
  if (!props.canEdit) return;
  emit('save', { aircraftId: aircraft.id, items, counters: { ...readings } });
  message.value = 'Cambios registrados. Consulta el estado de Firebase en esta pestaña.';
}
function openForm(entry) {
  service.value = null;
  draft.value = entry ? { ...entry.item, aircraftId: entry.aircraft.id } : { aircraftId: filter.value || props.selectedId || props.aircrafts[0]?.id, name: '', type: 'calendar', component: '', basis: 'engine', due: '', interval: '', warning: 10, lastService: '' };
}
function saveItem() {
  if (!props.canEdit || !draft.value.name.trim()) return;
  const { aircraftId, ...item } = draft.value;
  const aircraft = props.aircrafts.find(a => a.id === aircraftId);
  if (!aircraft) return;
  const items = [...(aircraft.maintenance || [])];
  const index = items.findIndex(i => i.id === item.id);
  item.id ||= crypto.randomUUID();
  item.completed = false;
  if (index < 0) items.push(item); else items[index] = item;
  persist(aircraft, items);
  draft.value = null;
}
function saveCounters() { persist(activeAircraft.value, activeAircraft.value.maintenance || [], counters.value); }
function remove(entry) {
  if (!props.canEdit || !window.confirm(`¿Eliminar el mantenimiento «${entry.item.name}» de ${entry.aircraft.code}?`)) return;
  persist(entry.aircraft, entry.aircraft.maintenance.filter(i => i.id !== entry.item.id));
  if (draft.value?.id === entry.item.id) draft.value = null;
  if (service.value?.item.id === entry.item.id) service.value = null;
}
function startService(entry) {
  draft.value = null;
  service.value = { ...entry, date: localDate(), reading: entry.aircraft.maintenanceCounters?.[entry.item.type === 'landings' ? 'landings' : entry.item.basis] ?? '' };
}
function finishService() {
  if (!props.canEdit) return;
  const { aircraft, item, date, reading } = service.value;
  const currentAircraft = props.aircrafts.find(a => a.id === aircraft.id);
  if (!currentAircraft?.maintenance?.some(i => i.id === item.id)) { service.value = null; return; }
  persist(currentAircraft, currentAircraft.maintenance.map(i => i.id === item.id ? completeMaintenance(i, date, reading) : i));
  service.value = null;
}
</script>

<style scoped>
.maintenance-heading,.maintenance-actions { display:flex; gap:10px; align-items:center; flex-wrap:wrap; }
.maintenance-heading { justify-content:space-between; margin-bottom:20px; }
.maintenance-sync { display:flex; flex-wrap:wrap; gap:10px; padding:14px; margin-bottom:20px; border:1px solid var(--line-strong); border-radius:8px; color:var(--muted); }
.maintenance-sync.has-error { border-color:var(--danger); color:var(--danger); }
.maintenance-filter { max-width:420px; }
.maintenance-view label { display:flex; flex-direction:column; gap:8px; color:var(--muted); font-size:14px; }
.maintenance-view input,.maintenance-view select { width:100%; min-width:0; padding:11px; border:1px solid var(--line-strong); border-radius:8px; color:var(--text); background:var(--bg-2); font:inherit; color-scheme:inherit; }
.maintenance-view :is(input,select,button):focus-visible { outline:2px solid var(--accent); outline-offset:3px; }
.maintenance-counters { display:flex; flex-wrap:wrap; align-items:end; gap:16px; margin:20px 0; }
.maintenance-counters label { flex:1 1 160px; }
.maintenance-form { border:1px solid var(--line-strong); padding:24px; border-radius:12px; background:var(--card-bg-2); margin:20px 0; }
.maintenance-form h3 { margin-top:0; }
.maintenance-form fieldset { border:0; padding:0; margin:0; min-width:0; }
.maintenance-fields { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:20px; margin-bottom:20px; }
.maintenance-table-wrap { overflow-x:auto; }
.maintenance-table { width:100%; border-collapse:collapse; font-size:14px; }
.maintenance-table th,.maintenance-table td { text-align:left; padding:16px 12px; border-bottom:1px solid var(--line-strong); }
.maintenance-table th { color:var(--muted); white-space:nowrap; }
.maintenance-table small { display:block; margin-top:5px; color:var(--muted); }
.maintenance-status { padding:5px 10px; border-radius:20px; white-space:nowrap; background:var(--bg-2); }
.maintenance-status.ok { color:var(--ok); }.maintenance-status.warn { color:var(--warn); }.maintenance-status.danger { color:var(--danger); }.maintenance-status.muted { color:var(--muted); }
.maintenance-empty { text-align:center!important; color:var(--muted); padding:35px!important; }
.maintenance-view button:disabled { opacity:.45; cursor:not-allowed; }
@media(max-width:640px) { .maintenance-fields { grid-template-columns:1fr; }.maintenance-form { padding:16px; } }
</style>
