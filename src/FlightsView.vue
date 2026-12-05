<template>
  <section id="vuelos" class="panel flights-view">
    <div class="flights-heading">
      <h2><span aria-hidden="true">⊕</span> Registrar un vuelo</h2>
      <button class="table-btn" type="button" @click="resetForm">× Cancelar</button>
    </div>

    <form class="flight-form" @submit.prevent="saveFlight">
      <section class="flight-section">
        <h3><span aria-hidden="true">⌖</span> Ruta GPS <small>(opcional)</small></h3>
        <p>Sube un archivo GPX, KML o CSV como referencia para este registro.</p>
        <input type="file" accept=".gpx,.kml,.csv">
      </section>

      <section class="flight-section">
        <h3><span aria-hidden="true">✈</span> Avión</h3>
        <label>Avión
          <select v-model="draft.aircraftId" required :disabled="!aircrafts.length">
            <option v-for="aircraft in aircrafts" :key="aircraft.id" :value="aircraft.id">{{ aircraft.code }} — {{ aircraft.name }}</option>
          </select>
        </label>
      </section>

      <section class="flight-section">
        <label>Fecha <span class="required">*</span>
          <input v-model="draft.date" type="date" required>
        </label>
      </section>

      <section class="flight-section">
        <h3><span aria-hidden="true">♧</span> Tripulación y rol</h3>
        <fieldset class="flight-role">
          <legend>Mi papel en este vuelo</legend>
          <label><input v-model="draft.role" type="radio" value="pic"> <strong>PIC</strong> — Piloto al mando</label>
          <label><input v-model="draft.role" type="radio" value="dual"> <strong>Estudiante dual</strong></label>
          <label><input v-model="draft.role" type="radio" value="none"> No estoy registrando nada en mi libro de registro de piloto.</label>
        </fieldset>
        <label v-if="draft.role !== 'none'">PIC / Comandante <span class="required">*</span>
          <input v-model.trim="draft.pic" :required="draft.role !== 'none'" maxlength="120" placeholder="Nombre del piloto al mando">
        </label>
        <div class="flight-fields">
          <label>Segundo tripulante <small>(opcional)</small>
            <input v-model.trim="draft.secondCrew" maxlength="120" placeholder="p. ej. M. Dupont">
          </label>
          <label>Rol
            <select v-model="draft.secondCrewRole">
              <option value="">Seleccionar...</option>
              <option value="PIC">PIC — Piloto al mando</option>
              <option value="SIC">SIC — Segundo al mando</option>
              <option value="Instructor">Instructor</option>
              <option value="Estudiante">Estudiante</option>
              <option value="Observador">Observador</option>
            </select>
          </label>
        </div>
      </section>

      <section class="flight-section">
        <h3><span aria-hidden="true">⌖</span> Ruta</h3>
        <div class="flight-fields">
          <label>Salida <small>(OACI)</small> <span class="required">*</span>
            <input v-model.trim="draft.departure" required maxlength="4" placeholder="Ej. EBOS">
          </label>
          <label>Llegada <small>(OACI)</small> <span class="required">*</span>
            <input v-model.trim="draft.arrival" required maxlength="4" placeholder="Ej. EBBR">
          </label>
        </div>
      </section>

      <section class="flight-section">
        <h3><span aria-hidden="true">◷</span> Horarios <small>(UTC, opcional)</small></h3>
        <p class="flight-note">La salida y la llegada corresponden al arranque y la parada del motor. El despegue y el aterrizaje corresponden al segmento de vuelo.</p>
        <div class="flight-fields">
          <label>Salida
            <input v-model="draft.engineStart" type="time">
          </label>
          <label>Llegada
            <input v-model="draft.engineStop" type="time">
          </label>
          <label>Despegue
            <input v-model="draft.takeoff" type="time">
          </label>
          <label>Tiempo de aterrizaje
            <input v-model="draft.landing" type="time">
          </label>
        </div>
      </section>

      <section class="flight-section flight-logbook">
        <h3><span aria-hidden="true">▤</span> Libro de registro de la aeronave <small>(contadores, fotos, combustible)</small></h3>
        <h4>◉ Contadores</h4>
        <p>Tanto la notación de horas decimales (1.5) como la notación de dos puntos H:MM (1:30) funcionan.</p>
        <div class="flight-fields">
          <label>Arranque del contador del motor <small>(h, opcional)</small>
            <input v-model="draft.engineStartMeter" inputmode="decimal" placeholder="p. ej. 784.3">
          </label>
          <label>Fin del contador del motor <small>(h, opcional)</small>
            <input v-model="draft.engineEndMeter" inputmode="decimal">
          </label>
          <label>Tiempo de funcionamiento del motor <small>(h, calculado automáticamente)</small>
            <input :value="engineTime" readonly>
              <small>Calculado a partir de los contadores de motor o los horarios de salida/llegada.</small>
          </label>
          <span aria-hidden="true"></span>
          <label>Inicio del contador de vuelos <small>(h)</small>
            <input v-model="draft.flightStartMeter" inputmode="decimal">
          </label>
          <label>Extremo del contador de vuelos <small>(h)</small>
            <input v-model="draft.flightEndMeter" inputmode="decimal">
          </label>
          <label>Tiempo de vuelo <small>(h, calculado automáticamente)</small>
            <input :value="flightTime" readonly>
            <small>Calculado a partir de los contadores de vuelo o los tiempos de despegue/aterrizaje.</small>
          </label>
        </div>
      </section>

      <section class="flight-section">
        <h3><span aria-hidden="true">◇</span> Naturaleza y pasajeros</h3>
        <label>Naturaleza del vuelo <small>(opcional)</small>
          <input v-model.trim="draft.nature" maxlength="160" placeholder="p. ej. Navegación">
        </label>
        <label>Pasajeros <small>(opcional)</small>
          <textarea v-model.trim="draft.passengers" rows="2" maxlength="500" placeholder="Nombre de los pasajeros"></textarea>
        </label>
      </section>

      <p v-if="message" class="flight-message" role="status">{{ message }}</p>
      <p v-if="!canEdit" class="flight-note">Solo los editores pueden registrar vuelos.</p>
      <div class="flight-actions">
        <button class="table-btn" type="submit" :disabled="!canEdit || !aircrafts.length">Guardar vuelo</button>
        <button class="table-btn" type="button" @click="resetForm">Cancelar</button>
      </div>
    </form>

    <section class="saved-flights">
      <h3>Vuelos registrados</h3>
      <div class="flight-table-wrap">
        <table class="flight-table">
          <thead><tr><th>Fecha</th><th>Aeronave</th><th>Ruta</th><th>PIC</th><th>Tiempo de vuelo</th></tr></thead>
          <tbody>
            <tr v-for="flight in savedFlights" :key="flight.id">
              <td>{{ flight.date }}</td><td>{{ flight.aircraftCode }}</td><td>{{ flight.departure }} → {{ flight.arrival }}</td><td>{{ flight.pic || '—' }}</td><td>{{ flight.flightTime || '—' }}</td>
            </tr>
            <tr v-if="!savedFlights.length"><td colspan="5" class="flight-empty">Aún no hay vuelos registrados.</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  </section>
</template>

<script setup>
import { computed, reactive, ref, watch } from 'vue';
import { durationHours } from './flights.js';

const props = defineProps({
  aircrafts: { type: Array, required: true },
  selectedId: String,
  canEdit: Boolean
});
const emit = defineEmits(['save']);
const message = ref('');
const makeDraft = () => ({
  aircraftId: props.selectedId || props.aircrafts[0]?.id || '',
  date: localDate(),
  role: 'pic',
  pic: '',
  secondCrew: '',
  secondCrewRole: '',
  departure: '',
  arrival: '',
  engineStart: '',
  engineStop: '',
  takeoff: '',
  landing: '',
  engineStartMeter: '',
  engineEndMeter: '',
  flightStartMeter: '',
  flightEndMeter: '',
  nature: '',
  passengers: ''
});
const draft = reactive(makeDraft());
const savedFlights = computed(() => props.aircrafts.flatMap(aircraft =>
  (aircraft.flights || []).map(flight => ({ ...flight, aircraftCode: aircraft.code }))
).sort((a, b) => b.date.localeCompare(a.date)));
const duration = (start, end) => durationHours(start, end);
const engineTime = computed(() => {
  if (draft.engineStartMeter || draft.engineEndMeter) return duration(draft.engineStartMeter, draft.engineEndMeter);
  return durationHours(draft.engineStart, draft.engineStop, true);
});
const flightTime = computed(() => {
  if (draft.flightStartMeter || draft.flightEndMeter) return duration(draft.flightStartMeter, draft.flightEndMeter);
  return durationHours(draft.takeoff, draft.landing, true);
});

watch(() => props.selectedId, id => {
  if (id && !draft.aircraftId) draft.aircraftId = id;
});

function localDate() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

function resetForm() {
  Object.assign(draft, makeDraft());
  message.value = '';
}

function saveFlight() {
  if (!props.canEdit) return;
  const aircraft = props.aircrafts.find(item => item.id === draft.aircraftId);
  if (!aircraft) return;
  const flight = {
    ...draft,
    id: crypto.randomUUID(),
    departure: draft.departure.toUpperCase(),
    arrival: draft.arrival.toUpperCase(),
    engineTime: engineTime.value,
    flightTime: flightTime.value
  };
  emit('save', { aircraftId: aircraft.id, flights: [...(aircraft.flights || []), flight] });
  resetForm();
  message.value = 'Vuelo registrado correctamente.';
}
</script>

<style scoped>
.flights-view { color: var(--text); }
.flights-heading,.flight-actions { display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap; }
.flights-heading { margin-bottom:22px; }
.flights-heading h2 { display:flex; align-items:center; gap:8px; margin:0; }
.flights-heading h2 span { font-size:26px; font-weight:400; }
.flight-form { display:grid; gap:0; }
.flight-section { display:grid; gap:14px; padding:22px 0; border-bottom:1px solid var(--line-strong); }
.flight-section:first-child { padding-top:0; }
.flight-section h3,.saved-flights h3 { margin:0; color:var(--muted); font-size:16px; }
.flight-section h3 small,.flight-section label small { color:var(--muted); font-weight:400; }
.flight-section h4 { margin:0; color:var(--muted); font-size:15px; }
.flight-section p { margin:0; color:var(--muted); font-size:14px; line-height:1.55; }
.flight-section label { display:flex; flex-direction:column; gap:8px; min-width:0; font-size:14px; }
.flight-section input:not([type="radio"]):not([type="file"]),.flight-section select,.flight-section textarea,.flight-section input[type="file"] { width:100%; min-width:0; min-height:40px; padding:9px 11px; border:1px solid var(--line-strong); border-radius:7px; color:var(--text); background:var(--bg-2); font:inherit; color-scheme:inherit; }
.flight-section input[readonly] { opacity:.78; }
.flight-section input[type="file"] { padding:7px; }
.flight-section input[type="radio"] { accent-color:var(--accent); }
.flight-section :is(input,select,textarea):focus-visible { outline:2px solid var(--accent); outline-offset:2px; }
.flight-section textarea { resize:vertical; }
.required { color:var(--danger); }
.flight-fields { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:18px 22px; }
.flight-role { display:flex; flex-wrap:wrap; gap:12px 20px; margin:0; padding:0; border:0; }
.flight-role legend { margin-bottom:12px; font-size:14px; font-weight:600; }
.flight-role label { display:flex; flex-direction:row; align-items:center; gap:6px; }
.flight-note { color:var(--muted); font-size:13px!important; }
.flight-logbook { padding:18px; margin-top:20px; border:1px solid var(--line-strong); border-radius:10px; background:var(--card-bg-2); }
.flight-actions { justify-content:flex-start; padding-top:20px; }
.flight-message { color:var(--ok); }
.saved-flights { margin-top:28px; }
.saved-flights h3 { margin-bottom:12px; }
.flight-table-wrap { overflow-x:auto; }
.flight-table { width:100%; border-collapse:collapse; font-size:14px; }
.flight-table th,.flight-table td { padding:12px; border-bottom:1px solid var(--line-strong); text-align:left; }
.flight-table th { color:var(--muted); white-space:nowrap; }
.flight-empty { padding:24px!important; color:var(--muted); text-align:center!important; }
@media(max-width:640px) {
  .flight-fields { grid-template-columns:1fr; }
  .flight-role { flex-direction:column; }
  .flight-logbook { padding:14px; }
}
</style>
