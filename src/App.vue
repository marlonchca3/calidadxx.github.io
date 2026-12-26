<template>
  <div class="app-shell" :class="{ 'sidebar-collapsed': sidebarCollapsed, 'text-large': textSizeLarge }">
    <section v-if="!isAuthenticated" class="login-screen">
      <canvas id="three-bg" ref="threeBg" aria-hidden="true"></canvas>

      <form class="login-card" @submit.prevent="signInWithEmail">
        <button class="chip theme-toggle" type="button" :aria-label="theme === 'dark' ? 'Activar modo día' : 'Activar modo noche'" :aria-pressed="theme === 'light'" @click="toggleTheme">
              {{ theme === 'dark' ? '☀ Modo día' : '☾ Modo noche' }}
            </button>
        <div class="login-brand">
          <p>DIVMAAER</p>
          <h1>Control de Calidad</h1>
        </div>

        <label for="login-email">Correo</label>
        <input
          id="login-email"
          v-model.trim="loginEmail"
          class="login-input"
          type="email"
          autocomplete="username"
          placeholder="correo@ejemplo.com"
          :disabled="authBusy"
        >

        <label for="login-password">Contrasena</label>
        <div class="password-field">
          <input
            id="login-password"
            v-model="loginPassword"
            class="login-input"
            :type="passwordVisible ? 'text' : 'password'"
            autocomplete="current-password"
            placeholder="Contrasena"
            :disabled="authBusy"
          >
          <button
            class="password-eye-btn"
            type="button"
            aria-label="Ver contrasena mientras se presiona"
            title="Ver contrasena"
            :disabled="authBusy"
            @mousedown.prevent="showPassword"
            @mouseup="hidePassword"
            @mouseleave="hidePassword"
            @touchstart.prevent="showPassword"
            @touchend="hidePassword"
            @touchcancel="hidePassword"
            @keydown.space.prevent="showPassword"
            @keyup.space="hidePassword"
            @keydown.enter.prevent="showPassword"
            @keyup.enter="hidePassword"
          >
            <img class="btn-icon" :src="icons.eye" alt="" aria-hidden="true">
          </button>
        </div>

        <div class="login-actions">
          <button class="login-btn primary" type="submit" :disabled="authBusy || !authReady">
            <img class="btn-icon" :src="icons.login" alt="" aria-hidden="true">
            {{ authBusy ? "Procesando..." : "Ingresar" }}
          </button>
          <button class="login-btn" type="button" :disabled="authBusy || !authReady" @click="createEmailUser">
            <img class="btn-icon" :src="icons.user" alt="" aria-hidden="true">
            Crear cuenta
          </button>
        </div>

        <button class="login-link-btn" type="button" :disabled="authBusy || !authReady" @click="sendPasswordReset">
          Restablecer contrasena
        </button>

        <p class="login-hint" :class="{ error: authHintError }">{{ authHint }}</p>
      </form>
    </section>

    <div v-else class="layout">
      <aside class="sidebar" :class="{ open: mobileMenuOpen }">
        <div class="brand">
          <h2 class="brand-title">DIVMAAER</h2>
          <p class="brand-sub">{{ currentAircraft ? currentAircraft.code : "CONTROL DE CALIDAD" }}</p>
        </div>

        <button
          class="sidebar-collapse-btn"
          type="button"
          :aria-label="sidebarCollapsed ? 'Desplegar menu lateral' : 'Ocultar menu lateral'"
          :title="sidebarCollapsed ? 'Desplegar menu' : 'Ocultar menu'"
          @click="sidebarCollapsed = !sidebarCollapsed"
        >
          <img class="btn-icon" :src="sidebarCollapsed ? icons.expand : icons.collapse" alt="" aria-hidden="true">
        </button>

        <nav id="sidebar-menu" class="menu">
          <a
            v-for="item in menuItems"
            :key="item.label"
            class="menu-item"
            :class="{ active: activeMenuLabel === item.label }"
            :href="`#${item.target}`"
            @click.prevent="navigate(item.target, item.label)"
          >
            <span class="menu-icon" aria-hidden="true"><img :src="item.icon" alt=""></span>
            <span class="menu-label">{{ item.label }}</span>
          </a>
        </nav>

        <div class="profile">
          <b>Marlon Chuquino</b>
          Administrador
        </div>
      </aside>

      <div class="mobile-menu-backdrop" :class="{ open: mobileMenuOpen }" @click="setMobileMenuOpen(false)"></div>

      <main class="content">
        <header class="topbar">
          <div class="topbar-left">
            <button class="mobile-menu-btn" type="button" aria-label="Abrir menu" @click="setMobileMenuOpen(!mobileMenuOpen)">
              <img class="btn-icon" :src="icons.menu" alt="" aria-hidden="true">
            </button>
            <div class="topbar-brand">
              <p class="topbar-kicker">CONTROL DE CALIDAD</p>
              <h1>Sistema de Gestión de Recursos Aeronáuticos</h1>
            </div>
          </div>

          <div class="title-wrap">
            <p>Dashboard tecnico · {{ currentAircraft ? currentAircraft.code : "--" }}</p>
          </div>

          <div class="top-actions">
            <button class="chip theme-toggle" type="button" :aria-label="theme === 'dark' ? 'Activar modo día' : 'Activar modo noche'" :aria-pressed="theme === 'light'" @click="toggleTheme">
              {{ theme === 'dark' ? '☀ Modo día' : '☾ Modo noche' }}
            </button>
            <button class="chip text-size-btn" type="button" :title="textSizeLarge ? 'Achicar letras' : 'Agrandar letras'" @click="textSizeLarge = !textSizeLarge">
              {{ textSizeLarge ? "A-" : "A+" }}
            </button>
            <label class="chip aircraft-chip">
              <span class="sr-only">Seleccionar aeronave</span>
              <select :value="fleet.selectedId" :disabled="!fleet.aircrafts.length" @change="changeAircraft">
                <option v-for="aircraft in fleet.aircrafts" :key="aircraft.id" :value="aircraft.id">{{ aircraft.code }} — {{ aircraft.name }}</option>
              </select>
            </label>
            <div class="chip date-chip"><img class="chip-icon" :src="icons.calendar" alt="" aria-hidden="true"> {{ todayLabel }}</div>
            <div class="chip firebase-chip" :class="{ 'sync-error': cloudStatusError }" :title="cloudErrorMessage || cloudStatus">
              <img class="chip-icon" :src="icons.sync" alt="" aria-hidden="true">
              <span>Firebase {{ cloudStatusText }}</span>
            </div>
            <div class="chip sync-info-chip" :title="`Fuente: ${syncSourceText}`">
              <span class="sync-source-dot" :class="{ remote: syncSource === 'remote' }"></span>
              <span>Últ. sync: {{ lastSyncLabel }}</span>
            </div>
            <div class="auth-box" :title="authHint">
              <span class="auth-status"><img class="btn-icon" :src="icons.user" alt="" aria-hidden="true">{{ authStatus }}</span>
              <button class="auth-btn" type="button" @click="signOut">
                <img class="btn-icon" :src="icons.signOut" alt="" aria-hidden="true">
                Cerrar sesion
              </button>
            </div>
          </div>
        </header>

        <section v-show="activeView === 'aeronaves'" id="aeronaves" class="view">
          <section class="panel">
            <h2>Gestion de Aeronaves</h2>
            <p class="panel-sub">Selecciona una aeronave operativa o crea una nueva con base de datos vacia.</p>
            <div class="aircrafts-layout">
              <div>
                <div class="aircraft-list">
                  <article
                    v-for="aircraft in fleet.aircrafts"
                    :key="aircraft.id"
                    class="aircraft-card"
                    :class="{ active: aircraft.id === fleet.selectedId, dragging: draggingAircraftId === aircraft.id }"
                    :draggable="isOwner && editingAircraftId !== aircraft.id"
                    @dragstart="startAircraftDrag($event, aircraft.id)"
                    @dragover.prevent
                    @drop.prevent="dropAircraft($event, aircraft.id)"
                    @dragend="finishAircraftDrag"
                  >
                    <div class="aircraft-cover">
                      <img v-if="aircraft.coverImageUrl" :src="aircraft.coverImageUrl" :alt="`Portada de ${aircraft.code}`">
                      <div v-else class="aircraft-cover-placeholder">
                        <span aria-hidden="true">✈</span>
                        <span>Sin foto de portada</span>
                      </div>
                    </div>
                    <template v-if="editingAircraftId === aircraft.id">
                      <input v-model.trim="editingAircraftDraft.code" class="aircraft-edit-input" type="text" maxlength="30" aria-label="N° de cola de aeronave">
                      <input v-model.trim="editingAircraftDraft.name" class="aircraft-edit-input" type="text" maxlength="80" aria-label="Modelo de aeronave">
                      <textarea v-model.trim="editingAircraftDraft.notes" class="aircraft-edit-input aircraft-notes-input" maxlength="240" aria-label="Notas de aeronave" placeholder="Notas"></textarea>
                      <p>Componentes: {{ aircraft.rows.length }}</p>
                    </template>
                    <template v-else>
                      <h3>{{ aircraft.code }}</h3>
                      <p>{{ aircraft.name }}</p>
                      <p v-if="aircraft.notes" class="aircraft-notes">{{ aircraft.notes }}</p>
                      <p>Componentes: {{ aircraft.rows.length }}</p>
                    </template>
                    <div class="aircraft-actions">
                      <template v-if="editingAircraftId === aircraft.id">
                        <button class="table-btn" type="button" :disabled="!isOwner" @click="saveAircraftEdit(aircraft.id)"><img class="btn-icon" :src="icons.save" alt="" aria-hidden="true">Guardar</button>
                        <button class="table-btn" type="button" @click="cancelAircraftEdit">Cancelar</button>
                      </template>
                      <template v-else>
                        <button class="table-btn" type="button" @click="openAircraft(aircraft.id)"><img class="btn-icon" :src="icons.open" alt="" aria-hidden="true">Abrir</button>
                        <button class="table-btn" type="button" :disabled="!isOwner" @click="startAircraftEdit(aircraft)"><img class="btn-icon" :src="icons.edit" alt="" aria-hidden="true">Editar</button>
                        <button class="table-btn whatsapp-btn" type="button" @click="shareAircraftWhatsApp(aircraft)">WhatsApp</button>
                        <button
                          class="table-btn aircraft-download-btn"
                          type="button"
                          :aria-label="`Descargar PDF de ${aircraft.code}`"
                          :title="`Descargar PDF de ${aircraft.code}`"
                          @click="downloadAircraftPdf(aircraft)"
                        >
                          <img class="btn-icon" :src="icons.download" alt="" aria-hidden="true">
                        </button>
                      </template>
                      <button
                        v-if="canDeleteAircraft(aircraft)"
                        class="table-btn danger-btn"
                        type="button"
                        @click="deleteAircraft(aircraft.id)"
                      >
                        <img class="btn-icon" :src="icons.delete" alt="" aria-hidden="true">
                        Eliminar
                      </button>
                      <label class="table-btn aircraft-cover-upload" :class="{ disabled: !isOwner }">
                        {{ aircraft.coverImageUrl ? "Cambiar portada" : "Agregar portada" }}
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          :disabled="!isOwner"
                          :aria-label="`Seleccionar foto de portada para ${aircraft.code}`"
                          @change="uploadAircraftCover($event, aircraft)"
                        >
                      </label>
                    </div>
                  </article>
                </div>
                <p v-if="fleet.aircrafts.length === 0" class="empty-note">No hay aeronaves registradas.</p>
              </div>

              <form class="aircraft-form" @submit.prevent="createAircraft">
                <input v-model.trim="newAircraft.code" type="text" maxlength="30" placeholder="Codigo (ej. PNP-700)" :disabled="!isOwner">
                <input v-model.trim="newAircraft.name" type="text" maxlength="80" placeholder="Nombre (ej. Mi-171Sh)" :disabled="!isOwner">
                <textarea v-model.trim="newAircraft.notes" maxlength="240" placeholder="Notas de la aeronave" :disabled="!isOwner"></textarea>
                <button class="table-btn" type="submit" :disabled="!isOwner"><img class="btn-icon" :src="icons.add" alt="" aria-hidden="true">Crear aeronave</button>
                <p class="readonly-note" :class="{ visible: !isOwner }">Solo el propietario puede crear aeronaves.</p>
              </form>
            </div>
          </section>
        </section>

        <MaintenanceView v-if="activeView === 'mantenimiento'" :aircrafts="fleet.aircrafts" :selected-id="fleet.selectedId" :can-edit="isOwner" :cloud-status="cloudStatus" :cloud-error="cloudStatusError" :cloud-error-message="cloudErrorMessage" @save="saveMaintenance" />
        <FlightsView v-if="activeView === 'vuelos'" :key="fleet.selectedId" :aircrafts="fleet.aircrafts" :selected-id="fleet.selectedId" :can-edit="isOwner" @save="saveFlights" />
        <AircraftDetailView v-if="activeView === 'detalle-aeronave' && currentAircraft" :key="currentAircraft.id" :aircraft="currentAircraft" :can-edit="isOwner" @back="navigate('aeronaves', 'Aeronaves')" @open-flights="navigate('vuelos', 'Vuelos')" @save-details="saveAircraftDetails" />

        <section v-if="activeView === 'biblioteca'" id="biblioteca" class="panel view">
          <h2>Biblioteca</h2>
          <p class="panel-sub">Selecciona una aeronave para abrir su biblioteca en Google Drive. Los enlaces se abren en una pestaña nueva.</p>
          <nav class="library-tabs" aria-label="Bibliotecas por aeronave">
            <a v-for="library in libraries" :key="library.name" class="library-tab" :href="library.url" target="_blank" rel="noopener noreferrer" :aria-label="`${library.name}: abrir biblioteca en una pestaña nueva`">
              <span>{{ library.name }}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </section>

        <template v-if="activeView !== 'aeronaves'">
          <section v-if="activeView === 'buscar'" id="buscar" class="panel search-panel view">
            <div class="search-head">
              <div>
                <h2>Buscar componente</h2>
                <p class="panel-sub">Escribe el nombre del componente o el numero de serie.</p>
              </div>
              <span class="search-total">{{ searchResults.length }} resultado{{ searchResults.length === 1 ? "" : "s" }}</span>
            </div>

            <form class="search-form" @submit.prevent="submitComponentSearch">
              <div class="search-field">
                <img class="search-field-icon" :src="icons.search" alt="" aria-hidden="true">
                <input
                  v-model.trim="searchQuery"
                  type="search"
                  autocomplete="off"
                  placeholder="Componente o numero de serie"
                  aria-label="Buscar por componente o numero de serie"
                  @input="searchFeedback = ''"
                >
              </div>
              <button class="table-btn search-submit-btn" type="submit">
                <img class="btn-icon" :src="icons.search" alt="" aria-hidden="true">
                Buscar
              </button>
            </form>

            <p v-if="searchFeedback" class="search-feedback">{{ searchFeedback }}</p>

            <div v-if="searchResults.length > 0" class="search-results">
              <button
                v-for="result in searchResults"
                :key="result.key"
                class="search-result"
                type="button"
                @click="openSearchResult(result)"
              >
                <span class="component-logo" :class="result.categoryClass">{{ result.logo }}</span>
                <span class="search-result-main">
                  <strong>{{ result.component }}</strong>
                  <small>{{ result.aircraftCode }} · Serie {{ result.series }}</small>
                </span>
                <span class="status" :class="result.statusClass">{{ result.status }}</span>
              </button>
            </div>
            <p v-else-if="normalizedSearchQuery" class="empty-note">No se encontraron componentes con ese nombre o serie.</p>
          </section>

          <section v-if="activeView === 'dashboard'" id="dashboard" ref="dashboard" class="grid-kpi view">
            <article
              class="kpi kpi-info kpi-clickable"
              role="button"
              tabindex="0"
              @click="openDashboardDetail('total')"
              @keydown.enter.prevent="openDashboardDetail('total')"
              @keydown.space.prevent="openDashboardDetail('total')"
            >
              <div class="kpi-head">
                <p class="kpi-title">Total Componentes</p>
                <span class="kpi-icon" aria-hidden="true"><img :src="icons.components" alt=""></span>
              </div>
              <p class="kpi-value">{{ metrics.total }}</p>
              <p class="kpi-meta"><span>Registrados</span><strong>100%</strong></p>
              <div class="kpi-progress"><span style="width: 100%"></span></div>
            </article>

            <article
              class="kpi kpi-danger kpi-clickable"
              role="button"
              tabindex="0"
              @click="openDashboardDetail('critical')"
              @keydown.enter.prevent="openDashboardDetail('critical')"
              @keydown.space.prevent="openDashboardDetail('critical')"
            >
              <div class="kpi-head">
                <p class="kpi-title">Críticos / Overhaul</p>
                <span class="kpi-icon" aria-hidden="true"><img :src="icons.overhaul" alt=""></span>
              </div>
              <p class="kpi-value">{{ metrics.critical }}</p>
              <p class="kpi-meta"><span>Requieren atención</span><strong>{{ pct(metrics.critical) }}</strong></p>
              <div class="kpi-progress"><span :style="{ width: pct(metrics.critical) }"></span></div>
            </article>

            <article
              class="kpi kpi-warn kpi-clickable"
              role="button"
              tabindex="0"
              @click="openDashboardDetail('alert')"
              @keydown.enter.prevent="openDashboardDetail('alert')"
              @keydown.space.prevent="openDashboardDetail('alert')"
            >
              <div class="kpi-head">
                <p class="kpi-title">Alertas Preventivas</p>
                <span class="kpi-icon" aria-hidden="true"><img :src="icons.alerts" alt=""></span>
              </div>
              <p class="kpi-value">{{ metrics.alert }}</p>
              <p class="kpi-meta"><span>Seguimiento cercano</span><strong>{{ pct(metrics.alert) }}</strong></p>
              <div class="kpi-progress"><span :style="{ width: pct(metrics.alert) }"></span></div>
            </article>

            <article
              class="kpi kpi-ok kpi-clickable"
              role="button"
              tabindex="0"
              @click="openDashboardDetail('ok')"
              @keydown.enter.prevent="openDashboardDetail('ok')"
              @keydown.space.prevent="openDashboardDetail('ok')"
            >
              <div class="kpi-head">
                <p class="kpi-title">En Condiciones</p>
                <span class="kpi-icon" aria-hidden="true"><img :src="icons.serviceTime" alt=""></span>
              </div>
              <p class="kpi-value">{{ metrics.ok }}</p>
              <p class="kpi-meta"><span>Operativos</span><strong>{{ pct(metrics.ok) }}</strong></p>
              <div class="kpi-progress"><span :style="{ width: pct(metrics.ok) }"></span></div>
            </article>

            <article
              class="kpi risk-card kpi-clickable"
              role="button"
              tabindex="0"
              @click="openDashboardDetail('risk')"
              @keydown.enter.prevent="openDashboardDetail('risk')"
              @keydown.space.prevent="openDashboardDetail('risk')"
            >
              <div class="kpi-risk">
                <div class="ring" :style="riskRingStyle"><span>{{ metrics.risk }}%</span></div>
                <div class="risk-copy">
                  <p class="kpi-title">Riesgo Global</p>
                  <strong :style="{ color: riskLabel.color }">{{ metrics.risk }}%</strong>
                  <span>Nivel: {{ riskLabel.label }}</span>
                  <small>{{ riskAttentionText }}</small>
                </div>
              </div>
            </article>
          </section>

          <section v-if="activeView === 'dashboard'" id="main-grid-view" class="main-grid view">
            <article
              class="panel panel-clickable"
              role="button"
              tabindex="0"
              @click="openDashboardDetail('total')"
              @keydown.enter.prevent="openDashboardDetail('total')"
              @keydown.space.prevent="openDashboardDetail('total')"
            >
              <h2>Aeronave Seleccionada</h2>
              <p class="panel-sub">Serie {{ aircraftSeries }}</p>
              <p class="plane-title">{{ currentAircraft ? currentAircraft.name : "--" }}</p>
              <ul class="meta-list">
                <li><span>Codigo de aeronave:</span> <span>{{ currentAircraft ? currentAircraft.code : "--" }}</span></li>
                <li><span>Horas Totales (TSN):</span> <span>{{ formatMetric(panelTotals.consumed) }} h</span></li>
                <li><span>Vida Total Asignada:</span> <span>{{ formatMetric(panelTotals.assigned) }} h</span></li>
                <li><span>Horas Remanentes:</span> <span>{{ formatMetric(panelTotals.remaining) }} h</span></li>
                <li><span>Vencimiento Calendario:</span> <span>{{ nextDueDate }}</span></li>
              </ul>
              <div class="state-pill">{{ aircraftState }}</div>
              <p class="progress-title">Vida util consumida: {{ formatMetric(consumedPct) }}%</p>
              <div class="progress"><div :style="{ width: `${consumedPct}%` }"></div></div>
            </article>

            <article
              class="panel panel-clickable"
              role="button"
              tabindex="0"
              @click="openDashboardDetail('total')"
              @keydown.enter.prevent="openDashboardDetail('total')"
              @keydown.space.prevent="openDashboardDetail('total')"
            >
              <h2>Consumo de Recursos (TSO / Arranques)</h2>
              <p class="panel-sub">Comparación: consumido vs remanente por componente</p>
              <div class="chart-legend" aria-label="Leyenda de consumo">
                <span><i class="legend-swatch consumed"></i>Consumido</span>
                <span><i class="legend-swatch remaining"></i>Remanente</span>
              </div>
              <div class="resource-chart">
                <div v-for="bar in chartBars" :key="bar.key" class="resource-row">
                  <div class="resource-row-head">
                    <div class="resource-name">
                      <span class="component-logo" :class="bar.categoryClass">{{ bar.logo }}</span>
                      <span>{{ bar.label }}</span>
                    </div>
                    <strong>{{ bar.percentage }}%</strong>
                  </div>
                  <div class="resource-track" :aria-label="`${bar.label}: ${bar.consumed} consumido, ${bar.remaining} remanente`">
                    <span class="resource-segment consumed" :style="{ width: `${bar.consumedWidth}%` }"></span>
                    <span class="resource-segment remaining" :style="{ width: `${bar.remainingWidth}%` }"></span>
                  </div>
                  <div class="resource-values">
                    <span>{{ formatMetric(bar.consumed) }}</span>
                    <span>{{ formatMetric(bar.remaining) }}</span>
                  </div>
                </div>
              </div>
            </article>

            <article
              class="panel panel-clickable"
              role="button"
              tabindex="0"
              @click="openDashboardDetail('due')"
              @keydown.enter.prevent="openDashboardDetail('due')"
              @keydown.space.prevent="openDashboardDetail('due')"
            >
              <h2 class="icon-heading"><img :src="icons.due" alt="" aria-hidden="true">Proximos Vencimientos</h2>
              <p class="panel-sub">Control calendario</p>
              <ul class="events">
                <li v-for="event in dueEvents" :key="event.key">
                  <span>{{ event.component }}</span>
                  <span class="date" :class="event.className">{{ event.due }}</span>
                </li>
              </ul>
            </article>
          </section>

          <section v-if="activeView === 'componentes'" id="componentes" class="analytics-grid view">
            <article class="panel analytics-panel">
              <h2>Consumo de Recursos por Categoría</h2>
              <p class="panel-sub">Distribución del consumo registrado</p>
              <div class="donut-layout">
                <div class="donut-chart" :style="categoryDonutStyle">
                  <div class="donut-center">
                    <span>Total</span>
                    <strong>{{ formatMetric(metrics.consumedTotal) }}</strong>
                    <small>HRS / ARR</small>
                  </div>
                </div>
                <div class="chart-list">
                  <div v-for="category in categoryChart" :key="category.key" class="chart-list-row">
                    <span><i class="legend-swatch" :style="{ background: category.color }"></i>{{ category.label }}</span>
                    <strong>{{ formatMetric(category.value) }} <small>{{ category.percentage }}%</small></strong>
                  </div>
                </div>
              </div>
            </article>

            <article class="panel analytics-panel trend-panel">
              <h2>Tendencia de Consumo (TSO)</h2>
              <p class="panel-sub">Comparación de consumo y remanente por componente</p>
              <div class="chart-legend trend-legend">
                <span><i class="legend-swatch consumed"></i>Consumido</span>
                <span><i class="legend-swatch remaining"></i>Remanente</span>
              </div>
              <div class="trend-chart">
                <div class="trend-axis-label top">{{ formatMetric(trendChart.max) }}</div>
                <div class="trend-axis-label bottom">0</div>
                <svg viewBox="0 0 600 180" role="img" aria-label="Tendencia de consumo y remanente">
                  <line v-for="line in trendChart.gridLines" :key="line.y" x1="38" :y1="line.y" x2="590" :y2="line.y" class="trend-grid-line"></line>
                  <polyline :points="trendChart.consumedPoints" class="trend-line consumed-line"></polyline>
                  <polyline :points="trendChart.remainingPoints" class="trend-line remaining-line"></polyline>
                  <g v-for="point in trendChart.points" :key="point.key">
                    <circle :cx="point.x" :cy="point.consumedY" r="4" class="trend-point consumed-point"></circle>
                    <circle :cx="point.x" :cy="point.remainingY" r="4" class="trend-point remaining-point"></circle>
                    <text :x="point.x" y="176" text-anchor="middle" class="trend-label">{{ point.label }}</text>
                  </g>
                </svg>
              </div>
            </article>

            <article class="panel analytics-panel">
              <h2>Estado de Componentes</h2>
              <p class="panel-sub">Situación operativa actual</p>
              <div class="donut-layout status-layout">
                <div class="donut-chart status-donut" :style="statusDonutStyle">
                  <div class="donut-center">
                    <strong>{{ metrics.total }}</strong>
                    <span>Total</span>
                  </div>
                </div>
                <div class="chart-list">
                  <div v-for="status in statusChart" :key="status.key" class="chart-list-row">
                    <span><i class="legend-swatch" :style="{ background: status.color }"></i>{{ status.label }}</span>
                    <strong>{{ status.value }} <small>{{ status.percentage }}%</small></strong>
                  </div>
                </div>
              </div>
            </article>
          </section>

          <section v-if="activeView === 'base-datos'" id="base-datos" ref="baseDatos" class="panel table-panel view">
            <div class="table-title">
              <h2>Base de Datos de Componentes</h2>
              <div class="table-tools">
                <button class="table-btn" type="button" :disabled="!isOwner || !currentAircraft" title="Importa Descripción-componente, N° de serie y N° de parte desde Excel" @click="$refs.componentExcelInput.click()">Importar Excel</button>
                <input ref="componentExcelInput" type="file" accept=".xlsx,.xls" hidden @change="importComponentExcel">
                <div class="component-add-menu">
                  <button class="table-btn" type="button" :disabled="!isOwner" @click="componentAddMenuOpen = !componentAddMenuOpen"><img class="btn-icon" :src="icons.add" alt="" aria-hidden="true">Agregar componente</button>
                  <div v-if="componentAddMenuOpen && isOwner" class="component-add-options">
                    <button type="button" @click="addRow('generic')">Nuevo componente</button>
                    <button type="button" @click="addRow('apu-tg-16m')">APU TG-16M</button>
                  </div>
                </div>
                <button class="table-btn" type="button" :disabled="!isOwner" @click="resetDb"><img class="btn-icon" :src="icons.restore" alt="" aria-hidden="true">Restaurar datos</button>
              </div>
            </div>

            <p class="readonly-note" :class="{ visible: !isOwner }" style="margin: 0 14px 10px;">
              Modo solo lectura: solo el propietario puede editar la base de datos.
            </p>
            <p class="panel-sub" style="margin: 0 14px 10px;">Importa la primera hoja de archivos .xlsx o .xls con los encabezados Descripción-componente, N° de serie y N° de parte. Las filas se agregarán al final.</p>

            <div class="table-wrap">
              <table class="components-table">
                <thead>
                  <tr>
                    <th class="sticky-order-col">Orden</th>
                    <th class="sticky-component-col">Componente</th>
                    <th>N° DE PARTE</th>
                    <th>Serie</th>
                    <th>Fecha fabricacion</th>
                    <th>Taller</th>
                    <th>Ultimo Overhaul</th>
                    <th>Asignado TBO (hrs)</th>
                    <th>Asignado TBO (años)</th>
                    <th>Consumido TBO hrs</th>
                    <th>Consumido TBO años</th>
                    <th>Asignado TSN (hrs)</th>
                    <th>Asignado TCN (años)</th>
                    <th>Consumido TSN hrs</th>
                    <th>Consumido TSN años</th>
                    <th>Remanente TBO (hrs)</th>
                    <th>Remanente TBO (años)</th>
                    <th>Remanente TSN (hrs)</th>
                    <th>Remanente TCN (años)</th>
                    <th>Arranques TSN</th>
                    <th>Gaso-horas TSN</th>
                    <th>Arranques TBO</th>
                    <th>Gaso-horas TBO</th>
                    <th>Notas</th>
                    <th>Vencimiento TCN</th>
                    <th>Estado</th>
                    <th>Accion</th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="(row, index) in currentRows"
                    :key="`${currentAircraft.id}-${index}`"
                    :class="{ 'dragging-row': draggingRowIndex === index, 'search-target-row': isSearchTargetRow(index) }"
                    :data-row-index="index"
                    @dragover.prevent
                    @drop.prevent="dropRow(index)"
                  >
                    <td class="row-drag-cell sticky-order-col">
                      <button
                        class="row-drag-handle"
                        type="button"
                        draggable="true"
                        aria-label="Arrastrar componente"
                        :disabled="!isOwner"
                        @dragstart="startRowDrag($event, index)"
                        @dragend="finishRowDrag"
                      >
                        ⋮⋮
                      </button>
                    </td>
                    <td class="sticky-component-col"><div class="table-component"><span class="component-logo" :class="categoryClass(row)">{{ componentLogo(row) }}</span><input v-model="row.component" class="cell-input" :disabled="!isOwner" @change="saveRowFieldChange(row, 'Componente')"></div></td>
                    <td><input v-model="row.partNumber" class="cell-input" :disabled="!isOwner" @change="saveRowFieldChange(row, 'N° de parte')"></td>
                    <td><input v-model="row.series" class="cell-input" :disabled="!isOwner" @change="saveRowFieldChange(row, 'Serie')"></td>
                    <td><input v-model="row.manufactureDate" class="cell-input" :disabled="!isOwner" placeholder="dd/mm/aaaa" @change="saveRowFieldChange(row, 'Fecha fabricacion', 'tsn')"></td>
                    <td><input v-model="row.workshop" class="cell-input" :disabled="!isOwner" @change="saveRowFieldChange(row, 'Taller')"></td>
                    <td>
                      <div class="overhaul-combo" :class="{ open: openOverhaulMenuIndex === index }">
                        <input v-model="row.overhaul" class="cell-input overhaul-input" :disabled="!isOwner" placeholder="dd/mm/aaaa" @input="updateAllDerived(row)" @change="saveRowFieldChange(row, 'Ultimo overhaul', 'all')">
                        <button class="overhaul-menu-btn" type="button" :disabled="!isOwner" title="Opciones de overhaul" @click="toggleOverhaulMenu(index)">
                          ▼
                        </button>
                        <div v-if="openOverhaulMenuIndex === index" class="overhaul-menu">
                          <button type="button" @click="applyNoOverhaul(row)">NO OVERHAUL</button>
                        </div>
                      </div>
                    </td>
                    <td><input v-model="row.assignedTboHours" class="cell-input numeric-input" :disabled="!isOwner" @input="updateTboDerived(row)" @change="saveRowFieldChange(row, 'Asignado TBO horas', 'tbo')"></td>
                    <td><input v-model="row.assignedTboYears" class="cell-input numeric-input" :disabled="!isOwner" @input="updateTboDerived(row)" @change="saveRowFieldChange(row, 'Asignado TBO años', 'tbo')"></td>
                    <td><input v-model="row.consumedTboHours" class="cell-input numeric-input" :disabled="!isOwner" @input="updateTboDerived(row)" @change="saveRowFieldChange(row, 'Consumido TBO horas', 'tbo')"></td>
                    <td><input v-model="row.consumedTboYears" class="cell-input numeric-input calculated-input" disabled readonly></td>
                    <td><input v-model="row.assignedTsnHours" class="cell-input numeric-input" :disabled="!isOwner" @input="updateTsnDerived(row)" @change="saveRowFieldChange(row, 'Asignado TSN horas', 'tsn')"></td>
                    <td>
                      <input
                        v-model="row.assignedTsnYears"
                        class="cell-input numeric-input"
                        list="tsn-years-options"
                        :disabled="!isOwner"
                        @input="updateTsnDerived(row)"
                        @change="saveRowFieldChange(row, 'Asignado TCN años', 'tsn')"
                      >
                    </td>
                    <td><input v-model="row.consumedTsnHours" class="cell-input numeric-input" :disabled="!isOwner" @input="updateTsnDerived(row)" @change="saveRowFieldChange(row, 'Consumido TSN horas', 'tsn')"></td>
                    <td><input v-model="row.consumedTsnYears" class="cell-input numeric-input calculated-input" disabled readonly></td>
                    <td><input v-model="row.remainingTboHours" class="cell-input numeric-input calculated-input" :class="{ 'negative-input': isNegativeTboHours(row) }" disabled readonly></td>
                    <td><input v-model="row.remainingTboYears" class="cell-input numeric-input calculated-input" :class="{ 'negative-input': isNegativeTboYears(row) }" disabled readonly></td>
                    <td><input v-model="row.remainingTsnHours" class="cell-input numeric-input calculated-input" disabled readonly></td>
                    <td><input v-model="row.remainingTsnYears" class="cell-input numeric-input calculated-input" :class="{ 'negative-input': isOverAssignedTcnYears(row) }" disabled readonly></td>
                    <template v-if="isApuRow(row)">
                      <td><input v-model="row.apuStartsTsn" class="cell-input numeric-input" :disabled="!isOwner" placeholder="Arr. APU TSN" @change="saveRowFieldChange(row, 'Arranques TSN APU')"></td>
                      <td><input v-model="row.apuGasHoursTsn" class="cell-input numeric-input" :disabled="!isOwner" placeholder="Gaso-horas APU TSN" @change="saveRowFieldChange(row, 'Gaso-horas TSN APU')"></td>
                      <td><input v-model="row.apuStartsTbo" class="cell-input numeric-input" :disabled="!isOwner" placeholder="Arr. APU TBO" @change="saveRowFieldChange(row, 'Arranques TBO APU')"></td>
                      <td><input v-model="row.apuGasHoursTbo" class="cell-input numeric-input" :disabled="!isOwner" placeholder="Gaso-horas APU TBO" @change="saveRowFieldChange(row, 'Gaso-horas TBO APU')"></td>
                    </template>
                    <template v-else>
                      <td><input v-model="row.motorStartsTsn" class="cell-input numeric-input" :disabled="!isOwner" placeholder="Arr. motor TSN" @change="saveRowFieldChange(row, 'Arranques TSN de motores')"></td>
                      <td><input v-model="row.gasHoursTsn" class="cell-input numeric-input" :disabled="!isOwner" @change="saveRowFieldChange(row, 'Gaso-horas TSN')"></td>
                      <td><input v-model="row.motorStartsTbo" class="cell-input numeric-input" :disabled="!isOwner" placeholder="Arr. motor TBO" @change="saveRowFieldChange(row, 'Arranque TBO de motores')"></td>
                      <td><input v-model="row.gasHoursTbo" class="cell-input numeric-input" :disabled="!isOwner" @change="saveRowFieldChange(row, 'Gaso-horas TBO')"></td>
                    </template>
                    <td><textarea v-model="row.notes" class="cell-input notes-input" :disabled="!isOwner" maxlength="360" placeholder="Notas del componente" @change="saveRowFieldChange(row, 'Notas')"></textarea></td>
                    <td><input :value="tcnDue(row)" class="cell-input calculated-input" :class="{ 'negative-input': isExpiredTcnDue(row) }" disabled readonly></td>
                    <td><span class="status" :class="statusClass(row)">{{ getStatusLabel(row) }}</span></td>
                    <td>
                      <button class="table-btn danger-btn" type="button" :disabled="!isOwner" @click="deleteRow(index)"><img class="btn-icon" :src="icons.delete" alt="" aria-hidden="true">Eliminar</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section v-if="activeView === 'alertas'" id="alertas" class="view">
            <div class="stats-row">
              <article class="mini">
                <p>Overhaul Requerido</p>
                <b style="color: var(--danger)">{{ fleetAlertMetrics.critical }}</b>
              </article>
              <article class="mini">
                <p>Alertas Preventivas</p>
                <b style="color: var(--warn)">{{ fleetAlertMetrics.alert }}</b>
              </article>
              <article class="mini">
                <p>Proximos 90 dias</p>
                <b style="color: var(--warn)">{{ fleetAlertMetrics.dueIn90 }}</b>
              </article>
              <article class="mini">
                <p>Proximos 180 dias</p>
                <b style="color: var(--warn)">{{ fleetAlertMetrics.dueIn180 }}</b>
              </article>
              <article class="mini">
                <p>Riesgo Global</p>
                <b :style="{ color: fleetRiskLabel.color }">{{ fleetAlertMetrics.risk }}%</b>
              </article>
            </div>

            <article class="panel">
              <h2>Componentes en Alerta</h2>
              <p class="panel-sub">Alertas consolidadas de todas las aeronaves</p>
              <ul class="events">
                <li v-for="alert in allAlertRows" :key="alert.key">
                  <span><strong class="event-aircraft">{{ alert.aircraftCode }}</strong>{{ alert.component }}</span>
                  <span class="date" :class="alert.className">{{ alert.status }}</span>
                </li>
              </ul>
            </article>
          </section>

          <section v-if="activeView === 'calendario'" id="calendario" class="panel view">
            <h2 class="icon-heading"><img :src="icons.due" alt="" aria-hidden="true">Calendario de Vencimientos</h2>
            <p class="panel-sub">Proximos controles por fecha</p>
            <ul class="events">
              <li v-for="event in dueEvents" :key="event.key">
                <span>{{ event.component }}</span>
                <span class="date" :class="event.className">{{ event.due }}</span>
              </li>
            </ul>
          </section>

          <section v-if="activeView === 'historial'" id="historial" class="panel table-panel view">
            <div class="table-title">
              <div>
                <h2>Historial</h2>
                <p class="panel-sub">Ultimos 20 cambios del sistema y registro de overhaul</p>
              </div>
            </div>
            <div class="change-log">
              <article v-for="change in recentChanges" :key="change.id" class="change-item">
                <div>
                  <strong>{{ change.action }} <span v-if="change.aircraftCode" class="change-aircraft">{{ change.aircraftCode }}</span></strong>
                  <p>{{ change.detail }}</p>
                </div>
                <span>{{ formatChangeDate(change.timestamp) }}</span>
              </article>
              <p v-if="recentChanges.length === 0" class="empty-note">Aun no hay cambios registrados.</p>
            </div>
            <div class="history-section-title">Historial de Overhaul</div>
            <div class="table-wrap">
              <table class="history-table">
                <thead>
                  <tr>
                    <th>Componente</th>
                    <th>Serie</th>
                    <th>Fecha fabricacion</th>
                    <th>Taller</th>
                    <th>Ultimo Overhaul</th>
                    <th>Vencimiento</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="entry in historyRows" :key="entry.key">
                    <td>{{ entry.component }}</td>
                    <td>{{ entry.series }}</td>
                    <td>{{ entry.manufactureDate }}</td>
                    <td>{{ entry.workshop }}</td>
                    <td>{{ entry.overhaul }}</td>
                    <td>{{ entry.due }}</td>
                    <td><span class="status" :class="entry.statusClass">{{ entry.status }}</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section v-if="activeView === 'papelera'" id="papelera" class="panel table-panel view">
            <div class="table-title">
              <div>
                <h2>Papelera</h2>
                <p class="panel-sub">Elementos eliminados, disponibles por 30 dias</p>
              </div>
            </div>
            <div class="table-wrap">
              <table class="trash-table">
                <thead>
                  <tr>
                    <th>Tipo</th>
                    <th>Aeronave</th>
                    <th>Elemento</th>
                    <th>Eliminado</th>
                    <th>Expira</th>
                    <th>Accion</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="item in trashRows" :key="item.id">
                    <td>{{ item.typeLabel }}</td>
                    <td>{{ item.aircraftCode }}</td>
                    <td>{{ item.name }}</td>
                    <td>{{ formatChangeDate(item.deletedAt) }}</td>
                    <td>{{ formatChangeDate(item.expiresAt) }}</td>
                    <td>
                      <button class="table-btn" type="button" :disabled="!isOwner" @click="restoreTrashItem(item.id)"><img class="btn-icon" :src="icons.restore" alt="" aria-hidden="true">Restaurar</button>
                    </td>
                  </tr>
                  <tr v-if="trashRows.length === 0">
                    <td colspan="6" class="empty-cell">La papelera esta vacia.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </template>

        <datalist id="tsn-years-options">
          <option value="ON CONDITION"></option>
        </datalist>

        <div v-if="dashboardDetailOpen" class="dashboard-detail-overlay" @click.self="closeDashboardDetail">
          <section class="dashboard-detail-modal" role="dialog" aria-modal="true" :aria-labelledby="'dashboard-detail-title'">
            <div class="dashboard-detail-head">
              <div>
                <p class="panel-sub">{{ currentAircraft ? currentAircraft.code : "--" }}</p>
                <h2 id="dashboard-detail-title">{{ dashboardDetailTitle }}</h2>
              </div>
              <button class="detail-close-btn" type="button" aria-label="Cerrar detalle" @click="closeDashboardDetail">×</button>
            </div>

            <div class="dashboard-detail-summary">
              <span>Componentes: <strong>{{ dashboardDetailRows.length }}</strong></span>
              <span>Críticos: <strong>{{ metrics.critical }}</strong></span>
              <span>Alertas: <strong>{{ metrics.alert }}</strong></span>
              <span>Operativos: <strong>{{ metrics.ok }}</strong></span>
            </div>

            <div class="dashboard-component-list">
              <h3>Componentes</h3>
              <div v-if="dashboardDetailRows.length > 0" class="dashboard-component-tags">
                <span
                  v-for="entry in dashboardDetailRows"
                  :key="`name-${entry.key}`"
                  class="dashboard-component-tag"
                  :class="entry.statusClass"
                >
                  {{ entry.component }}
                </span>
              </div>
              <p v-else class="empty-note">No hay componentes en esta caja.</p>
            </div>

            <div class="table-wrap detail-table-wrap">
              <table class="dashboard-detail-table">
                <thead>
                  <tr>
                    <th>Componente</th>
                    <th>Serie</th>
                    <th>Taller</th>
                    <th>Overhaul</th>
                    <th>Vencimiento</th>
                    <th>Asignado</th>
                    <th>Consumido</th>
                    <th>Remanente</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="entry in dashboardDetailRows" :key="entry.key">
                    <td>{{ entry.component }}</td>
                    <td>{{ entry.series }}</td>
                    <td>{{ entry.workshop }}</td>
                    <td>{{ entry.overhaul }}</td>
                    <td>{{ entry.due }}</td>
                    <td>{{ entry.assigned }}</td>
                    <td>{{ entry.consumed }}</td>
                    <td>{{ entry.remaining }}</td>
                    <td><span class="status" :class="entry.statusClass">{{ entry.status }}</span></td>
                  </tr>
                  <tr v-if="dashboardDetailRows.length === 0">
                    <td colspan="9" class="empty-cell">No hay datos para mostrar.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>

        <footer>
          {{ new Date().getFullYear() }} Sistema de Gestion de Recursos Aeronauticos · {{ currentAircraft ? currentAircraft.code : "PNP-501" }} · Todos los derechos reservados
        </footer>
      </main>
    </div>

  </div>
</template>

<script>
import * as THREE from "three";
import { applyTheme, preferredTheme } from "./theme.js";
import MaintenanceView from "./MaintenanceView.vue";
import FlightsView from "./FlightsView.vue";
import AircraftDetailView from "./AircraftDetailView.vue";
import { hasStoredFleet } from "./syncRules.js";
import addIcon from "./icons/agregar.svg";
import openIcon from "./icons/abrir.svg";
import aircraftsIcon from "./icons/aeronaves.svg";
import alertsIcon from "./icons/alertas.svg";
import calendarIcon from "./icons/calendario.svg";
import collapseIcon from "./icons/contraer.svg";
import componentsIcon from "./icons/componentes.svg";
import dashboardIcon from "./icons/dashboard.svg";
import databaseIcon from "./icons/base-datos.svg";
import libraryIcon from "./icons/biblioteca.svg";
import deleteIcon from "./icons/eliminar.svg";
import downloadIcon from "./icons/descargar.svg";
import editIcon from "./icons/editar.svg";
import expandIcon from "./icons/desplegar.svg";
import historyIcon from "./icons/historial.svg";
import eyeIcon from "./icons/ojo.svg";
import loginIcon from "./icons/iniciar-sesion.svg";
import menuIcon from "./icons/menu.svg";
import overhaulIcon from "./icons/overhaul.svg";
import restoreIcon from "./icons/restaurar.svg";
import saveIcon from "./icons/guardar.svg";
import searchIcon from "./icons/buscar.svg";
import serviceTimeIcon from "./icons/tiempo-servicio.svg";
import signOutIcon from "./icons/cerrar-sesion.svg";
import syncIcon from "./icons/sincronizacion.svg";
import userIcon from "./icons/usuario.svg";
import dueIcon from "./icons/vencimiento.svg";

const DB_STORAGE_KEY = "sr_aero_fleet_v1";
const DB_META_KEY = "sr_aero_fleet_meta_v1";
const FIRESTORE_COLLECTION = "dashboards";
const FIRESTORE_DOCUMENT = "main";
const MAX_CHANGE_LOG = 20;
const TRASH_RETENTION_DAYS = 30;
const TRASH_RETENTION_MS = TRASH_RETENTION_DAYS * 86400000;
const MAX_AIRCRAFT_COVER_FILE_SIZE = 15 * 1024 * 1024;
const MAX_AIRCRAFT_COVER_WIDTH = 1280;
const MAX_AIRCRAFT_COVER_HEIGHT = 720;
const TODAY = new Date();
TODAY.setHours(0, 0, 0, 0);
const OWNER_EMAIL = "calidad@divmaaer.com";
const EDITOR_EMAILS = [
  OWNER_EMAIL,
  "marlonchca3@gmail.com",
  "marlonchca@hotmail.com",
  "gato0247@gmail.com",
  "jorgequintana3107@gmail.com",
  "tatianamhl250197@gmail.com"
];

const firebaseConfig = {
  apiKey: "AIzaSyDRAZZ4VafNNIi3G9_USyARksFqgKYE5Fo",
  authDomain: "calidadddddd.firebaseapp.com",
  projectId: "calidadddddd",
  storageBucket: "calidadddddd.firebasestorage.app",
  messagingSenderId: "532433890487",
  appId: "1:532433890487:web:d7011a757f953c03363132",
  measurementId: "G-60JGPFZ5TL"
};

const defaultRowsPnp501 = [
  { component: "Mi-17 MTV-1", series: "96019", workshop: "Helicentro", overhaul: "20/03/2020", assigned: "2,000 h", consumed: "860 h", remaining: "1,140 h", due: "20/03/2028" },
  { component: "Motor 1 TV3-117BM", series: "7087882200433", workshop: "URAL", overhaul: "12/04/2016", assigned: "1,500 h", consumed: "828.5 h", remaining: "671.5 h", due: "12/04/2026" },
  { component: "Motor 2 TV3-117BM", series: "7087884000357", workshop: "BORYSFEN", overhaul: "21/04/2016", assigned: "1,500 h", consumed: "828.5 h", remaining: "671.5 h", due: "21/04/2026" },
  { component: "AI-9B", series: "7080924200355", workshop: "OOO ARP Motor", overhaul: "16/07/2020", assigned: "600 arr", consumed: "694 arr", remaining: "-94 arr", due: "16/07/2028" },
  { component: "VR-14", series: "L0701003MP2", workshop: "AO REDUCTOR PM", overhaul: "19/09/2017", assigned: "2,000 h", consumed: "828 h", remaining: "1,172 h", due: "19/09/2027" }
];

function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

async function prepareAircraftCover(file) {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    throw new Error("Selecciona una imagen JPG, PNG o WebP.");
  }
  if (file.size > MAX_AIRCRAFT_COVER_FILE_SIZE) {
    throw new Error("La imagen original debe pesar menos de 15 MB.");
  }

  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error("No se pudo leer la imagen seleccionada.");
  }

  const scale = Math.min(1, MAX_AIRCRAFT_COVER_WIDTH / bitmap.width, MAX_AIRCRAFT_COVER_HEIGHT / bitmap.height);
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const context = canvas.getContext("2d");
  if (!context) {
    bitmap.close();
    throw new Error("Este navegador no puede procesar la imagen.");
  }
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.78));
  if (!blob) {
    throw new Error("No se pudo preparar la imagen para guardarla.");
  }
  if (blob.size > 512 * 1024) {
    throw new Error("La foto optimizada supera el límite de 512 KB.");
  }
  return blob;
}

function readFleetMeta() {
  try {
    return JSON.parse(localStorage.getItem(DB_META_KEY) || "{}") || {};
  } catch {
    return {};
  }
}

function writeFleetMeta(updatedAt) {
  try {
    localStorage.setItem(DB_META_KEY, JSON.stringify({ updatedAt }));
  } catch {
    // Ignoramos errores de almacenamiento local.
  }
}

function createDefaultFleet() {
  return {
    selectedId: "pnp-501",
    changes: [],
    trash: [],
    aircrafts: [
      { id: "pnp-501", code: "PNP-501", name: "Mi-17 MTV-1", rows: cloneData(defaultRowsPnp501).map(normalizeRow), flights: [] },
      { id: "pnp-506", code: "PNP-506", name: "Mi-171", rows: [], flights: [] }
    ]
  };
}

function parseNumeric(value) {
  const numeric = parseFloat(String(value).replace(/[^0-9.-]/g, ""));
  return Number.isFinite(numeric) ? numeric : 0;
}

function formatNumberValue(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) {
    return "0";
  }
  return Number.isInteger(number) ? String(number) : String(Number(number.toFixed(2)));
}

function isNoOverhaul(value) {
  return String(value || "").trim().toUpperCase() === "NO OVERHAUL";
}

function isOnCondition(value) {
  return String(value || "").trim().toUpperCase() === "ON CONDITION";
}

function calculateConsumedYears(overhaul) {
  if (isNoOverhaul(overhaul)) {
    return "0";
  }
  const overhaulDate = parseEsDate(overhaul);
  if (!overhaulDate || overhaulDate > TODAY) {
    return "0";
  }

  const elapsedMs = TODAY.getTime() - overhaulDate.getTime();
  const years = elapsedMs / (365.25 * 86400000);
  return formatNumberValue(years);
}

function currentConsumedDate() {
  return formatEsDate(TODAY);
}

function normalizeRow(row) {
  const noOverhaul = isNoOverhaul(row.overhaul);
  const assignedTboHours = String(row.assignedTboHours ?? row.assigned ?? "");
  const assignedTboYears = String(row.assignedTboYears ?? "");
  const consumedTboHours = String(row.consumedTboHours ?? row.consumed ?? "");
  const consumedDate = currentConsumedDate();
  const assignedTsnHours = String(row.assignedTsnHours ?? "");
  const assignedTsnYears = String(row.assignedTsnYears ?? "");
  const consumedTsnHours = String(row.consumedTsnHours ?? "");
  const remainingTsnHours = formatNumberValue(parseNumeric(assignedTsnHours) - parseNumeric(consumedTsnHours));
  const elapsedTcnYears = calculateYearsSinceDate(row.manufactureDate || row.fabricationDate || row.fechaFabricacion);
  const remainingTsnYears = isOnCondition(assignedTsnYears)
    ? "ON CONDITION"
    : elapsedTcnYears || String(row.remainingTsnYears || "");
  const remainingTboHours = formatNumberValue(parseNumeric(assignedTboHours) - parseNumeric(consumedTboHours));
  const due = noOverhaul ? "" : calculateDueDate(row.overhaul, assignedTboYears) || String(row.due || "");
  const remainingTboYears = due;

  return {
    component: String(row.component || ""),
    partNumber: String(row.partNumber || ""),
    series: String(row.series || ""),
    manufactureDate: String(row.manufactureDate || row.fabricationDate || row.fechaFabricacion || ""),
    workshop: String(row.workshop || ""),
    overhaul: String(row.overhaul || ""),
    assigned: assignedTboHours,
    consumed: consumedTboHours,
    remaining: remainingTboHours,
    assignedTboHours,
    assignedTboYears,
    consumedTboHours,
    consumedTboYears: consumedDate,
    assignedTsnHours,
    assignedTsnYears,
    consumedTsnHours,
    consumedTsnYears: consumedDate,
    remainingTboHours,
    remainingTboYears,
    remainingTsnHours,
    remainingTsnYears,
    motorStartsTsn: String(row.motorStartsTsn || ""),
    gasHoursTsn: String(row.gasHoursTsn || ""),
    motorStartsTbo: String(row.motorStartsTbo || ""),
    gasHoursTbo: String(row.gasHoursTbo || ""),
    apuStartsTsn: String(row.apuStartsTsn || ""),
    apuGasHoursTsn: String(row.apuGasHoursTsn || ""),
    apuStartsTbo: String(row.apuStartsTbo || ""),
    apuGasHoursTbo: String(row.apuGasHoursTbo || ""),
    notes: String(row.notes || ""),
    due
  };
}

function normalizeTrash(trash) {
  if (!Array.isArray(trash)) {
    return [];
  }

  const now = Date.now();
  return trash
    .map((item, index) => {
      const deletedAt = Number(item.deletedAt || 0);
      const expiresAt = Number(item.expiresAt || (deletedAt ? deletedAt + TRASH_RETENTION_MS : 0));
      return {
        id: String(item.id || `${deletedAt || now}-${index}`),
        type: item.type === "aircraft" ? "aircraft" : "component",
        aircraftId: String(item.aircraftId || ""),
        aircraftCode: String(item.aircraftCode || ""),
        aircraftName: String(item.aircraftName || ""),
        name: String(item.name || ""),
        deletedAt,
        expiresAt,
        data: item.data && typeof item.data === "object" ? cloneData(item.data) : null
      };
    })
    .filter((item) => item.deletedAt > 0 && item.expiresAt > now && item.data)
    .sort((a, b) => b.deletedAt - a.deletedAt);
}

function normalizeChanges(changes) {
  if (!Array.isArray(changes)) {
    return [];
  }

  return changes
    .map((change, index) => ({
      id: String(change.id || `${change.timestamp || Date.now()}-${index}`),
      timestamp: Number(change.timestamp || 0),
      action: String(change.action || "Cambio registrado"),
      detail: String(change.detail || ""),
      aircraftCode: String(change.aircraftCode || ""),
      user: String(change.user || "")
    }))
    .filter((change) => change.timestamp > 0)
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, MAX_CHANGE_LOG);
}

function loadFleet() {
  const saved = localStorage.getItem(DB_STORAGE_KEY);
  if (!saved) {
    return createDefaultFleet();
  }

  try {
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed.aircrafts) || parsed.aircrafts.length === 0) {
      return createDefaultFleet();
    }
    if (!parsed.selectedId || !parsed.aircrafts.find((aircraft) => aircraft.id === parsed.selectedId)) {
      parsed.selectedId = parsed.aircrafts[0].id;
    }
    parsed.changes = normalizeChanges(parsed.changes);
    parsed.trash = normalizeTrash(parsed.trash);
    parsed.aircrafts = parsed.aircrafts.map((aircraft) => ({
      ...aircraft,
      rows: Array.isArray(aircraft.rows) ? aircraft.rows.map(normalizeRow) : []
    }));
    return parsed;
  } catch {
    return createDefaultFleet();
  }
}

function parseEsDate(value) {
  const match = String(value).trim().match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
  if (!match) {
    return null;
  }

  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null;
  }
  return date;
}

function formatEsDate(date) {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${day}/${month}/${date.getFullYear()}`;
}

function addTboYears(date, yearsValue) {
  const years = parseNumeric(yearsValue);
  if (years <= 0) {
    return null;
  }

  const result = new Date(date);
  const totalMonths = Math.round(years * 12);
  const originalDay = result.getDate();
  result.setDate(1);
  result.setMonth(result.getMonth() + totalMonths);
  const lastDay = new Date(result.getFullYear(), result.getMonth() + 1, 0).getDate();
  result.setDate(Math.min(originalDay, lastDay));
  return result;
}

function calculateDueDate(overhaul, assignedTboYears) {
  if (isNoOverhaul(overhaul)) {
    return "";
  }
  const overhaulDate = parseEsDate(overhaul);
  const dueDate = overhaulDate ? addTboYears(overhaulDate, assignedTboYears) : null;
  return dueDate ? formatEsDate(dueDate) : "";
}

function calculateYearsSinceDate(value) {
  const date = parseEsDate(value);
  if (!date || date > TODAY) {
    return "";
  }

  const elapsedMs = TODAY.getTime() - date.getTime();
  return formatNumberValue(elapsedMs / (365.25 * 86400000));
}

function calculateTcnDueDate(manufactureDate, assignedTcnYears) {
  if (isOnCondition(assignedTcnYears)) {
    return "ON CONDITION";
  }

  const date = parseEsDate(manufactureDate);
  const dueDate = date ? addTboYears(date, assignedTcnYears) : null;
  return dueDate ? formatEsDate(dueDate) : "";
}

function sanitizePdfText(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function escapePdfText(value) {
  return sanitizePdfText(value).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function sanitizeFilename(value) {
  const filename = sanitizePdfText(value).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  return filename || "aeronave";
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function wrapPdfText(value, maxLength) {
  const words = sanitizePdfText(value).split(" ").filter(Boolean);
  const lines = [];
  let current = "";

  words.forEach((word) => {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxLength && current) {
      lines.push(current);
      current = word;
      return;
    }
    current = next;
  });

  if (current) {
    lines.push(current);
  }
  return lines.length ? lines : ["--"];
}

function isFirebaseConfigReady() {
  return Object.values(firebaseConfig).every((value) => value && !String(value).startsWith("REEMPLAZAR_"));
}

function isEditorEmail(email) {
  return EDITOR_EMAILS.includes(String(email || "").toLowerCase());
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) {
      resolve();
      return;
    }

    const script = document.createElement("script");
    script.src = src;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

export default {
  name: "App",
  components: { MaintenanceView, FlightsView, AircraftDetailView },

  data() {
    return {
      activeView: "dashboard",
      activeMenuLabel: "Dashboard",
      authBusy: false,
      authHint: "Usa Ingresar si ya tienes cuenta, o Crear cuenta si es tu primera vez.",
      authHintError: false,
      authReady: false,
      cloudErrorMessage: "",
      cloudStatus: "Local",
      cloudStatusError: false,
      currentUser: null,
      dbReady: false,
      fleet: loadFleet(),
      firestoreUnsubscribe: null,
      hasLoadedRemoteFleet: false,
      isOwner: false,
      isApplyingRemoteFleet: false,
      isSavingToFirestore: false,
      lastLocalWriteAt: 0,
      lastSyncAt: hasStoredFleet(localStorage) ? Number(readFleetMeta().updatedAt || 0) : 0,
      loginEmail: "",
      loginPassword: "",
      componentAddMenuOpen: false,
      searchQuery: "",
      searchFeedback: "",
      searchTargetAircraftId: "",
      searchTargetRowIndex: null,
      dashboardDetailOpen: false,
      dashboardDetailType: "total",
      openOverhaulMenuIndex: null,
      passwordVisible: false,
      loginThreeCleanup: null,
      syncSource: "local",
      mobileMenuOpen: false,
      sidebarCollapsed: false,
      textSizeLarge: false,
      theme: preferredTheme(),
      icons: {
        add: addIcon,
        open: openIcon,
        aircrafts: aircraftsIcon,
        alerts: alertsIcon,
        calendar: calendarIcon,
        collapse: collapseIcon,
        components: componentsIcon,
        dashboard: dashboardIcon,
        database: databaseIcon,
        delete: deleteIcon,
        download: downloadIcon,
        due: dueIcon,
        edit: editIcon,
        expand: expandIcon,
        eye: eyeIcon,
        history: historyIcon,
        login: loginIcon,
        menu: menuIcon,
        overhaul: overhaulIcon,
        restore: restoreIcon,
        save: saveIcon,
        search: searchIcon,
        serviceTime: serviceTimeIcon,
        signOut: signOutIcon,
        sync: syncIcon,
        user: userIcon
      },
      newAircraft: { code: "", name: "", notes: "" },
      editingAircraftId: "",
      editingAircraftDraft: { code: "", name: "", notes: "" },
      draggingAircraftId: "",
      draggingRowIndex: null,
      libraries: [
        { name: "MI-17", url: "https://drive.google.com/drive/folders/1FAvHNVqNPrDSDbB3pBei97i04xMdDT_u" },
        { name: "AN-32B", url: "https://drive.google.com/drive/folders/183xlhi3jih3fhf6rAqKT8H1W5P-A4-cw" },
        { name: "EC-145", url: "https://drive.google.com/drive/folders/10usjPlLVowQVQKqXmGyPQyQn0V2885hn" }
      ],
      menuItems: [
        { label: "Dashboard", target: "dashboard", icon: dashboardIcon },
        { label: "Aeronaves", target: "aeronaves", icon: aircraftsIcon },
        { label: "Buscar", target: "buscar", icon: searchIcon },
        { label: "Componentes", target: "componentes", icon: componentsIcon },
        { label: "Mantenimiento", target: "mantenimiento", icon: overhaulIcon },
        { label: "Vuelos", target: "vuelos", icon: aircraftsIcon },
        { label: "Biblioteca", target: "biblioteca", icon: libraryIcon },
        { label: "Base de datos", target: "base-datos", icon: databaseIcon },
        { label: "Alertas", target: "alertas", icon: alertsIcon },
        { label: "Calendario", target: "calendario", icon: calendarIcon },
        { label: "Historial", target: "historial", icon: historyIcon },
        { label: "Papelera", target: "papelera", icon: deleteIcon }
      ]
    };
  },

  computed: {
    activeUser() {
      return this.currentUser;
    },

    isAuthenticated() {
      return Boolean(this.currentUser && !this.currentUser.isAnonymous);
    },

    todayLabel() {
      return formatEsDate(TODAY);
    },

    authStatus() {
      if (!this.isAuthenticated) {
        return "No autenticado";
      }
      return this.isOwner ? "Editor" : "Solo lectura";
    },

    currentAircraft() {
      return this.fleet.aircrafts.find((aircraft) => aircraft.id === this.fleet.selectedId) || null;
    },

    currentRows() {
      return this.currentAircraft ? this.currentAircraft.rows : [];
    },

    normalizedSearchQuery() {
      return this.normalizeSearchTerm(this.searchQuery);
    },

    searchResults() {
      const query = this.normalizedSearchQuery;
      if (!query) {
        return [];
      }

      return this.fleet.aircrafts.flatMap((aircraft) => (
        (Array.isArray(aircraft.rows) ? aircraft.rows : [])
          .map((row, index) => {
            const component = String(row.component || "");
            const series = String(row.series || "");
            const normalizedComponent = this.normalizeSearchTerm(component);
            const normalizedSeries = this.normalizeSearchTerm(series);

            if (!normalizedComponent.includes(query) && !normalizedSeries.includes(query)) {
              return null;
            }

            const status = this.getStatus(row);
            return {
              key: `${aircraft.id}-${index}-${component}-${series}`,
              aircraftId: aircraft.id,
              aircraftCode: aircraft.code || "--",
              rowIndex: index,
              component: component || "Sin nombre",
              series: series || "--",
              logo: this.componentLogo(row),
              categoryClass: this.categoryClass(row),
              status,
              statusClass: this.statusClass(row),
              exact: normalizedComponent === query || normalizedSeries === query
            };
          })
          .filter(Boolean)
      )).sort((a, b) => Number(b.exact) - Number(a.exact) || a.aircraftCode.localeCompare(b.aircraftCode));
    },

    cloudStatusText() {
      return this.cloudStatus.toLowerCase();
    },

    syncSourceText() {
      return this.syncSource === "remote" ? "Remoto" : "Local";
    },

    lastSyncLabel() {
      if (!this.lastSyncAt) {
        return "Sin datos";
      }

      return new Intl.DateTimeFormat("es-PE", {
        day: "2-digit",
        month: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date(this.lastSyncAt));
    },

    metrics() {
      const rows = this.currentRows;
      const total = rows.length;
      const critical = rows.filter((row) => this.getStatus(row) === "CRITICO").length;
      const alert = rows.filter((row) => this.getStatus(row) === "ALERTA").length;
      const ok = rows.filter((row) => this.getStatus(row) === "OK").length;

      const dueIn90 = rows.filter((row) => {
        const dueDate = parseEsDate(row.due);
        if (!dueDate) {
          return false;
        }
        const days = Math.floor((dueDate - TODAY) / 86400000);
        return days >= 0 && days <= 90;
      }).length;

      const dueIn180 = rows.filter((row) => {
        const dueDate = parseEsDate(row.due);
        if (!dueDate) {
          return false;
        }
        const days = Math.floor((dueDate - TODAY) / 86400000);
        return days >= 0 && days <= 180;
      }).length;

      const consumedTotal = rows.reduce((sum, row) => sum + this.rowConsumedHours(row), 0);
      const remainingTotal = rows.reduce((sum, row) => sum + this.rowRemainingHours(row), 0);
      const risk = Math.round(((critical + alert * 0.5) / Math.max(total, 1)) * 100);

      return { total, critical, alert, ok, dueIn90, dueIn180, consumedTotal, remainingTotal, risk };
    },

    riskRingStyle() {
      const degrees = Math.round((this.metrics.risk / 100) * 360);
      return {
        background: `conic-gradient(${this.riskLabel.color} 0 ${degrees}deg, var(--chart-track) ${degrees}deg 360deg)`
      };
    },

    riskLabel() {
      if (this.metrics.risk >= 70) {
        return { label: "Alto", color: "var(--danger)" };
      }
      if (this.metrics.risk >= 40) {
        return { label: "Medio", color: "var(--warn)" };
      }
      return { label: "Bajo", color: "var(--ok)" };
    },

    fleetRiskLabel() {
      if (this.fleetAlertMetrics.risk >= 70) {
        return { label: "Alto", color: "var(--danger)" };
      }
      if (this.fleetAlertMetrics.risk >= 40) {
        return { label: "Medio", color: "var(--warn)" };
      }
      return { label: "Bajo", color: "var(--ok)" };
    },

    riskAttentionText() {
      const attention = this.metrics.critical + this.metrics.alert;
      return `${attention} de ${Math.max(this.metrics.total, 1)} componentes requieren atención`;
    },

    panelTotals() {
      return {
        assigned: this.currentRows.reduce((sum, row) => sum + this.rowAssignedHours(row), 0),
        consumed: this.currentRows.reduce((sum, row) => sum + this.rowConsumedHours(row), 0),
        remaining: this.currentRows.reduce((sum, row) => sum + this.rowRemainingHours(row), 0)
      };
    },

    dueRows() {
      return this.currentRows
        .map((row, index) => ({ row, index, dueDate: parseEsDate(row.due) }))
        .filter((entry) => entry.dueDate)
        .sort((a, b) => a.dueDate - b.dueDate);
    },

    aircraftSeries() {
      const firstWithSeries = this.currentRows.find((row) => String(row.series || "").trim());
      return firstWithSeries ? String(firstWithSeries.series).trim() : "--";
    },

    nextDueDate() {
      return this.dueRows.length > 0 ? this.dueRows[0].row.due : "--";
    },

    aircraftState() {
      if (this.currentRows.length === 0) {
        return "SIN DATOS";
      }
      if (this.metrics.critical > 0) {
        return "CRITICO";
      }
      if (this.metrics.alert > 0) {
        return "ALERTA";
      }
      return "OPERATIVO";
    },

    consumedPct() {
      const assigned = this.panelTotals.assigned;
      if (assigned <= 0) {
        return 0;
      }
      return Math.max(0, Math.min(100, (this.panelTotals.consumed / assigned) * 100));
    },

    chartBars() {
      const rows = this.currentRows.slice(0, 6);
      if (rows.length === 0) {
        return [];
      }

      const maxValue = Math.max(1, ...rows.map((row) => Math.max(this.rowConsumedHours(row) + Math.max(this.rowRemainingHours(row), 0), 1)));

      return rows.map((row, index) => {
        const consumed = this.rowConsumedHours(row);
        const remaining = Math.max(this.rowRemainingHours(row), 0);
        const total = Math.max(consumed + remaining, 1);
        const status = this.getStatus(row);

        return {
          key: `${row.component}-${index}`,
          label: row.component || "Sin nombre",
          logo: this.componentLogo(row),
          categoryClass: this.categoryClass(row),
          consumed,
          remaining,
          percentage: Math.round((consumed / total) * 100),
          consumedWidth: Math.max(0, Math.min(100, (consumed / maxValue) * 100)),
          remainingWidth: Math.max(0, Math.min(100, (remaining / maxValue) * 100)),
          statusClass: status === "CRITICO" ? "critical" : status === "ALERTA" ? "warn" : "ok"
        };
      });
    },

    categoryChart() {
      const categories = new Map();
      this.currentRows.forEach((row) => {
        const category = this.componentCategory(row);
        const current = categories.get(category.key) || { ...category, value: 0 };
        current.value += Math.max(this.rowConsumedHours(row), 0);
        categories.set(category.key, current);
      });

      const total = Math.max(this.metrics.consumedTotal, 1);
      return Array.from(categories.values())
        .sort((a, b) => b.value - a.value)
        .map((category) => ({
          ...category,
          percentage: Math.round((category.value / total) * 100)
        }));
    },

    categoryDonutStyle() {
      let start = 0;
      const stops = this.categoryChart.map((category) => {
        const end = start + (category.percentage / 100) * 360;
        const stop = `${category.color} ${start}deg ${end}deg`;
        start = end;
        return stop;
      });
      return { background: stops.length ? `conic-gradient(${stops.join(", ")})` : "var(--chart-track)" };
    },

    statusChart() {
      const statuses = [
        { key: "ok", label: "Operativos", value: this.metrics.ok, color: "#16b86a" },
        { key: "alert", label: "Atención", value: this.metrics.alert, color: "#ffb100" },
        { key: "critical", label: "Overhaul", value: this.metrics.critical, color: "#ff4f4f" }
      ];
      const total = Math.max(this.metrics.total, 1);
      return statuses.map((status) => ({ ...status, percentage: Math.round((status.value / total) * 100) }));
    },

    statusDonutStyle() {
      let start = 0;
      const stops = this.statusChart.map((status) => {
        const end = start + (status.percentage / 100) * 360;
        const stop = `${status.color} ${start}deg ${end}deg`;
        start = end;
        return stop;
      });
      return { background: stops.length ? `conic-gradient(${stops.join(", ")})` : "var(--chart-track)" };
    },

    trendChart() {
      const rows = this.currentRows.slice(0, 6);
      const values = rows.flatMap((row) => [this.rowConsumedHours(row), Math.max(this.rowRemainingHours(row), 0)]);
      const max = Math.max(1, ...values);
      const points = rows.map((row, index) => {
        const x = 48 + (index * 532) / Math.max(rows.length - 1, 1);
        const consumedY = 150 - (this.rowConsumedHours(row) / max) * 120;
        const remainingY = 150 - (Math.max(this.rowRemainingHours(row), 0) / max) * 120;
        return { key: `${row.component}-${index}`, x, consumedY, remainingY, label: this.shortComponentLabel(row.component) };
      });
      return {
        max,
        points,
        consumedPoints: points.map((point) => `${point.x},${point.consumedY}`).join(" "),
        remainingPoints: points.map((point) => `${point.x},${point.remainingY}`).join(" "),
        gridLines: [30, 70, 110, 150].map((y) => ({ y }))
      };
    },

    dueEvents() {
      if (this.dueRows.length === 0) {
        return [{ key: "empty", component: "Sin vencimientos registrados", due: "--", className: "ok" }];
      }

      return this.dueRows.slice(0, 5).map((entry) => {
        const status = this.getStatus(entry.row);
        return {
          key: `${entry.row.component}-${entry.index}`,
          component: entry.row.component,
          due: entry.row.due,
          className: status === "CRITICO" ? "danger" : status === "ALERTA" ? "warn" : "ok"
        };
      });
    },

    alertRows() {
      const rows = this.currentRows
        .map((row, index) => {
          const status = this.getStatus(row);
          return {
            key: `${row.component}-${index}`,
            component: row.component || "Sin nombre",
            status,
            className: status === "CRITICO" ? "danger" : "warn"
          };
        })
        .filter((entry) => entry.status === "CRITICO" || entry.status === "ALERTA");

      return rows.length ? rows : [{ key: "empty", component: "Sin alertas activas", status: "OK", className: "ok" }];
    },

    allAlertRows() {
      const rows = this.fleet.aircrafts.flatMap((aircraft) => (
        (Array.isArray(aircraft.rows) ? aircraft.rows : [])
          .map((row, index) => {
            const status = this.getStatus(row);
            return {
              key: `${aircraft.id}-${row.component}-${row.series}-${index}`,
              aircraftCode: aircraft.code || "--",
              component: row.component || "Sin nombre",
              status,
              className: status === "CRITICO" ? "danger" : "warn"
            };
          })
          .filter((entry) => entry.status === "CRITICO" || entry.status === "ALERTA")
      ));

      return rows.length ? rows : [{ key: "empty", aircraftCode: "--", component: "Sin alertas activas", status: "OK", className: "ok" }];
    },

    fleetAlertMetrics() {
      const rows = this.fleet.aircrafts.flatMap((aircraft) => Array.isArray(aircraft.rows) ? aircraft.rows : []);
      const total = rows.length;
      const critical = rows.filter((row) => this.getStatus(row) === "CRITICO").length;
      const alert = rows.filter((row) => this.getStatus(row) === "ALERTA").length;
      const dueIn90 = rows.filter((row) => {
        const dueDate = parseEsDate(row.due);
        if (!dueDate) {
          return false;
        }
        const days = Math.floor((dueDate - TODAY) / 86400000);
        return days >= 0 && days <= 90;
      }).length;
      const dueIn180 = rows.filter((row) => {
        const dueDate = parseEsDate(row.due);
        if (!dueDate) {
          return false;
        }
        const days = Math.floor((dueDate - TODAY) / 86400000);
        return days >= 0 && days <= 180;
      }).length;
      const risk = Math.round(((critical + alert * 0.5) / Math.max(total, 1)) * 100);
      return { total, critical, alert, dueIn90, dueIn180, risk };
    },

    recentChanges() {
      return normalizeChanges(this.fleet.changes);
    },

    historyRows() {
      return this.currentRows.map((row, index) => {
        const status = this.getStatus(row);
        return {
          key: `${row.component}-${row.series}-${index}`,
          component: row.component || "Sin nombre",
          series: row.series || "--",
          manufactureDate: row.manufactureDate || "--",
          workshop: row.workshop || "--",
          overhaul: row.overhaul || "--",
          due: row.due || "--",
          status,
          statusClass: this.statusClass(row)
        };
      });
    },

    trashRows() {
      return normalizeTrash(this.fleet.trash).map((item) => ({
        ...item,
        typeLabel: item.type === "aircraft" ? "Aeronave" : "Componente"
      }));
    },

    dashboardDetailTitle() {
      const titles = {
        total: "Total de Componentes",
        critical: "Críticos / Overhaul",
        alert: "Alertas Preventivas",
        ok: "En Condiciones",
        risk: "Riesgo Global",
        due: "Próximos Vencimientos"
      };
      return titles[this.dashboardDetailType] || titles.total;
    },

    dashboardDetailRows() {
      const selectedType = this.dashboardDetailType;
      return this.currentRows
        .map((row, index) => {
          const status = this.getStatus(row);
          const dueDate = parseEsDate(row.due);
          return {
            key: `${row.component}-${row.series}-${index}`,
            row,
            dueDate,
            status,
            component: row.component || "Sin nombre",
            series: row.series || "--",
            workshop: row.workshop || "--",
            overhaul: row.overhaul || "--",
            due: row.due || "--",
            assigned: `${this.formatMetric(this.rowAssignedHours(row))} h`,
            consumed: `${this.formatMetric(this.rowConsumedHours(row))} h`,
            remaining: `${this.formatMetric(this.rowRemainingHours(row))} h`,
            statusClass: this.statusClass(row)
          };
        })
        .filter((entry) => {
          if (selectedType === "critical") {
            return entry.status === "CRITICO";
          }
          if (selectedType === "alert") {
            return entry.status === "ALERTA";
          }
          if (selectedType === "ok") {
            return entry.status === "OK";
          }
          if (selectedType === "risk") {
            return entry.status === "CRITICO" || entry.status === "ALERTA";
          }
          if (selectedType === "due") {
            return Boolean(entry.dueDate);
          }
          return true;
        })
        .sort((a, b) => {
          if (selectedType !== "due") {
            return 0;
          }
          return a.dueDate - b.dueDate;
        });
    }
  },

  watch: {
    isAuthenticated(authenticated) {
      if (authenticated) {
        this.destroyLoginThreeBackground();
        return;
      }

      this.$nextTick(() => this.initLoginThreeBackground());
    }
  },

  mounted() {
    this.initAuth();
    this.$nextTick(() => this.initLoginThreeBackground());
    window.addEventListener("resize", this.handleResize);
  },

  beforeUnmount() {
    this.destroyLoginThreeBackground();
    window.removeEventListener("resize", this.handleResize);
    if (this.firestoreUnsubscribe) {
      this.firestoreUnsubscribe();
    }
  },

  methods: {
    toggleTheme() {
      this.theme = this.theme === "dark" ? "light" : "dark";
      applyTheme(this.theme, true);
    },

    normalizeSearchTerm(value) {
      return String(value || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/\s+/g, " ")
        .trim();
    },

    isSearchTargetRow(index) {
      return this.currentAircraft
        && this.searchTargetAircraftId === this.currentAircraft.id
        && this.searchTargetRowIndex === index;
    },

    submitComponentSearch() {
      if (!this.normalizedSearchQuery) {
        this.searchFeedback = "Ingresa un componente o numero de serie para buscar.";
        return;
      }

      const [firstResult] = this.searchResults;
      if (!firstResult) {
        this.searchFeedback = "No se encontro ningun componente con esos datos.";
        return;
      }

      this.openSearchResult(firstResult);
    },

    async openSearchResult(result) {
      if (!result || !result.aircraftId) {
        return;
      }

      this.searchFeedback = "";
      this.searchTargetAircraftId = result.aircraftId;
      this.searchTargetRowIndex = result.rowIndex;
      this.fleet.selectedId = result.aircraftId;
      await this.persistFleet();
      this.navigate("base-datos", "Base de datos");
      this.$nextTick(() => {
        const tableRow = document.querySelector(`#base-datos tr[data-row-index="${result.rowIndex}"]`);
        if (tableRow) {
          tableRow.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
        }
      });
    },

    showPassword() {
      if (!this.authBusy) {
        this.passwordVisible = true;
      }
    },

    hidePassword() {
      this.passwordVisible = false;
    },

    openDashboardDetail(type) {
      this.dashboardDetailType = type;
      this.dashboardDetailOpen = true;
    },

    closeDashboardDetail() {
      this.dashboardDetailOpen = false;
    },

    initLoginThreeBackground() {
      if (this.loginThreeCleanup || this.isAuthenticated || !this.$refs.threeBg) {
        return;
      }

      const canvas = this.$refs.threeBg;
      const isMobile = window.innerWidth < 768;
      const particleCount = isMobile ? 90 : 180;
      const connectionDistance = 1.7;
      const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance"
      });
      renderer.setClearColor(0x000000, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
      camera.position.z = 8;

      const particlePositions = [];
      const particleGeometry = new THREE.BufferGeometry();

      for (let index = 0; index < particleCount; index += 1) {
        particlePositions.push(
          (Math.random() - 0.5) * 14,
          (Math.random() - 0.5) * 10,
          (Math.random() - 0.5) * 8
        );
      }

      particleGeometry.setAttribute("position", new THREE.Float32BufferAttribute(particlePositions, 3));

      const particleMaterial = new THREE.PointsMaterial({
        color: 0x38bdf8,
        size: isMobile ? 0.035 : 0.045,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const particles = new THREE.Points(particleGeometry, particleMaterial);
      scene.add(particles);

      const lineGeometry = new THREE.BufferGeometry();
      const lineMaterial = new THREE.LineBasicMaterial({
        color: 0x2563eb,
        transparent: true,
        opacity: 0.18,
        blending: THREE.AdditiveBlending
      });
      const connectionLines = new THREE.LineSegments(lineGeometry, lineMaterial);
      scene.add(connectionLines);

      const updateConnections = () => {
        const positions = particleGeometry.attributes.position.array;
        const linePositions = [];

        for (let i = 0; i < particleCount; i += 1) {
          const ix = positions[i * 3];
          const iy = positions[i * 3 + 1];
          const iz = positions[i * 3 + 2];

          for (let j = i + 1; j < particleCount; j += 1) {
            const jx = positions[j * 3];
            const jy = positions[j * 3 + 1];
            const jz = positions[j * 3 + 2];
            const dx = ix - jx;
            const dy = iy - jy;
            const dz = iz - jz;
            const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

            if (distance < connectionDistance) {
              linePositions.push(ix, iy, iz, jx, jy, jz);
            }
          }
        }

        connectionLines.geometry.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
      };
      updateConnections();

      const routeCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-7, -2.3, -2),
        new THREE.Vector3(-4, -0.7, -2.5),
        new THREE.Vector3(-1, 0.5, -3),
        new THREE.Vector3(2, -0.2, -3),
        new THREE.Vector3(4.5, 1.2, -2.5),
        new THREE.Vector3(7, 0.4, -2)
      ]);
      const routeGeometry = new THREE.BufferGeometry().setFromPoints(routeCurve.getPoints(150));
      const routeMaterial = new THREE.LineBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending
      });
      const routeLine = new THREE.Line(routeGeometry, routeMaterial);
      scene.add(routeLine);

      const markerGeometry = new THREE.SphereGeometry(0.07, 16, 16);
      const markerMaterial = new THREE.MeshBasicMaterial({
        color: 0x67e8f9,
        transparent: true,
        opacity: 1,
        blending: THREE.AdditiveBlending
      });
      const routeMarker = new THREE.Mesh(markerGeometry, markerMaterial);
      scene.add(routeMarker);

      const glowGeometry = new THREE.SphereGeometry(0.18, 16, 16);
      const glowMaterial = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.18,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const glow = new THREE.Mesh(glowGeometry, glowMaterial);
      scene.add(glow);

      const radarRingMaterial = new THREE.MeshBasicMaterial({
        color: 0x4f9cff,
        wireframe: true,
        transparent: true,
        opacity: 0.16,
        blending: THREE.AdditiveBlending
      });
      const radarRing = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.012, 8, 96), radarRingMaterial);
      radarRing.rotation.x = Math.PI / 2.6;
      radarRing.position.set(-2.2, -0.4, -1.6);
      scene.add(radarRing);

      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.72, 1),
        new THREE.PointsMaterial({
          color: 0x67e8f9,
          size: 0.018,
          transparent: true,
          opacity: 0.34,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      core.position.set(2.6, 0.45, -0.9);
      scene.add(core);

      let mouseX = 0;
      let mouseY = 0;
      const handleMouseMove = (event) => {
        mouseX = event.clientX / window.innerWidth - 0.5;
        mouseY = event.clientY / window.innerHeight - 0.5;
      };
      document.addEventListener("mousemove", handleMouseMove);

      const resize = () => {
        const width = window.innerWidth;
        const height = window.innerHeight;
        renderer.setSize(width, height, false);
        camera.aspect = width / Math.max(height, 1);
        camera.updateProjectionMatrix();
      };

      let frameId = 0;
      let routeProgress = 0;
      const clock = new THREE.Clock();
      const animate = () => {
        const elapsed = clock.getElapsedTime();

        particles.rotation.y += 0.00025;
        particles.rotation.x = Math.sin(elapsed * 0.08) * 0.03;
        connectionLines.rotation.y = particles.rotation.y;
        connectionLines.rotation.x = particles.rotation.x;
        lineMaterial.opacity = 0.11 + (Math.sin(elapsed * 0.7) + 1) * 0.05;

        routeProgress += 0.0009;
        if (routeProgress > 1) {
          routeProgress = 0;
        }
        const routePosition = routeCurve.getPoint(routeProgress);
        routeMarker.position.copy(routePosition);
        glow.position.copy(routePosition);

        const pulse = 1 + Math.sin(elapsed * 4) * 0.35;
        glow.scale.set(pulse, pulse, pulse);

        radarRing.rotation.z = elapsed * 0.18;
        core.rotation.x = elapsed * 0.28;
        core.rotation.y = elapsed * 0.42;

        camera.position.x += (mouseX * 0.15 - camera.position.x) * 0.015;
        camera.position.y += (-mouseY * 0.12 - camera.position.y) * 0.015;
        camera.position.z = 8;

        renderer.render(scene, camera);
        frameId = window.requestAnimationFrame(animate);
      };

      resize();
      window.addEventListener("resize", resize);
      animate();

      this.loginThreeCleanup = () => {
        window.cancelAnimationFrame(frameId);
        window.removeEventListener("resize", resize);
        document.removeEventListener("mousemove", handleMouseMove);
        particleGeometry.dispose();
        lineGeometry.dispose();
        routeGeometry.dispose();
        markerGeometry.dispose();
        glowGeometry.dispose();
        radarRing.geometry.dispose();
        core.geometry.dispose();
        particleMaterial.dispose();
        lineMaterial.dispose();
        routeMaterial.dispose();
        markerMaterial.dispose();
        glowMaterial.dispose();
        radarRingMaterial.dispose();
        core.material.dispose();
        renderer.dispose();
        this.loginThreeCleanup = null;
      };
    },

    destroyLoginThreeBackground() {
      if (this.loginThreeCleanup) {
        this.loginThreeCleanup();
      }
    },

    componentCategory(row) {
      const name = `${row.component || ""} ${row.series || ""}`.toLowerCase();
      if (/motor|tv3|ai-9|apu/.test(name)) {
        return { key: "motors", label: "Motores", color: "#176ee8", logo: "M" };
      }
      if (/vr-|reductor|reduct/.test(name)) {
        return { key: "reducers", label: "Reductores", color: "#12b96b", logo: "R" };
      }
      if (/bomba|hidraul/.test(name)) {
        return { key: "hydraulic", label: "Hidráulicos", color: "#f2a900", logo: "H" };
      }
      if (/generador|electr|ai-/.test(name)) {
        return { key: "systems", label: "Sistemas", color: "#8b62d9", logo: "S" };
      }
      return { key: "other", label: "Otros", color: "#98a9c2", logo: "O" };
    },

    isApuRow(row) {
      return /\bapu\b|tg-?16m|ai-9/i.test(`${row.component || ""} ${row.series || ""}`);
    },

    usageFieldLabels(row) {
      if (this.isApuRow(row)) {
        return {
          startsTsn: "Arranques TSN APU",
          gasTsn: "Gaso-horas TSN APU",
          startsTbo: "Arranques TBO APU",
          gasTbo: "Gaso-horas TBO APU"
        };
      }
      return {
        startsTsn: "Arranques TSN de motores",
        gasTsn: "Gaso-horas TSN",
        startsTbo: "Arranque TBO de motores",
        gasTbo: "Gaso-horas TBO"
      };
    },

    usageFieldValues(row) {
      if (this.isApuRow(row)) {
        return {
          startsTsn: row.apuStartsTsn || "--",
          gasTsn: row.apuGasHoursTsn || "--",
          startsTbo: row.apuStartsTbo || "--",
          gasTbo: row.apuGasHoursTbo || "--"
        };
      }
      return {
        startsTsn: row.motorStartsTsn || "--",
        gasTsn: row.gasHoursTsn || "--",
        startsTbo: row.motorStartsTbo || "--",
        gasTbo: row.gasHoursTbo || "--"
      };
    },

    componentLogo(row) {
      return this.componentCategory(row).logo;
    },

    categoryClass(row) {
      return `category-${this.componentCategory(row).key}`;
    },

    shortComponentLabel(value) {
      const label = String(value || "Sin datos");
      return label.length > 12 ? `${label.slice(0, 11)}…` : label;
    },

    async saveMaintenance({ aircraftId, items, counters }) {
      if (!this.isOwner) return;
      const aircraft = this.fleet.aircrafts.find((entry) => entry.id === aircraftId);
      if (!aircraft) return;
      aircraft.maintenance = items;
      aircraft.maintenanceCounters = counters;
      this.recordSystemChange("Mantenimiento actualizado", aircraft.code, aircraft.code);
      await this.persistFleet();
    },

    async saveFlights({ aircraftId, flights }) {
      if (!this.isOwner) return;
      const aircraft = this.fleet.aircrafts.find((entry) => entry.id === aircraftId);
      if (!aircraft) return;
      aircraft.flights = flights;
      const flight = flights[flights.length - 1];
      this.recordSystemChange("Vuelo registrado", `${aircraft.code}: ${flight?.departure || ""} → ${flight?.arrival || ""}`, aircraft.code);
      await this.persistFleet();
    },

    async saveAircraftDetails({ aircraftId, ...details }) {
      if (!this.isOwner) return;
      const aircraft = this.fleet.aircrafts.find((entry) => entry.id === aircraftId);
      if (!aircraft) return;
      Object.assign(aircraft, details);
      const action = Object.hasOwn(details, "knownIssues") ? "Incidencias actualizadas" : "Reservas actualizadas";
      this.recordSystemChange(action, aircraft.code, aircraft.code);
      await this.persistFleet();
    },

    async persistFleet() {
      const timestamp = Date.now();
      this.fleet.trash = normalizeTrash(this.fleet.trash);
      localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(this.fleet));
      writeFleetMeta(timestamp);
      this.lastLocalWriteAt = timestamp;
      this.lastSyncAt = timestamp;
      this.syncSource = "local";
      if (!this.isApplyingRemoteFleet) {
        return this.saveFleetToFirestore();
      }
      return true;
    },

    getRemoteUpdatedAt(data) {
      if (data && Number.isFinite(Number(data.updatedEpoch)) && Number(data.updatedEpoch) > 0) {
        return Number(data.updatedEpoch);
      }
      if (!data || !data.updatedAt) {
        return 0;
      }
      if (typeof data.updatedAt.toMillis === "function") {
        return data.updatedAt.toMillis();
      }
      if (data.updatedAt.seconds) {
        return Number(data.updatedAt.seconds) * 1000;
      }
      const parsed = new Date(data.updatedAt).getTime();
      return Number.isFinite(parsed) ? parsed : 0;
    },

    recordSystemChange(action, detail, aircraftCodeOverride = "") {
      const timestamp = Date.now();
      const aircraftCode = aircraftCodeOverride || (this.currentAircraft ? this.currentAircraft.code : "");
      const user = this.currentUser && this.currentUser.email ? this.currentUser.email : "local";
      const changes = Array.isArray(this.fleet.changes) ? this.fleet.changes : [];
      this.fleet.changes = [
        {
          id: `${timestamp}-${Math.random().toString(36).slice(2, 8)}`,
          timestamp,
          action,
          detail,
          aircraftCode,
          user
        },
        ...changes
      ].slice(0, MAX_CHANGE_LOG);
    },

    addToTrash(type, data, aircraft = null, name = "") {
      const timestamp = Date.now();
      const sourceAircraft = aircraft || this.currentAircraft || {};
      const trash = Array.isArray(this.fleet.trash) ? this.fleet.trash : [];
      this.fleet.trash = normalizeTrash([
        {
          id: `${type}-${timestamp}-${Math.random().toString(36).slice(2, 8)}`,
          type,
          aircraftId: sourceAircraft.id || "",
          aircraftCode: sourceAircraft.code || "",
          aircraftName: sourceAircraft.name || "",
          name,
          deletedAt: timestamp,
          expiresAt: timestamp + TRASH_RETENTION_MS,
          data: cloneData(data)
        },
        ...trash
      ]);
    },

    formatChangeDate(timestamp) {
      if (!timestamp) {
        return "--";
      }

      return new Intl.DateTimeFormat("es-PE", {
        day: "2-digit",
        month: "2-digit",
        year: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date(timestamp));
    },

    rowAssignedHours(row) {
      return parseNumeric(row.assignedTboHours ?? row.assigned);
    },

    rowConsumedHours(row) {
      return parseNumeric(row.consumedTboHours ?? row.consumed);
    },

    rowRemainingHours(row) {
      return parseNumeric(row.remainingTboHours ?? row.remaining);
    },

    toggleOverhaulMenu(index) {
      this.openOverhaulMenuIndex = this.openOverhaulMenuIndex === index ? null : index;
    },

    async applyNoOverhaul(row) {
      row.overhaul = "NO OVERHAUL";
      this.openOverhaulMenuIndex = null;
      await this.saveRowFieldChange(row, "Ultimo overhaul", "all");
    },

    updateTboDerived(row) {
      const consumedDate = currentConsumedDate();
      const remainingHours = this.rowAssignedHours(row) - this.rowConsumedHours(row);
      const due = calculateDueDate(row.overhaul, row.assignedTboYears);
      row.consumedTboYears = consumedDate;
      row.consumedTsnYears = consumedDate;
      row.remainingTboHours = formatNumberValue(remainingHours);
      row.remainingTboYears = due || "";
      row.assigned = String(row.assignedTboHours ?? "");
      row.consumed = String(row.consumedTboHours ?? "");
      row.remaining = row.remainingTboHours;
      if (isNoOverhaul(row.overhaul)) {
        row.due = "";
      } else if (due) {
        row.due = due;
      }
    },

    updateTsnDerived(row) {
      const consumedDate = currentConsumedDate();
      const remainingHours = parseNumeric(row.assignedTsnHours) - parseNumeric(row.consumedTsnHours);
      row.consumedTsnYears = consumedDate;
      row.remainingTsnHours = formatNumberValue(remainingHours);
      if (isOnCondition(row.assignedTsnYears)) {
        row.assignedTsnYears = "ON CONDITION";
        row.remainingTsnYears = "ON CONDITION";
        return;
      }
      row.remainingTsnYears = calculateYearsSinceDate(row.manufactureDate) || "";
    },

    updateAllDerived(row) {
      this.updateTboDerived(row);
      this.updateTsnDerived(row);
    },

    async saveRowFieldChange(row, fieldLabel, derivedGroup = "") {
      if (derivedGroup === "tbo") {
        this.updateTboDerived(row);
      }
      if (derivedGroup === "tsn") {
        this.updateTsnDerived(row);
      }
      if (derivedGroup === "all") {
        this.updateAllDerived(row);
      }
      this.recordSystemChange("Componente actualizado", `${fieldLabel}: ${row.component || "Sin nombre"}`);
      await this.persistFleet();
    },

    async importComponentExcel(event) {
      const input = event.target;
      const file = input.files && input.files[0];
      if (!file) {
        return;
      }

      try {
        if (!this.isOwner || !this.currentAircraft) {
          throw new Error("Solo el propietario puede importar componentes.");
        }
        if (!/\.(xlsx|xls)$/i.test(file.name)) {
          throw new Error("Selecciona un archivo Excel .xlsx o .xls.");
        }

        const { parseComponentExcel } = await import("./componentExcel.js");
        const importedComponents = parseComponentExcel(new Uint8Array(await file.arrayBuffer()));
        if (!importedComponents.length) {
          window.alert("No se encontraron filas con datos para importar.");
          return;
        }

        const importedRows = importedComponents.map((component) => normalizeRow({
          ...this.getComponentTemplate(),
          ...component,
          overhaul: "",
          assigned: "",
          consumed: "",
          remaining: "",
          assignedTboHours: "",
          assignedTboYears: "",
          consumedTboHours: "",
          assignedTsnHours: "",
          assignedTsnYears: "",
          consumedTsnHours: "",
          due: ""
        }));
        this.currentAircraft.rows.push(...importedRows);
        this.recordSystemChange(
          "Componentes importados",
          `${this.currentAircraft.code}: ${importedRows.length} componentes desde ${file.name}`
        );
        const saved = await this.persistFleet();
        const message = `Se importaron ${importedRows.length} componentes a ${this.currentAircraft.code}.`;
        window.alert(saved ? message : `${message} Quedaron guardados localmente, pero no se sincronizaron con Firebase.`);
      } catch (error) {
        console.error("Error al importar componentes desde Excel:", error);
        window.alert(`No se pudo importar el archivo Excel. ${error instanceof Error ? error.message : "Error inesperado."}`);
      } finally {
        input.value = "";
      }
    },

    updateCloudStatus(message, isError = false, detail = "") {
      this.cloudStatus = message;
      this.cloudStatusError = isError;
      this.cloudErrorMessage = detail;
    },

    getFirebaseErrorMessage(error) {
      const code = error && error.code ? error.code : "firebase-error";
      const message = error && error.message ? error.message : "Error desconocido de Firebase.";
      return `${code}: ${message}`;
    },

    getFleetDocRef() {
      if (!window.firebase || !window.firebase.firestore) {
        return null;
      }
      return window.firebase.firestore().collection(FIRESTORE_COLLECTION).doc(FIRESTORE_DOCUMENT);
    },

    getValidFleet(value) {
      if (!value || !Array.isArray(value.aircrafts) || value.aircrafts.length === 0) {
        return null;
      }

      const selectedId = value.selectedId && value.aircrafts.some((aircraft) => aircraft.id === value.selectedId)
        ? value.selectedId
        : value.aircrafts[0].id;

      return {
        selectedId,
        changes: normalizeChanges(value.changes),
        trash: normalizeTrash(value.trash),
        aircrafts: value.aircrafts.map((aircraft) => ({
          id: String(aircraft.id || ""),
          code: String(aircraft.code || ""),
          name: String(aircraft.name || ""),
          notes: String(aircraft.notes || ""),
          coverImageUrl: typeof aircraft.coverImageUrl === "string" ? aircraft.coverImageUrl : "",
          coverImagePath: typeof aircraft.coverImagePath === "string" ? aircraft.coverImagePath : "",
          maintenance: Array.isArray(aircraft.maintenance) ? aircraft.maintenance : [],
          maintenanceCounters: aircraft.maintenanceCounters || {},
          flights: Array.isArray(aircraft.flights) ? aircraft.flights : [],
          knownIssues: Array.isArray(aircraft.knownIssues) ? aircraft.knownIssues : [],
          reservations: Array.isArray(aircraft.reservations) ? aircraft.reservations : [],
          certificates: Array.isArray(aircraft.certificates) ? aircraft.certificates : [],
          rows: Array.isArray(aircraft.rows) ? aircraft.rows.map(normalizeRow) : []
        })).filter((aircraft) => aircraft.id && aircraft.code)
      };
    },

    async loadFleetFromFirestore() {
      const ref = this.getFleetDocRef();
      if (!ref) {
        return;
      }

      try {
        const snapshot = await ref.get({ source: "server" });
        if (!snapshot.exists) {
          this.updateCloudStatus("Inicial");
          if (this.isOwner) {
            await this.saveFleetToFirestore(true);
          }
          return;
        }

        const data = snapshot.data() || {};
        const remoteFleet = this.getValidFleet(data.fleet);
        if (!remoteFleet) {
          this.updateCloudStatus("Datos invalidos", true);
          return;
        }

        const remoteUpdatedAt = this.getRemoteUpdatedAt(data) || Date.now();
        this.hasLoadedRemoteFleet = true;
        this.isApplyingRemoteFleet = true;
        this.fleet = remoteFleet;
        localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(remoteFleet));
        writeFleetMeta(remoteUpdatedAt);
        this.lastSyncAt = remoteUpdatedAt;
        this.syncSource = "remote";
        this.$nextTick(() => {
          this.isApplyingRemoteFleet = false;
        });
        this.updateCloudStatus("Sincronizado");
      } catch (error) {
        const detail = this.getFirebaseErrorMessage(error);
        console.error("Firestore initial read error:", error);
        this.updateCloudStatus("Error lectura", true, detail);
        this.updateLoginHint(`No se pudo cargar la flota desde Firestore. ${detail}`, true);
      }
    },

    subscribeFleetFromFirestore() {
      const ref = this.getFleetDocRef();
      if (!ref) {
        return;
      }

      if (this.firestoreUnsubscribe) {
        this.firestoreUnsubscribe();
      }

      this.hasLoadedRemoteFleet = false;
      this.updateCloudStatus("Conectando");
      this.firestoreUnsubscribe = ref.onSnapshot(async (snapshot) => {
        if (snapshot.metadata.hasPendingWrites) {
          return;
        }

        if (!snapshot.exists) {
          this.updateCloudStatus("Inicial");
          if (this.isOwner) {
            await this.saveFleetToFirestore(true);
          }
          return;
        }

        const data = snapshot.data() || {};
        const remoteFleet = this.getValidFleet(data.fleet);
        const remoteUpdatedAt = this.getRemoteUpdatedAt(data);
        const localUpdatedAt = Number(readFleetMeta().updatedAt || 0);

        if (!remoteFleet) {
          this.updateCloudStatus("Datos invalidos", true);
          return;
        }

        if (!this.hasLoadedRemoteFleet) {
          this.hasLoadedRemoteFleet = true;
          this.isApplyingRemoteFleet = true;
          this.fleet = remoteFleet;
          localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(remoteFleet));
          const appliedTimestamp = remoteUpdatedAt || Date.now();
          writeFleetMeta(appliedTimestamp);
          this.lastSyncAt = appliedTimestamp;
          this.syncSource = "remote";
          this.$nextTick(() => {
            this.isApplyingRemoteFleet = false;
          });
          this.updateCloudStatus("Sincronizado");
          return;
        }

        if (remoteUpdatedAt <= localUpdatedAt || (this.lastLocalWriteAt && remoteUpdatedAt < this.lastLocalWriteAt)) {
          this.updateCloudStatus("Sincronizado local");
          return;
        }

        this.isApplyingRemoteFleet = true;
        this.fleet = remoteFleet;
        localStorage.setItem(DB_STORAGE_KEY, JSON.stringify(remoteFleet));
        const appliedTimestamp = remoteUpdatedAt || Date.now();
        writeFleetMeta(appliedTimestamp);
        this.lastSyncAt = appliedTimestamp;
        this.syncSource = "remote";
        this.$nextTick(() => {
          this.isApplyingRemoteFleet = false;
        });
        this.updateCloudStatus("Sincronizado");
      }, (error) => {
        const detail = this.getFirebaseErrorMessage(error);
        console.error("Firestore read error:", error);
        this.firestoreUnsubscribe = null;
        this.updateCloudStatus("Error lectura", true, detail);
        this.updateLoginHint(`No se pudo leer Firestore. ${detail}`, true);
      });
    },

    async saveFleetToFirestore(force = false) {
      if (!this.dbReady) {
        this.updateCloudStatus("Sin Firebase", true);
        this.updateLoginHint("Firestore aun no esta listo.", true);
        return false;
      }
      if (!this.currentUser || this.currentUser.isAnonymous) {
        this.updateCloudStatus("Requiere login", true);
        this.updateLoginHint("Inicia sesion con el correo autorizado para guardar.", true);
        return false;
      }
      if (!this.isOwner && !force) {
        this.updateLoginHint("Tu cuenta tiene permisos de solo lectura.", true);
        return false;
      }
      if (this.isApplyingRemoteFleet) {
        return false;
      }

      const hasLocalFleet = hasStoredFleet(localStorage);
      if (!force && !hasLocalFleet && !this.isOwner) {
        return false;
      }
      if (!force && !hasLocalFleet && this.isOwner) {
        try {
          const remoteSnapshot = await this.getFleetDocRef().get();
          if (remoteSnapshot.exists && this.getValidFleet(remoteSnapshot.data() && remoteSnapshot.data().fleet)) {
            return false;
          }
        } catch (error) {
          const detail = this.getFirebaseErrorMessage(error);
          this.updateCloudStatus("Error lectura", true, detail);
          this.updateLoginHint(`No se pudo comprobar Firestore. ${detail}`, true);
          return false;
        }
      }

      const ref = this.getFleetDocRef();
      if (!ref) {
        return false;
      }

      try {
        this.isSavingToFirestore = true;
        this.updateCloudStatus("Guardando");
        const timestamp = Date.now();
        await ref.set({
          fleet: cloneData(this.fleet),
          updatedAt: window.firebase.firestore.FieldValue.serverTimestamp(),
          updatedBy: this.currentUser && this.currentUser.email ? this.currentUser.email : OWNER_EMAIL,
          updatedEpoch: timestamp
        }, { merge: true });
        writeFleetMeta(timestamp);
        this.lastSyncAt = timestamp;
        this.syncSource = "local";
        this.updateCloudStatus("Guardado");
        return true;
      } catch (error) {
        const detail = this.getFirebaseErrorMessage(error);
        console.error("Firestore write error:", error);
        this.updateCloudStatus("Error escritura", true, detail);
        this.updateLoginHint(`No se pudo guardar en Firestore. ${detail}`, true);
        return false;
      } finally {
        this.isSavingToFirestore = false;
      }
    },

    updateLoginHint(message, isError = false) {
      this.authHint = message;
      this.authHintError = isError;
    },

    formatMetric(value) {
      return new Intl.NumberFormat("es-PE", { minimumFractionDigits: 0, maximumFractionDigits: 1 }).format(value);
    },

    async shareAircraftWhatsApp(aircraft) {
      if (!aircraft) {
        return;
      }

      const rows = Array.isArray(aircraft.rows) ? aircraft.rows : [];
      const critical = rows.filter((row) => this.getStatus(row) === "CRITICO").length;
      const alert = rows.filter((row) => this.getStatus(row) === "ALERTA").length;
      const ok = rows.filter((row) => this.getStatus(row) === "OK").length;
      const assigned = rows.reduce((sum, row) => sum + this.rowAssignedHours(row), 0);
      const consumed = rows.reduce((sum, row) => sum + this.rowConsumedHours(row), 0);
      const remaining = rows.reduce((sum, row) => sum + this.rowRemainingHours(row), 0);
      const firstDue = rows
        .map((row) => ({ row, dueDate: parseEsDate(row.due) }))
        .filter((entry) => entry.dueDate)
        .sort((a, b) => a.dueDate - b.dueDate)[0];
      const state = critical > 0 ? "CRITICO" : alert > 0 ? "ALERTA" : rows.length ? "OPERATIVO" : "SIN DATOS";
      const alertLines = rows
        .filter((row) => this.getStatus(row) === "CRITICO" || this.getStatus(row) === "ALERTA")
        .slice(0, 5)
        .map((row) => `- ${row.component || "Sin nombre"} (${row.series || "S/S"}): ${this.getStatusLabel(row)}`);

      const message = [
        "DIVMAAER - Control de Calidad",
        `Aeronave: ${aircraft.code || "--"} - ${aircraft.name || "--"}`,
        `Estado general: ${state}`,
        `Componentes: ${rows.length} | OK: ${ok} | Alertas: ${alert} | Criticos: ${critical}`,
        `TBO asignado: ${this.formatMetric(assigned)} h`,
        `Consumido: ${this.formatMetric(consumed)} h`,
        `Remanente: ${this.formatMetric(remaining)} h`,
        `Proximo vencimiento: ${firstDue ? `${firstDue.row.component || "Componente"} (${firstDue.row.due})` : "--"}`,
        aircraft.notes ? `Notas: ${aircraft.notes}` : "",
        alertLines.length ? "Componentes en atencion:" : "",
        ...alertLines
      ].filter(Boolean).join("\n");

      const pdf = this.createAircraftPdf(aircraft);
      const pdfBlob = new Blob([pdf], { type: "application/pdf" });
      const pdfName = `${sanitizeFilename(aircraft.code)}-${sanitizeFilename(aircraft.name)}.pdf`;

      if (navigator.share && window.File) {
        const pdfFile = new File([pdfBlob], pdfName, { type: "application/pdf" });
        if (!navigator.canShare || navigator.canShare({ files: [pdfFile] })) {
          try {
            await navigator.share({
              title: `Reporte ${aircraft.code || "aeronave"}`,
              text: message,
              files: [pdfFile]
            });
            return;
          } catch (error) {
            if (error && error.name === "AbortError") {
              return;
            }
          }
        }
      }

      this.downloadAircraftPdf(aircraft);
      window.alert("Tu navegador no permite adjuntar el PDF automaticamente a WhatsApp. Se descargo el PDF para que lo adjuntes manualmente.");
      window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    },

    downloadAircraftExcel(aircraft) {
      if (!aircraft) {
        return;
      }

      const excel = this.createAircraftExcel(aircraft);
      const blob = new Blob([excel], { type: "application/vnd.ms-excel;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${sanitizeFilename(aircraft.code)}-${sanitizeFilename(aircraft.name)}.xls`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    },

    downloadAircraftPdf(aircraft) {
      if (!aircraft) {
        return;
      }

      const pdf = this.createAircraftPdf(aircraft);
      const blob = new Blob([pdf], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${sanitizeFilename(aircraft.code)}-${sanitizeFilename(aircraft.name)}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    },

    createAircraftExcel(aircraft) {
      const rows = Array.isArray(aircraft.rows) ? aircraft.rows : [];
      const critical = rows.filter((row) => this.getStatus(row) === "CRITICO").length;
      const alert = rows.filter((row) => this.getStatus(row) === "ALERTA").length;
      const ok = rows.filter((row) => this.getStatus(row) === "OK").length;
      const assigned = rows.reduce((sum, row) => sum + this.rowAssignedHours(row), 0);
      const consumed = rows.reduce((sum, row) => sum + this.rowConsumedHours(row), 0);
      const remaining = rows.reduce((sum, row) => sum + this.rowRemainingHours(row), 0);

      const headers = [
        "Orden",
        "Componente",
        "N° DE PARTE",
        "Serie",
        "Fecha fabricacion",
        "Taller",
        "Ultimo Overhaul",
        "Asignado TBO (hrs)",
        "Asignado TBO (anos)",
        "Consumido TBO hrs",
        "Consumido TBO anos",
        "Asignado TSN (hrs)",
        "Asignado TCN (anos)",
        "Consumido TSN hrs",
        "Consumido TSN anos",
        "Remanente TBO (hrs)",
        "Remanente TBO (anos)",
        "Remanente TSN (hrs)",
        "Remanente TCN (anos)",
        "Arranques TSN",
        "Gaso-horas TSN",
        "Arranques TBO",
        "Gaso-horas TBO",
        "Notas",
        "Vencimiento TCN",
        "Estado"
      ];

      const columnWidths = [
        7, 24, 16, 16, 16, 20, 18, 16, 16, 16, 16, 16,
        16, 16, 16, 17, 17, 17, 17, 22, 16, 22, 16, 30, 16, 14
      ];

      const statusStyle = (status) => {
        if (status === "CRITICO") {
          return "background:#ffd7d7;color:#9b1c1c;font-weight:700;";
        }
        if (status === "ALERTA") {
          return "background:#fff0c2;color:#7a5200;font-weight:700;";
        }
        return "background:#d9f7e6;color:#136b3a;font-weight:700;";
      };

      const tableRows = rows.map((row, index) => {
        const status = this.getStatus(row);
        const usageValues = this.usageFieldValues(row);
        const values = [
          index + 1,
          row.component || "--",
          row.partNumber || "--",
          row.series || "--",
          row.manufactureDate || "--",
          row.workshop || "--",
          row.overhaul || "--",
          row.assignedTboHours || row.assigned || "--",
          row.assignedTboYears || "--",
          row.consumedTboHours || row.consumed || "--",
          row.consumedTboYears || "--",
          row.assignedTsnHours || "--",
          row.assignedTsnYears || "--",
          row.consumedTsnHours || "--",
          row.consumedTsnYears || "--",
          row.remainingTboHours || row.remaining || "--",
          row.remainingTboYears || "--",
          row.remainingTsnHours || "--",
          row.remainingTsnYears || "--",
          usageValues.startsTsn,
          usageValues.gasTsn,
          usageValues.startsTbo,
          usageValues.gasTbo,
          row.notes || "--",
          this.tcnDue(row),
          status
        ];

        return `<tr class="${index % 2 === 0 ? "even-row" : "odd-row"}">${values.map((value, valueIndex) => {
          const extraStyle = valueIndex === values.length - 1 ? statusStyle(status) : "";
          const alignment = valueIndex === 0 || (valueIndex >= 6 && valueIndex <= 21) ? "text-align:right;" : "text-align:left;";
          return `<td style="border:1px solid #b8c7da;padding:7px;vertical-align:top;${alignment}${extraStyle}">${escapeHtml(value)}</td>`;
        }).join("")}</tr>`;
      }).join("");

      return `<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: Arial, sans-serif; color: #1d2b3a; }
    table { border-collapse: collapse; table-layout: fixed; width: 100%; }
    td, th { mso-number-format: "\\@"; }
    .even-row td { background: #ffffff; }
    .odd-row td { background: #f3f7fc; }
    .title { background: #0a3a78; color: #ffffff; font-size: 22px; font-weight: 700; }
    .subtitle { background: #dceaff; color: #0a3a78; font-weight: 700; }
    .summary-label { background: #edf4ff; font-weight: 700; }
    th { background: #176ee8; color: #ffffff; border: 1px solid #0a3a78; padding: 8px; font-weight: 700; text-align: center; white-space: normal; }
  </style>
</head>
<body>
  <table>
    <colgroup>${columnWidths.map((width) => `<col style="width:${width}ch">`).join("")}</colgroup>
    <tr><td class="title" colspan="${headers.length}">DIVMAAER - Control de Calidad</td></tr>
    <tr><td class="subtitle" colspan="${headers.length}">Reporte de Aeronave: ${escapeHtml(aircraft.code)} - ${escapeHtml(aircraft.name || "--")}</td></tr>
    <tr><td class="summary-label">Fecha reporte</td><td>${escapeHtml(formatEsDate(new Date()))}</td><td class="summary-label">Componentes</td><td>${rows.length}</td><td class="summary-label">OK</td><td>${ok}</td><td class="summary-label">Alertas</td><td>${alert}</td><td class="summary-label">Criticos</td><td>${critical}</td></tr>
    <tr><td class="summary-label">TBO asignado</td><td>${escapeHtml(this.formatMetric(assigned))}</td><td class="summary-label">Consumido</td><td>${escapeHtml(this.formatMetric(consumed))}</td><td class="summary-label">Remanente</td><td>${escapeHtml(this.formatMetric(remaining))}</td><td class="summary-label">Notas</td><td colspan="4">${escapeHtml(aircraft.notes || "--")}</td></tr>
    <tr></tr>
    <tr>${headers.map((header) => `<th>${escapeHtml(header)}</th>`).join("")}</tr>
    ${tableRows || `<tr><td colspan="${headers.length}" style="border:1px solid #b8c7da;padding:10px;">No hay componentes registrados.</td></tr>`}
  </table>
</body>
</html>`;
    },

    createAircraftPdf(aircraft) {
      const pageWidth = 842;
      const pageHeight = 595;
      const margin = 34;
      const contentWidth = pageWidth - margin * 2;
      const pages = [];
      let commands = [];
      let y = pageHeight - margin;

      const addPage = () => {
        if (commands.length) {
          pages.push(commands.join("\n"));
        }
        commands = [];
        y = pageHeight - margin;
      };
      const ensureSpace = (needed) => {
        if (y - needed < margin) {
          addPage();
        }
      };
      const fillRect = (x, yPosition, width, height, color) => {
        commands.push(`${color.join(" ")} rg ${x} ${yPosition} ${width} ${height} re f`);
      };
      const text = (value, x, yPosition, size = 9, font = "F1", color = [0.11, 0.17, 0.23]) => {
        commands.push(`${color.join(" ")} rg BT /${font} ${size} Tf ${x} ${yPosition} Td (${escapePdfText(value)}) Tj ET`);
      };
      const line = (x1, y1, x2, y2) => {
        commands.push(`0.72 w 0.70 0.77 0.86 RG ${x1} ${y1} m ${x2} ${y2} l S`);
      };
      const addTextLine = (value, x = margin, size = 9, font = "F1", step = 13, color) => {
        ensureSpace(step);
        text(value, x, y, size, font, color);
        y -= step;
      };
      const addWrapped = (label, value, x, maxLength, size = 9) => {
        const lines = wrapPdfText(`${label}: ${value || "--"}`, maxLength);
        lines.forEach((entry) => addTextLine(entry, x, size));
      };

      const rows = Array.isArray(aircraft.rows) ? aircraft.rows : [];
      const critical = rows.filter((row) => this.getStatus(row) === "CRITICO").length;
      const alert = rows.filter((row) => this.getStatus(row) === "ALERTA").length;
      const ok = rows.filter((row) => this.getStatus(row) === "OK").length;
      const assigned = rows.reduce((sum, row) => sum + this.rowAssignedHours(row), 0);
      const consumed = rows.reduce((sum, row) => sum + this.rowConsumedHours(row), 0);
      const remaining = rows.reduce((sum, row) => sum + this.rowRemainingHours(row), 0);
      const firstDue = rows
        .map((row) => ({ row, dueDate: parseEsDate(row.due) }))
        .filter((entry) => entry.dueDate)
        .sort((a, b) => a.dueDate - b.dueDate)[0];
      const state = critical > 0 ? "CRITICO" : alert > 0 ? "ALERTA" : rows.length ? "OPERATIVO" : "SIN DATOS";

      fillRect(margin, y - 7, contentWidth, 30, [0.04, 0.23, 0.47]);
      text("DIVMAAER - Control de Calidad", margin + 12, y + 3, 12, "F2", [1, 1, 1]);
      y -= 40;
      fillRect(margin, y - 8, contentWidth, 27, [0.86, 0.92, 1]);
      text(`Reporte de Aeronave: ${aircraft.code}`, margin + 12, y + 2, 13, "F2", [0.04, 0.23, 0.47]);
      y -= 34;
      addTextLine(aircraft.name || "--", margin, 11, "F1", 16, [0.25, 0.31, 0.38]);
      line(margin, y + 3, pageWidth - margin, y + 3);
      y -= 12;

      addTextLine("Resumen operativo", margin, 13, "F2", 18, [0.04, 0.23, 0.47]);
      addTextLine(`Fecha de reporte: ${formatEsDate(new Date())}`, margin, 9, "F1", 13);
      const stateColor = state === "CRITICO" ? [0.61, 0.11, 0.11] : state === "ALERTA" ? [0.48, 0.32, 0] : [0.08, 0.42, 0.23];
      addTextLine(`Estado general: ${state}`, margin, 9, "F2", 13, stateColor);
      addTextLine(`Componentes registrados: ${rows.length} | Operativos: ${ok} | Alertas: ${alert} | Criticos: ${critical}`, margin, 9, "F1", 13);
      addTextLine(`TBO asignado: ${this.formatMetric(assigned)} h | Consumido: ${this.formatMetric(consumed)} h | Remanente: ${this.formatMetric(remaining)} h`, margin, 9, "F1", 13);
      addTextLine(`Proximo vencimiento: ${firstDue ? `${firstDue.row.component || "Componente"} (${firstDue.row.due})` : "--"}`, margin, 9, "F1", 16);
      addWrapped("Notas", aircraft.notes, margin, 110, 9);
      y -= 6;

      addTextLine("Componentes", margin, 13, "F2", 18, [0.04, 0.23, 0.47]);
      if (rows.length === 0) {
        addTextLine("No hay componentes registrados para esta aeronave.", margin, 9, "F1", 13);
      }

      const componentGap = 14.2;
      const fieldColumns = [
        { x: margin + 12, width: 240 },
        { x: margin + 266, width: 240 },
        { x: margin + 520, width: 220 }
      ];
      const fieldRowHeight = 12;
      const componentFields = (row) => {
        const usageLabels = this.usageFieldLabels(row);
        const usageValues = this.usageFieldValues(row);
        return [
          ["Componente", row.component || "--"],
          ["Serie", row.series || "--"],
          ["Fecha fabricacion", row.manufactureDate || "--"],
          ["Taller", row.workshop || "--"],
          ["Ultimo Overhaul", row.overhaul || "--"],
          ["Vencimiento TCN", this.tcnDue(row)],
          ["Asignado TBO hrs", row.assignedTboHours || row.assigned || "--"],
          ["Asignado TBO anos", row.assignedTboYears || "--"],
          ["Consumido TBO hrs", row.consumedTboHours || row.consumed || "--"],
          ["Consumido TBO anos", row.consumedTboYears || "--"],
          ["Remanente TBO hrs", row.remainingTboHours || row.remaining || "--"],
          ["Remanente TBO anos", row.remainingTboYears || "--"],
          ["Asignado TSN hrs", row.assignedTsnHours || "--"],
          ["Asignado TCN anos", row.assignedTsnYears || "--"],
          ["Consumido TSN hrs", row.consumedTsnHours || "--"],
          ["Consumido TSN anos", row.consumedTsnYears || "--"],
          ["Remanente TSN hrs", row.remainingTsnHours || "--"],
          ["Remanente TCN anos", row.remainingTsnYears || "--"],
          [usageLabels.startsTsn, usageValues.startsTsn],
          [usageLabels.gasTsn, usageValues.gasTsn],
          [usageLabels.startsTbo, usageValues.startsTbo],
          [usageLabels.gasTbo, usageValues.gasTbo],
          ["Estado", this.getStatus(row)],
          ["Notas", row.notes || "--"]
        ];
      };

      rows.forEach((row, index) => {
        const fields = componentFields(row);
        const renderedFields = fields.map(([label, value], fieldIndex) => {
          const column = fieldColumns[fieldIndex % fieldColumns.length];
          const rowNumber = Math.floor(fieldIndex / fieldColumns.length);
          const valueX = column.x + 86;
          const maxLength = Math.max(8, Math.floor((column.width - 92) / 4.2));
          const lines = wrapPdfText(value, maxLength);
          return { label, value, fieldIndex, column, rowNumber, valueX, lines };
        });
        const fieldRows = Math.ceil(fields.length / fieldColumns.length);
        const rowHeights = Array.from({ length: fieldRows }, (_, rowNumber) => {
          const maxLines = Math.max(1, ...renderedFields
            .filter((field) => field.rowNumber === rowNumber)
            .map((field) => field.lines.length));
          return Math.max(fieldRowHeight, maxLines * 8.4 + 3.6);
        });
        const fieldOffsets = rowHeights.reduce((offsets, height, rowNumber) => {
          offsets[rowNumber] = rowNumber === 0 ? 0 : offsets[rowNumber - 1] + rowHeights[rowNumber - 1];
          return offsets;
        }, []);
        const fieldsHeight = rowHeights.reduce((sum, height) => sum + height, 0);
        const cardHeight = 41 + fieldsHeight + componentGap;
        ensureSpace(cardHeight);

        const rowStatus = this.getStatus(row);
        const headerColor = rowStatus === "CRITICO" ? [0.61, 0.11, 0.11] : rowStatus === "ALERTA" ? [0.80, 0.53, 0] : [0.08, 0.42, 0.23];
        const bodyColor = rowStatus === "CRITICO" ? [1, 0.92, 0.92] : rowStatus === "ALERTA" ? [1, 0.97, 0.84] : [0.95, 0.98, 1];
        const topY = y;

        fillRect(margin, topY - 9, contentWidth, 22, headerColor);
        text(`Componente ${index + 1}: ${row.component || "Sin nombre"}`, margin + 12, topY - 1, 9.2, "F2", [1, 1, 1]);
        text(rowStatus, pageWidth - margin - 68, topY - 1, 9.2, "F2", [1, 1, 1]);

        const bodyTop = topY - 31;
        const bodyHeight = fieldsHeight + 10;
        fillRect(margin, bodyTop - bodyHeight + 12, contentWidth, bodyHeight, bodyColor);
        line(margin, topY + 13, pageWidth - margin, topY + 13);
        line(margin, bodyTop - bodyHeight + 12, pageWidth - margin, bodyTop - bodyHeight + 12);

        renderedFields.forEach(({ label, valueX, column, rowNumber, lines }) => {
          const fieldY = bodyTop - fieldOffsets[rowNumber];
          const isStatus = label === "Estado";
          const valueColor = isStatus
            ? rowStatus === "CRITICO" ? [0.61, 0.11, 0.11] : rowStatus === "ALERTA" ? [0.48, 0.32, 0] : [0.08, 0.42, 0.23]
            : [0.11, 0.17, 0.23];
          text(`${label}:`, column.x, fieldY, 7.4, "F2", [0.04, 0.23, 0.47]);
          lines.forEach((lineValue, lineIndex) => {
            text(lineValue, valueX, fieldY - lineIndex * 8.4, 7.4, isStatus ? "F2" : "F1", valueColor);
          });
        });

        y = bodyTop - bodyHeight + 12 - componentGap - 13;
      });

      pages.push(commands.join("\n"));

      const objects = [];
      const addObject = (body) => {
        objects.push(body);
        return objects.length;
      };
      const fontRegularId = addObject("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
      const fontBoldId = addObject("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>");
      const pageIds = [];
      const contentIds = pages.map((page) => addObject(`<< /Length ${page.length} >>\nstream\n${page}\nendstream`));
      const pagesId = objects.length + pages.length + 1;

      contentIds.forEach((contentId) => {
        const pageId = addObject(`<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R >> >> /Contents ${contentId} 0 R >>`);
        pageIds.push(pageId);
      });

      addObject(`<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`);
      const catalogId = addObject(`<< /Type /Catalog /Pages ${pagesId} 0 R >>`);
      let pdf = "%PDF-1.4\n";
      const offsets = [0];
      objects.forEach((body, index) => {
        offsets.push(pdf.length);
        pdf += `${index + 1} 0 obj\n${body}\nendobj\n`;
      });
      const xrefOffset = pdf.length;
      pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
      offsets.slice(1).forEach((offset) => {
        pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
      });
      pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
      return pdf;
    },

    pct(value) {
      const total = Math.max(this.metrics.total, 1);
      return `${Math.round((value / total) * 100)}%`;
    },

    isNegativeTboYears(row) {
      const value = String(row.remainingTboYears || "").trim();
      const date = parseEsDate(value);
      if (date) {
        return date < TODAY;
      }
      return parseNumeric(value) < 0;
    },

    isNegativeTboHours(row) {
      return this.rowRemainingHours(row) < 0;
    },

    tcnDue(row) {
      return calculateTcnDueDate(row.manufactureDate, row.assignedTsnYears) || "--";
    },

    isExpiredTcnDue(row) {
      const dueDate = parseEsDate(calculateTcnDueDate(row.manufactureDate, row.assignedTsnYears));
      return Boolean(dueDate && dueDate < TODAY);
    },

    isOverAssignedTcnYears(row) {
      if (isOnCondition(row.assignedTsnYears)) {
        return false;
      }

      const assignedYears = parseNumeric(row.assignedTsnYears);
      const elapsedYears = parseNumeric(calculateYearsSinceDate(row.manufactureDate));
      return assignedYears > 0 && elapsedYears > assignedYears;
    },

    getStatus(row) {
      if (isNoOverhaul(row.overhaul)) {
        return "CRITICO";
      }

      const remaining = this.rowRemainingHours(row);
      const dueDate = parseEsDate(row.due);
      if (remaining < 0) {
        return "CRITICO";
      }
      if (dueDate && dueDate < TODAY) {
        return "CRITICO";
      }

      const assigned = this.rowAssignedHours(row);
      const daysToDue = dueDate ? Math.floor((dueDate - TODAY) / 86400000) : null;
      if ((daysToDue !== null && daysToDue <= 180) || (assigned > 0 && remaining <= assigned * 0.15)) {
        return "ALERTA";
      }

      return "OK";
    },

    getStatusReason(row) {
      if (isNoOverhaul(row.overhaul)) {
        return "sin overhaul";
      }

      const remaining = this.rowRemainingHours(row);
      if (remaining < 0) {
        return "TBO hrs vencido";
      }

      const dueDate = parseEsDate(row.due);
      if (dueDate && dueDate < TODAY) {
        return "fecha vencida";
      }

      return "";
    },

    getStatusLabel(row) {
      const status = this.getStatus(row);
      const reason = status === "CRITICO" ? this.getStatusReason(row) : "";
      return reason ? `${status}: ${reason}` : status;
    },

    statusClass(row) {
      const status = this.getStatus(row);
      if (status === "CRITICO") {
        return "critical";
      }
      if (status === "ALERTA") {
        return "warn";
      }
      return "ok";
    },

    navigate(targetId, menuLabel = "") {
      this.activeView = targetId;
      this.activeMenuLabel = menuLabel || this.menuItems.find((item) => item.target === targetId)?.label || "Dashboard";
      this.setMobileMenuOpen(false);
      this.$nextTick(() => {
        const element = document.getElementById(targetId);
        if (element) {
          this.highlightAndScroll(element);
        }
      });
    },

    highlightAndScroll(element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
      element.classList.add("jump-highlight");
      window.setTimeout(() => element.classList.remove("jump-highlight"), 1200);
    },

    async openAircraft(aircraftId) {
      if (!aircraftId) {
        return;
      }
      this.fleet.selectedId = aircraftId;
      await this.persistFleet();
      this.navigate("detalle-aeronave", "Aeronaves");
    },

    async changeAircraft(event) {
      const aircraftId = event.target.value;
      if (!this.fleet.aircrafts.some((aircraft) => aircraft.id === aircraftId)) {
        return;
      }
      if (this.fleet.selectedId === aircraftId) {
        return;
      }
      this.fleet.selectedId = aircraftId;
      await this.persistFleet();
    },

    startAircraftEdit(aircraft) {
      if (!this.isOwner) {
        window.alert("Solo el propietario puede editar aeronaves.");
        return;
      }
      this.editingAircraftId = aircraft.id;
      this.editingAircraftDraft = { code: aircraft.code, name: aircraft.name, notes: aircraft.notes || "" };
    },

    cancelAircraftEdit() {
      this.editingAircraftId = "";
      this.editingAircraftDraft = { code: "", name: "", notes: "" };
    },

    async saveAircraftEdit(aircraftId) {
      if (!this.isOwner) {
        window.alert("Solo el propietario puede editar aeronaves.");
        return;
      }

      const aircraft = this.fleet.aircrafts.find((item) => item.id === aircraftId);
      const code = this.editingAircraftDraft.code.trim().toUpperCase();
      const name = this.editingAircraftDraft.name.trim();
      const notes = this.editingAircraftDraft.notes.trim();
      if (!aircraft || !code || !name) {
        window.alert("Ingresa n° cola y modelo para guardar la aeronave.");
        return;
      }

      const duplicate = this.fleet.aircrafts.some((item) => item.id !== aircraftId && item.code.toUpperCase() === code);
      if (duplicate) {
        window.alert("Ese n° de cola ya existe.");
        return;
      }

      aircraft.code = code;
      aircraft.name = name;
      aircraft.notes = notes;
      this.cancelAircraftEdit();
      this.recordSystemChange("Aeronave actualizada", `${code} - ${name}`, code);
      const saved = await this.persistFleet();
      if (!saved) {
        window.alert("La aeronave se actualizo localmente, pero Firebase no pudo sincronizar el cambio.");
      }
    },

    async uploadAircraftCover(event, aircraft) {
      const input = event.currentTarget;
      const file = input.files && input.files[0];
      if (!file) return;
      if (!this.isOwner) {
        window.alert("Solo el propietario puede cambiar la portada.");
        input.value = "";
        return;
      }

      let uploadedPath = "";
      try {
        const blob = await prepareAircraftCover(file);
        if (!window.firebase || !window.firebase.storage) {
          throw new Error("Firebase Storage no está disponible.");
        }

        uploadedPath = `aircraft-covers/${aircraft.id}/${crypto.randomUUID()}.jpg`;
        const storage = window.firebase.storage();
        const snapshot = await storage.ref().child(uploadedPath).put(blob, { contentType: "image/jpeg" });
        const coverImageUrl = await snapshot.ref.getDownloadURL();
        const previousPath = aircraft.coverImagePath;
        aircraft.coverImageUrl = coverImageUrl;
        aircraft.coverImagePath = uploadedPath;
        this.recordSystemChange("Foto de portada actualizada", aircraft.code, aircraft.code);

        const saved = await this.persistFleet();
        if (!saved) {
          window.alert("La portada quedó guardada en este dispositivo, pero Firebase no pudo sincronizar el cambio.");
          return;
        }

        if (previousPath) {
          try {
            await storage.ref().child(previousPath).delete();
          } catch (error) {
            console.error("No se pudo borrar la portada anterior:", error);
            window.alert("La nueva portada se guardó, pero no se pudo borrar la imagen anterior de Firebase Storage.");
          }
        }
      } catch (error) {
        if (uploadedPath && aircraft.coverImagePath !== uploadedPath) {
          try {
            await window.firebase.storage().ref().child(uploadedPath).delete();
          } catch (cleanupError) {
            console.error("No se pudo borrar la carga incompleta de la portada:", cleanupError);
          }
        }
        const detail = error instanceof Error ? error.message : "Error inesperado.";
        window.alert(`No se pudo guardar la portada de ${aircraft.code}. ${detail}`);
      } finally {
        input.value = "";
      }
    },

    aircraftIndex(aircraftId) {
      return this.fleet.aircrafts.findIndex((aircraft) => aircraft.id === aircraftId);
    },

    startAircraftDrag(event, aircraftId) {
      if (!this.isOwner || this.editingAircraftId === aircraftId) {
        event.preventDefault();
        return;
      }
      this.draggingAircraftId = aircraftId;
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", aircraftId);
    },

    async dropAircraft(event, targetAircraftId) {
      if (!this.isOwner) {
        return;
      }

      const draggedAircraftId = event.dataTransfer.getData("text/plain") || this.draggingAircraftId;
      const draggedIndex = this.aircraftIndex(draggedAircraftId);
      const targetIndex = this.aircraftIndex(targetAircraftId);
      if (draggedIndex < 0 || targetIndex < 0 || draggedIndex === targetIndex) {
        this.finishAircraftDrag();
        return;
      }

      const aircrafts = [...this.fleet.aircrafts];
      const [draggedAircraft] = aircrafts.splice(draggedIndex, 1);
      aircrafts.splice(targetIndex, 0, draggedAircraft);
      this.fleet.aircrafts = aircrafts;
      this.finishAircraftDrag();
      this.recordSystemChange("Aeronaves reordenadas", `${draggedAircraft.code} movida en la lista`, draggedAircraft.code);
      const saved = await this.persistFleet();
      if (!saved) {
        window.alert("El orden se actualizo localmente, pero Firebase no pudo sincronizar el cambio.");
      }
    },

    finishAircraftDrag() {
      this.draggingAircraftId = "";
    },

    async createAircraft() {
      if (!this.isOwner) {
        window.alert("Solo el propietario puede crear aeronaves.");
        return;
      }

      const code = this.newAircraft.code.trim().toUpperCase();
      const name = this.newAircraft.name.trim();
      const notes = this.newAircraft.notes.trim();
      if (!code || !name) {
        window.alert("Ingresa n° cola y modelo para crear la aeronave.");
        return;
      }

      const exists = this.fleet.aircrafts.some((aircraft) => aircraft.code.toUpperCase() === code);
      if (exists) {
        window.alert("Ese codigo ya existe.");
        return;
      }

      const id = `${code.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`;
      const scrollX = window.scrollX;
      const scrollY = window.scrollY;
      this.fleet.aircrafts.push({ id, code, name, notes, rows: [], flights: [] });
      this.fleet.selectedId = id;
      this.newAircraft.code = "";
      this.newAircraft.name = "";
      this.newAircraft.notes = "";
      this.recordSystemChange("Aeronave creada", `${code} - ${name}`, code);
      const saved = await this.persistFleet();
      this.$nextTick(() => window.scrollTo(scrollX, scrollY));
      if (!saved) {
        window.alert("La aeronave se creo localmente, pero Firebase no la pudo sincronizar. Revisa reglas y login.");
      }
    },

    canDeleteAircraft(aircraft) {
      return this.isOwner && Boolean(aircraft);
    },

    async deleteAircraft(aircraftId) {
      if (!this.isOwner) {
        window.alert("Solo el propietario puede eliminar aeronaves.");
        return;
      }

      const aircraft = this.fleet.aircrafts.find((item) => item.id === aircraftId);
      if (!this.canDeleteAircraft(aircraft)) {
        window.alert("No se puede eliminar esta aeronave.");
        return;
      }

      const accepted = window.confirm(`Deseas eliminar la aeronave ${aircraft.code}?`);
      if (!accepted) {
        return;
      }

      this.addToTrash("aircraft", aircraft, aircraft, `${aircraft.code} - ${aircraft.name}`);
      this.fleet.aircrafts = this.fleet.aircrafts.filter((item) => item.id !== aircraftId);
      if (this.fleet.selectedId === aircraftId) {
        this.fleet.selectedId = this.fleet.aircrafts[0] ? this.fleet.aircrafts[0].id : "";
      }

      this.recordSystemChange("Aeronave eliminada", `${aircraft.code} - ${aircraft.name}`, aircraft.code);
      const saved = await this.persistFleet();
      if (!saved) {
        window.alert("La aeronave se elimino localmente, pero Firebase no pudo sincronizar el cambio.");
      }
    },

    getComponentTemplate(templateKey = "generic") {
      const baseTemplate = {
        component: "Nuevo componente",
        partNumber: "",
        series: "",
        manufactureDate: "",
        workshop: "",
        overhaul: formatEsDate(TODAY),
        assigned: "0",
        consumed: "0",
        remaining: "0",
        assignedTboHours: "0",
        assignedTboYears: "1",
        consumedTboHours: "0",
        consumedTboYears: currentConsumedDate(),
        assignedTsnHours: "0",
        assignedTsnYears: "1",
        consumedTsnHours: "0",
        consumedTsnYears: currentConsumedDate(),
        remainingTboHours: "0",
        remainingTboYears: "0",
        remainingTsnHours: "0",
        remainingTsnYears: "",
        motorStartsTsn: "",
        gasHoursTsn: "",
        motorStartsTbo: "",
        gasHoursTbo: "",
        apuStartsTsn: "",
        apuGasHoursTsn: "",
        apuStartsTbo: "",
        apuGasHoursTbo: "",
        notes: "",
        due: calculateDueDate(formatEsDate(TODAY), "1")
      };

      if (templateKey === "apu-tg-16m") {
        return {
          ...baseTemplate,
          component: "APU TG-16M",
          assignedTboYears: "",
          assignedTsnYears: "",
          remainingTsnYears: "",
          due: ""
        };
      }

      return baseTemplate;
    },

    async addRow(templateKey = "generic") {
      if (!this.isOwner) {
        window.alert("Solo el propietario puede editar.");
        return;
      }
      if (!this.currentAircraft) {
        return;
      }

      this.componentAddMenuOpen = false;
      const row = normalizeRow(this.getComponentTemplate(templateKey));
      this.currentAircraft.rows.push(row);
      this.recordSystemChange("Componente agregado", `${this.currentAircraft.code}: ${row.component || "Nuevo componente"}`);
      await this.persistFleet();
    },

    startRowDrag(event, rowIndex) {
      if (!this.isOwner) {
        event.preventDefault();
        return;
      }
      this.draggingRowIndex = rowIndex;
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", String(rowIndex));
    },

    async dropRow(targetIndex) {
      if (!this.isOwner || !this.currentAircraft || !Array.isArray(this.currentAircraft.rows)) {
        this.finishRowDrag();
        return;
      }

      if (this.draggingRowIndex === null) {
        return;
      }

      const draggedIndex = Number(this.draggingRowIndex);
      if (!Number.isInteger(draggedIndex) || draggedIndex < 0 || targetIndex < 0 || targetIndex >= this.currentAircraft.rows.length || draggedIndex === targetIndex) {
        this.finishRowDrag();
        return;
      }

      const rows = [...this.currentAircraft.rows];
      const [draggedRow] = rows.splice(draggedIndex, 1);
      rows.splice(targetIndex, 0, draggedRow);
      this.currentAircraft.rows = rows;
      this.finishRowDrag();
      this.recordSystemChange("Componentes reordenados", `${draggedRow.component || "Sin nombre"} movido en ${this.currentAircraft.code}`);
      const saved = await this.persistFleet();
      if (!saved) {
        window.alert("El orden se actualizo localmente, pero Firebase no pudo sincronizar el cambio.");
      }
    },

    finishRowDrag() {
      this.draggingRowIndex = null;
    },

    async resetDb() {
      if (!this.isOwner) {
        window.alert("Solo el propietario puede editar.");
        return;
      }
      const accepted = window.confirm("Deseas restaurar la base de datos original?");
      if (!accepted || !this.currentAircraft) {
        return;
      }
      this.currentAircraft.rows = this.currentAircraft.id === "pnp-501" ? cloneData(defaultRowsPnp501).map(normalizeRow) : [];
      this.recordSystemChange("Base de datos restaurada", `${this.currentAircraft.code}: datos restaurados`);
      await this.persistFleet();
    },

    async deleteRow(rowIndex) {
      if (!this.isOwner) {
        window.alert("Solo el propietario puede editar.");
        return;
      }
      if (!this.currentAircraft || !Array.isArray(this.currentAircraft.rows) || rowIndex < 0 || rowIndex >= this.currentAircraft.rows.length) {
        return;
      }

      const row = this.currentAircraft.rows[rowIndex];
      const componentName = row && row.component ? row.component : "este componente";
      const accepted = window.confirm(`Deseas eliminar ${componentName}?`);
      if (!accepted) {
        return;
      }

      this.addToTrash("component", row, this.currentAircraft, componentName);
      this.currentAircraft.rows.splice(rowIndex, 1);
      this.recordSystemChange("Componente eliminado", `${this.currentAircraft.code}: ${componentName}`);
      await this.persistFleet();
    },

    async restoreTrashItem(itemId) {
      if (!this.isOwner) {
        window.alert("Solo el propietario puede restaurar elementos.");
        return;
      }

      const trash = normalizeTrash(this.fleet.trash);
      const item = trash.find((entry) => entry.id === itemId);
      if (!item) {
        window.alert("Este elemento ya no esta disponible en la papelera.");
        this.fleet.trash = trash;
        await this.persistFleet();
        return;
      }

      if (item.type === "aircraft") {
        const restoredAircraft = {
          ...item.data,
          id: item.data.id || `${sanitizeFilename(item.aircraftCode || item.name)}-${Date.now()}`,
          rows: Array.isArray(item.data.rows) ? item.data.rows.map(normalizeRow) : []
        };
        const exists = this.fleet.aircrafts.some((aircraft) => aircraft.id === restoredAircraft.id);
        restoredAircraft.id = exists ? `${restoredAircraft.id}-${Date.now()}` : restoredAircraft.id;
        this.fleet.aircrafts.push(restoredAircraft);
        this.fleet.selectedId = restoredAircraft.id;
        this.recordSystemChange("Aeronave restaurada", `${restoredAircraft.code} - ${restoredAircraft.name}`, restoredAircraft.code);
      } else {
        const aircraft = this.fleet.aircrafts.find((entry) => entry.id === item.aircraftId)
          || this.fleet.aircrafts.find((entry) => entry.code === item.aircraftCode)
          || this.currentAircraft;
        if (!aircraft) {
          window.alert("No hay aeronave disponible para restaurar el componente.");
          return;
        }
        aircraft.rows.push(normalizeRow(item.data));
        this.fleet.selectedId = aircraft.id;
        this.recordSystemChange("Componente restaurado", `${aircraft.code}: ${item.name}`);
      }

      this.fleet.trash = trash.filter((entry) => entry.id !== itemId);
      const saved = await this.persistFleet();
      if (!saved) {
        window.alert("El elemento se restauro localmente, pero Firebase no pudo sincronizar el cambio.");
      }
    },

    setMobileMenuOpen(open) {
      this.mobileMenuOpen = open;
    },

    handleResize() {
      if (window.innerWidth > 760) {
        this.setMobileMenuOpen(false);
      }
    },

    getAuthErrorMessage(error) {
      const code = error && error.code ? error.code : "";
      if (code === "auth/invalid-credential" || code === "auth/wrong-password" || code === "auth/user-not-found") {
        return "Correo o contrasena incorrectos.";
      }
      if (code === "auth/too-many-requests") {
        return "Demasiados intentos. Espera un momento y vuelve a probar.";
      }
      if (code === "auth/operation-not-allowed") {
        return "Activa Email/Password en Firebase Authentication.";
      }
      if (code === "auth/weak-password") {
        return "La contrasena debe tener al menos 6 caracteres.";
      }
      if (code === "auth/email-already-in-use") {
        return "Ese correo ya existe. Usa Ingresar o restablece la contrasena.";
      }
      if (code === "auth/invalid-email") {
        return "Ingresa un correo valido.";
      }
      return "No se pudo iniciar sesion con correo.";
    },

    async createEmailUser() {
      if (!this.authReady) {
        this.updateLoginHint("Firebase Auth no esta disponible.", true);
        return false;
      }
      if (!this.loginEmail || !this.loginPassword) {
        this.updateLoginHint("Ingresa correo y contrasena para crear la cuenta.", true);
        return false;
      }

      try {
        this.authBusy = true;
        await window.firebase.auth().createUserWithEmailAndPassword(this.loginEmail, this.loginPassword);
        this.loginPassword = "";
        this.updateLoginHint("Cuenta creada e ingreso correcto.");
        return true;
      } catch (error) {
        console.error("Email sign-up error:", error);
        this.updateLoginHint(this.getAuthErrorMessage(error), true);
        return false;
      } finally {
        this.authBusy = false;
      }
    },

    async sendPasswordReset() {
      if (!this.authReady) {
        this.updateLoginHint("Firebase Auth no esta disponible.", true);
        return;
      }
      if (!this.loginEmail) {
        this.updateLoginHint("Escribe tu correo para enviar el restablecimiento.", true);
        return;
      }

      try {
        this.authBusy = true;
        await window.firebase.auth().sendPasswordResetEmail(this.loginEmail);
        this.updateLoginHint("Te enviamos un correo para restablecer la contrasena.");
      } catch (error) {
        console.error("Password reset error:", error);
        this.updateLoginHint(this.getAuthErrorMessage(error), true);
      } finally {
        this.authBusy = false;
      }
    },

    async signInWithEmail() {
      if (!this.authReady) {
        this.updateLoginHint("Firebase Auth no esta disponible.", true);
        return;
      }
      if (!this.loginEmail || !this.loginPassword) {
        this.updateLoginHint("Ingresa correo y contrasena.", true);
        return;
      }

      try {
        this.authBusy = true;
        await window.firebase.auth().signInWithEmailAndPassword(this.loginEmail, this.loginPassword);
        this.loginPassword = "";
        this.updateLoginHint("Ingreso correcto con correo.");
      } catch (error) {
        console.error("Email sign-in error:", error);
        this.updateLoginHint(this.getAuthErrorMessage(error), true);
      } finally {
        this.authBusy = false;
      }
    },

    async signOut() {
      if (!this.authReady) {
        this.currentUser = null;
        this.isOwner = false;
        return;
      }

      await window.firebase.auth().signOut();
    },

    async initAuth() {
      if (!isFirebaseConfigReady()) {
        this.updateLoginHint("Configura Firebase Auth para iniciar sesion.", true);
        return;
      }

      try {
        await loadScript("https://www.gstatic.com/firebasejs/10.12.3/firebase-app-compat.js");
        await loadScript("https://www.gstatic.com/firebasejs/10.12.3/firebase-auth-compat.js");
        await loadScript("https://www.gstatic.com/firebasejs/10.12.3/firebase-firestore-compat.js");
        await loadScript("https://www.gstatic.com/firebasejs/10.12.3/firebase-storage-compat.js");
      } catch (error) {
        console.error("Firebase SDK load error:", error);
        this.updateLoginHint("Firebase Auth no esta disponible.", true);
        this.updateCloudStatus("Sin conexion", true, this.getFirebaseErrorMessage(error));
        return;
      }

      if (!window.firebase || !window.firebase.firestore) {
        this.updateLoginHint("Firebase Auth no esta disponible.", true);
        this.updateCloudStatus("Sin Firebase", true);
        return;
      }

      if (!window.firebase.apps.length) {
        window.firebase.initializeApp(firebaseConfig);
      }

      this.authReady = true;
      this.dbReady = true;

      window.firebase.auth().onAuthStateChanged(async (user) => {
        this.currentUser = user;
        this.isOwner = false;

        if (!user || user.isAnonymous) {
          if (this.firestoreUnsubscribe) {
            this.firestoreUnsubscribe();
            this.firestoreUnsubscribe = null;
          }
          this.updateCloudStatus("Requiere login");
          this.updateLoginHint("Usa Ingresar si ya tienes cuenta, o Crear cuenta si es tu primera vez.");
          return;
        }

        const email = (user.email || "").toLowerCase();
        let role = "";
        try {
          const tokenResult = await user.getIdTokenResult();
          role = tokenResult.claims.role || "";
        } catch (error) {
          console.warn("No se pudieron leer los claims de Auth:", error);
        }
        this.isOwner = role === "editor" || isEditorEmail(email);

        if (user && !this.isOwner) {
          this.updateLoginHint("Ingreso autenticado en modo solo lectura.");
        }
        if (user && this.isOwner) {
          this.updateLoginHint("Ingreso autenticado en modo editor.");
        }

        await this.loadFleetFromFirestore();
        this.subscribeFleetFromFirestore();
      });
    }
  }
};
</script>
