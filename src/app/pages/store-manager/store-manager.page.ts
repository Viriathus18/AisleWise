import { Component, OnInit, AfterViewInit, ViewEncapsulation } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { SiteFooterComponent } from '../../components/site-footer/site-footer.component';

@Component
({
selector: 'app-store-manager-page',
standalone: true,
imports: [SiteFooterComponent],
templateUrl: './store-manager.page.html',
styleUrl: './store-manager.page.css',
encapsulation: ViewEncapsulation.None,
})
export class StoreManagerPage implements OnInit, AfterViewInit {
constructor(private readonly title: Title) {}

ngOnInit(): void {
this.title.setTitle('Store Manager');
}

ngAfterViewInit(): void {
this.initSidebar();
this.initProfileDropdown();
this.initRefreshButton();
this.initNotifDot();
this.animateDonut();
this.animateLineDraw();
this.animateBars();
this.initChartTabs();
this.initChartTooltips();
this.populateTable();
this.initModals();
this.initTableSearch();
this.initPricingModal();
}

// ─── SIDEBAR ──────────────────────────────────────────────────────────────
private initSidebar(): void {
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('sidebarOverlay');
const toggleBtn = document.getElementById('sidebarToggleBtn');
const closeBtn = document.getElementById('sidebarCloseBtn');

const open = () => {
sidebar?.classList.add('open');
overlay?.classList.add('visible');
};
const close = () => {
sidebar?.classList.remove('open');
overlay?.classList.remove('visible');
};

toggleBtn?.addEventListener('click', open);
closeBtn?.addEventListener('click', close);
overlay?.addEventListener('click', close);

// Close on ESC
document.addEventListener('keydown', (e) => {
if (e.key === 'Escape') close();
});
}

// ─── PROFILE DROPDOWN ─────────────────────────────────────────────────────
private initProfileDropdown(): void {
const profileBtn = document.getElementById('profileBtn');
const profileDropdown = document.getElementById('profileDropdown');
profileBtn?.addEventListener('click', (e) => {
e.stopPropagation();
profileDropdown?.classList.toggle('open');
});
document.addEventListener('click', () => {
profileDropdown?.classList.remove('open');
});
}

// ─── NOTIFICATION DOT ─────────────────────────────────────────────────────
private initNotifDot(): void {
const dot = document.getElementById('notifDot');
if (dot) dot.classList.add('visible');
}

// ─── REFRESH ──────────────────────────────────────────────────────────────
private initRefreshButton(): void {
const btn = document.getElementById('refreshBtn');
const icon = document.getElementById('refreshIcon');
const overlay = document.getElementById('refreshOverlay');
const content = document.getElementById('pageContent');
const progressFill = document.getElementById('rProgressFill');
const progressPct = document.getElementById('rProgressPct');
const status = document.getElementById('refreshStatus');

const steps = [
'Connecting to store…',
'Loading inventory…',
'Fetching expiry data…',
'Updating analytics…'
];
const dots = [0,1,2,3].map(i => document.getElementById(`rdot${i}`));

btn?.addEventListener('click', () => {
icon?.classList.add('spinning');
setTimeout(() => icon?.classList.remove('spinning'), 700);

overlay?.classList.add('visible');
content?.classList.add('refreshing');
if (progressFill) progressFill.style.width = '0%';
if (progressPct) progressPct.textContent = '0%';

steps.forEach((s, i) => {
setTimeout(() => {
if (status) status.textContent = s;
dots.forEach((d, di) => d?.classList.toggle('lit', di === i));
const pct = Math.round((i + 1) / steps.length * 100);
if (progressFill) progressFill.style.width = `${pct}%`;
if (progressPct) progressPct.textContent = `${pct}%`;
}, i * 600);
});

setTimeout(() => {
overlay?.classList.remove('visible');
content?.classList.remove('refreshing');
this.showToast('✅ Dashboard refreshed', 'success');
this.animateDonut();
this.animateBars();
this.animateLineDraw();
}, steps.length * 600 + 400);
});
}

// ─── ANIMATED DONUT ───────────────────────────────────────────────────────
private animateDonut(): void {
const CIRC = 2 * Math.PI * 58; // r=58
const data = [
{ pct: 91, el: document.querySelector('.donut-ok') as SVGCircleElement | null, offset: 0 },
{ pct: 7, el: document.querySelector('.donut-warn') as SVGCircleElement | null, offset: 91 },
{ pct: 2, el: document.querySelector('.donut-expired') as SVGCircleElement | null, offset: 98 },
];

// Reset first
data.forEach(d => {
if (d.el) d.el.style.strokeDasharray = `0 ${CIRC}`;
});

setTimeout(() => {
data.forEach((d, i) => {
setTimeout(() => {
if (!d.el) return;
const filled = (d.pct / 100) * CIRC;
const offsetVal = (d.offset / 100) * CIRC;
d.el.style.strokeDasharray = `${filled} ${CIRC - filled}`;
d.el.style.strokeDashoffset = `${-offsetVal}`;
}, i * 200);
});
}, 100);
}

// ─── ANIMATED LINE DRAW ───────────────────────────────────────────────────
private animateLineDraw(): void {
const line = document.querySelector('.animated-line') as SVGPolylineElement | null;
if (!line) return;
line.classList.remove('drawn');
requestAnimationFrame(() => {
requestAnimationFrame(() => {
line.classList.add('drawn');
});
});
}

// ─── CHART TABS ───────────────────────────────────────────────────────────
private chartData: Record<string, { points: string; color: string; fill: string }> = {
expiry: {
points: '30,110 110,100 190,87 270,73 350,55 430,38 490,20',
color: '#d4a017',
fill: 'M30,110 L110,100 L190,87 L270,73 L350,55 L430,38 L490,20 L490,110 Z'
},
stock: {
points: '30,80 110,60 190,50 270,65 350,45 430,30 490,40',
color: '#2d6a4f',
fill: 'M30,80 L110,60 L190,50 L270,65 L350,45 L430,30 L490,40 L490,110 Z'
},
sales: {
points: '30,100 110,85 190,70 270,80 350,60 430,50 490,30',
color: '#2563eb',
fill: 'M30,100 L110,85 L190,70 L270,80 L350,60 L430,50 L490,30 L490,110 Z'
}
};

private initChartTabs(): void {
const tabs = document.querySelectorAll('.chart-tab');
tabs.forEach(tab => {
tab.addEventListener('click', () => {
tabs.forEach(t => t.classList.remove('active'));
tab.classList.add('active');
const key = (tab as HTMLElement).dataset['tab'] ?? 'expiry';
this.switchChart(key);
});
});
}

private switchChart(key: string): void {
const d = this.chartData[key];
if (!d) return;
const polyline = document.getElementById('linePolyline') as SVGPolylineElement | null;
const area = document.getElementById('lineArea') as SVGPathElement | null;
if (polyline) {
polyline.setAttribute('points', d.points);
polyline.setAttribute('stroke', d.color);
polyline.classList.remove('drawn');
requestAnimationFrame(() => requestAnimationFrame(() => polyline.classList.add('drawn')));
}
if (area) {
area.setAttribute('d', d.fill);
}
// Update dot colors
document.querySelectorAll('.chart-dot').forEach(dot => {
(dot as SVGCircleElement).setAttribute('fill', d.color);
});
}

// ─── CHART TOOLTIPS ───────────────────────────────────────────────────────
private initChartTooltips(): void {
const tooltip = document.getElementById('chartTooltip');
document.querySelectorAll('.chart-dot').forEach(dot => {
dot.addEventListener('mouseenter', (e) => {
const val = (dot as SVGCircleElement).dataset['val'];
const rect = (dot as SVGCircleElement).getBoundingClientRect();
const wrapRect = document.getElementById('lineChartWrap')?.getBoundingClientRect();
if (tooltip && wrapRect) {
tooltip.textContent = `${val} items`;
tooltip.style.left = `${rect.left - wrapRect.left + 10}px`;
tooltip.style.top = `${rect.top - wrapRect.top - 10}px`;
tooltip.classList.add('visible');
}
});
dot.addEventListener('mouseleave', () => {
tooltip?.classList.remove('visible');
});
});
}

// ─── ANIMATED BARS ────────────────────────────────────────────────────────
private animateBars(): void {
// Vertical bars
const bars = document.querySelectorAll<HTMLElement>('.bar-fill-anim');
bars.forEach(bar => { bar.style.height = '0%'; });
setTimeout(() => {
bars.forEach(bar => {
const target = bar.style.getPropertyValue('--bar-h') || '50%';
bar.style.height = target;
});
}, 300);

// Horizontal bars in right col
const rtBars = document.querySelectorAll<HTMLElement>('.animated-bar');
rtBars.forEach(bar => { bar.style.width = '0'; });
setTimeout(() => {
rtBars.forEach(bar => {
bar.classList.add('loaded');
});
}, 400);
}

// ─── TABLE POPULATION ─────────────────────────────────────────────────────
private tableData = [
{ sku: 'SKU10001', name: 'Whole Milk 2L', category: 'Dairy', expiry: '2025-05-22', threshold: 7 },
{ sku: 'SKU10002', name: 'Cheddar Cheese 400g', category: 'Dairy', expiry: '2025-05-20', threshold: 5 },
{ sku: 'SKU10003', name: 'Sourdough Loaf', category: 'Bakery', expiry: '2025-06-01', threshold: 3 },
{ sku: 'SKU10004', name: 'Chicken Breast 1kg', category: 'Meat', expiry: '2025-05-19', threshold: 3 },
{ sku: 'SKU10005', name: 'Greek Yogurt 500g', category: 'Dairy', expiry: '2025-05-28', threshold: 7 },
{ sku: 'SKU10006', name: 'Smoked Salmon 200g', category: 'Seafood', expiry: '2025-05-21', threshold: 5 },
{ sku: 'SKU10007', name: 'Croissants x4', category: 'Bakery', expiry: '2025-05-24', threshold: 3 },
{ sku: 'SKU10008', name: 'Beef Mince 500g', category: 'Meat', expiry: '2025-05-25', threshold: 4 },
];

private populateTable(): void {
const tbody = document.getElementById('tableBody');
const footer = document.getElementById('tableFooter');
if (!tbody) return;

const today = new Date();
tbody.innerHTML = '';

this.tableData.forEach((item, idx) => {
const expDate = new Date(item.expiry);
const daysLeft = Math.ceil((expDate.getTime() - today.getTime()) / 86400000);
let status = 'OK';
let badgeClass = 'badge-ok';
let badgeIcon = '✅';
if (daysLeft < 0) { status = 'Expired'; badgeClass = 'badge-danger'; badgeIcon = '🚨'; }
else if (daysLeft <= item.threshold) { status = 'Expiring Soon'; badgeClass = 'badge-warn'; badgeIcon = '⚠️'; }

const tr = document.createElement('tr');
tr.style.animationDelay = `${idx * 0.05}s`;
tr.innerHTML = `
<td><input type="checkbox" class="checkbox"></td>
<td class="td-sku">${item.sku}</td>
<td style="font-weight:500">${item.name}</td>
<td>${item.category}</td>
<td style="font-family:'DM Mono',monospace;font-size:12px">${item.expiry}</td>
<td style="font-weight:600;color:${daysLeft < 0 ? 'var(--danger)' : daysLeft <= item.threshold ? 'var(--warning)' : 'var(--ok)'}">${daysLeft < 0 ? 'Expired' : daysLeft + 'd'}</td>
<td style="font-family:'DM Mono',monospace;font-size:12px">${item.threshold}d</td>
<td><span class="badge ${badgeClass}">${badgeIcon} ${status}</span></td>
<td>
<div class="actions-cell">
<button class="send-alert-btn" data-idx="${idx}">🔔 Alert</button>
<button class="more-btn">⋯</button>
</div>
</td>
`;
tbody.appendChild(tr);
});

if (footer) footer.textContent = `Showing ${this.tableData.length} of ${this.tableData.length} products`;
}

// ─── TABLE SEARCH ─────────────────────────────────────────────────────────
private initTableSearch(): void {
const searchInput = document.getElementById('tableSearch') as HTMLInputElement | null;
searchInput?.addEventListener('input', () => {
const q = searchInput.value.toLowerCase();
const rows = document.querySelectorAll<HTMLTableRowElement>('#tableBody tr');
let visible = 0;
rows.forEach(row => {
const text = row.textContent?.toLowerCase() ?? '';
const show = text.includes(q);
row.style.display = show ? '' : 'none';
if (show) visible++;
});
const footer = document.getElementById('tableFooter');
if (footer) footer.textContent = `Showing ${visible} of ${this.tableData.length} products`;
});
}

// ─── MODALS ───────────────────────────────────────────────────────────────
private initModals(): void {
// Close buttons
document.querySelectorAll('.modal-close').forEach(btn => {
btn.addEventListener('click', () => {
document.querySelectorAll('.modal-overlay').forEach(o => o.classList.remove('open'));
});
});

// Close on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
overlay.addEventListener('click', (e) => {
if (e.target === overlay) overlay.classList.remove('open');
});
});

// Add item modal
const addBtn = document.querySelector('.btn-sm.primary') as HTMLButtonElement | null;
addBtn?.addEventListener('click', () => {
document.getElementById('addModal')?.classList.add('open');
});

// Alert buttons (delegated)
document.getElementById('tableBody')?.addEventListener('click', (e) => {
const btn = (e.target as HTMLElement).closest('.send-alert-btn') as HTMLElement | null;
if (btn) {
const idx = parseInt(btn.dataset['idx'] ?? '0');
const item = this.tableData[idx];
const nameEl = document.getElementById('alertProductName');
const detailEl = document.getElementById('alertProductDetails');
if (nameEl) nameEl.textContent = item.name;
if (detailEl) detailEl.textContent = ` — ${item.sku} | ${item.category}`;
document.getElementById('alertModal')?.classList.add('open');
}
});

// Modal confirm buttons → show toast
document.querySelectorAll('.btn-primary').forEach(btn => {
if (btn.textContent?.includes('Send to Staff')) {
btn.addEventListener('click', () => {
document.getElementById('alertModal')?.classList.remove('open');
this.showToast('🔔 Alert sent to staff!', 'success');
});
}
if (btn.textContent?.includes('Add Item')) {
btn.addEventListener('click', () => {
document.getElementById('addModal')?.classList.remove('open');
this.showToast('📦 Item added successfully!', 'success');
});
}
});
}

// ─── DYNAMIC PRICING MODAL ────────────────────────────────────────────────
private initPricingModal(): void {
const openModal = () => document.getElementById('pricingModal')?.classList.add('open');
const closeModal = () => document.getElementById('pricingModal')?.classList.remove('open');

// Banner button
document.querySelector('.banner-pricing')?.addEventListener('click', (e) => {
e.preventDefault();
openModal();
});

// Sidebar link
document.getElementById('dynamicPricingLink')?.addEventListener('click', (e) => {
e.preventDefault();
document.getElementById('sidebar')?.classList.remove('open');
document.getElementById('sidebarOverlay')?.classList.remove('visible');
openModal();
});

// Pricing card in right col
document.querySelector('.pricing-card')?.addEventListener('click', (e) => {
e.preventDefault();
openModal();
});

// Close
document.getElementById('pricingModalClose')?.addEventListener('click', closeModal);

// Save rule
document.querySelector('#pricingModal .btn-primary')?.addEventListener('click', () => {
closeModal();
this.showToast('💲 Pricing rule saved!', 'success');
});
}

// ─── TOAST ────────────────────────────────────────────────────────────────
private showToast(message: string, type: 'success' | 'error' | 'warning' | '' = ''): void {
const container = document.getElementById('toastContainer');
if (!container) return;
const toast = document.createElement('div');
toast.className = `toast${type ? ' ' + type : ''}`;
toast.textContent = message;
container.appendChild(toast);
setTimeout(() => toast.remove(), 3500);
}
}