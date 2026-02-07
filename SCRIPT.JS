/**
 * COPYRIGHT © 2026 - 2EMME RE AND CONSULTING
 * PROPRIETÀ INTELLETTUALE ESCLUSIVA. VIETATA OGNI RIPRODUZIONE.
 */

const clientDatabase = [
    {
        id: "amex", name: "American Express", icon: "credit-card", tag: "BIG-FINANCE",
        sede: "Via di Castro Pretorio 118, Roma", pec: "amex@pec.it", referente: "Alessandro Riva",
        cda: { pres: "Stephen Squeri", ad: "Enzo Quarenghi", mktg: "Tabitha Lens" },
        revenue: "52.4B $", roas: 6.2, cac: "450€", churn: "1.5%", ltv: "5.200€",
        struttura: { imp: "95%", ope: "5%" }, valori: ["Sicurezza", "Prestigio", "Esclusività"],
        target: ["High-Spenders", "Corporate", "Business Traveler"], dossier: []
    },
    {
        id: "bulgari", name: "Bulgari S.p.A.", icon: "gem", tag: "BIG-LUXURY",
        sede: "Via Condotti 11, Roma", pec: "bulgari@pec.it", referente: "Sara Monti",
        cda: { pres: "JC Babin", ad: "JC Babin", mktg: "Lelio Gavazza" },
        revenue: "2.5B €", roas: 8.2, cac: "850€", churn: "1.0%", ltv: "12.000€",
        struttura: { imp: "80%", ope: "20%" }, valori: ["Lusso", "Artigianalità", "Tradizione"],
        target: ["High-Spenders", "VVIP", "Collectors"], dossier: []
    },
    {
        id: "virgin", name: "Virgin Active", icon: "dumbbell", tag: "MEDIUM-LIFESTYLE",
        sede: "Via Orsini 27, Roma", pec: "virgin@pec.it", referente: "Andrea Greco",
        cda: { pres: "R. Branson", ad: "Luca Valotta", mktg: "Antonella Pagano" },
        revenue: "0.18B €", roas: 5.1, cac: "150€", churn: "18%", ltv: "2.200€",
        struttura: { imp: "80%", ope: "20%" }, valori: ["Benessere", "Energia", "Esclusività"],
        target: ["Urban Pro", "High-Spenders", "Fitness Enthusiasts"], dossier: []
    },
    {
        id: "italo", name: "Italo NTV", icon: "train", tag: "BIG-TRAVEL",
        sede: "Viale Policlinico 149, Roma", pec: "ntv@pec.it", referente: "Sofia Conti",
        cda: { pres: "L. Montezemolo", ad: "G. La Rocca", mktg: "Fabrizio Bona" },
        revenue: "0.85B €", roas: 7.1, cac: "45€", churn: "8%", ltv: "1.200€",
        struttura: { imp: "85%", ope: "15%" }, valori: ["Efficienza", "Velocità", "Italianità"],
        target: ["Business Traveler", "Turisti High-End"], dossier: []
    },
    {
        id: "eni", name: "Eni S.p.A.", icon: "zap", tag: "BIG-ENERGY",
        sede: "Piazzale Mattei 1, Roma", pec: "eni@pec.eni.com", referente: "Elena Bianchi",
        cda: { pres: "G. Zafarana", ad: "C. Descalzi", mktg: "M. Bardazzi" },
        revenue: "92.2B €", roas: 4.1, cac: "110€", churn: "4.2%", ltv: "1.400€",
        struttura: { imp: "40%", ope: "60%" }, valori: ["Sostenibilità", "Innovazione", "Ricerca"],
        target: ["Mass Market", "Industrie"], dossier: []
    },
    {
        id: "boggi", name: "Boggi Milano", icon: "shirt", tag: "MEDIUM-LUXURY",
        sede: "Via Croce Rossa 2, Milano", pec: "boggi@legalmail.it", referente: "Luca Marini",
        cda: { pres: "Carlo Zaccardi", ad: "Lucio Zaccardi", mktg: "E. Piccinini" },
        revenue: "0.21B €", roas: 5.5, cac: "65€", churn: "4.0%", ltv: "1.800€",
        struttura: { imp: "60%", ope: "40%" }, valori: ["Eleganza", "Qualità", "Stile"],
        target: ["Business Professional", "High-Spenders"], dossier: []
    },
    {
        id: "curasept", name: "Curasept S.p.A.", icon: "shield-plus", tag: "SMALL-EXCELLENCE",
        sede: "Via Parini 19, Saronno", pec: "curasept@legalmail.it", referente: "Marco Valente",
        cda: { pres: "Eugenio Santoro", ad: "Mauro Santoro", mktg: "Giulia Riva" },
        revenue: "0.045B €", roas: 4.8, cac: "12€", churn: "3.5%", ltv: "450€",
        struttura: { imp: "70%", ope: "30%" }, valori: ["Salute", "Qualità", "Prevenzione"],
        target: ["Famiglie", "Settore Medico"], dossier: []
    },
    {
        id: "ferrari", name: "Ferrari Trento", icon: "glass-water", tag: "MEDIUM-EXCELLENCE",
        sede: "Via dell'Informatica 7, Trento", pec: "ferrari@pec.it", referente: "Matteo Lunelli",
        cda: { pres: "Matteo Lunelli", ad: "Matteo Lunelli", mktg: "Camilla Lunelli" },
        revenue: "0.1B €", roas: 6.2, cac: "45€", churn: "2.5%", ltv: "1.400€",
        struttura: { imp: "40%", ope: "60%" }, valori: ["Eccellenza", "Italianità", "Prestigio"],
        target: ["High-Spenders", "Eventi Luxury"], dossier: []
    },
    {
        id: "vodafone", name: "Vodafone", icon: "phone", tag: "BIG-TELCO",
        sede: "Via Jervis 13, Ivrea", pec: "vodafone@pec.it", referente: "Giulia De Santis",
        cda: { pres: "P. Guindani", ad: "Aldo Bisio", mktg: "G. Di Cerbo" },
        revenue: "4.8B €", roas: 3.2, cac: "140€", churn: "12.5%", ltv: "950€",
        struttura: { imp: "90%", ope: "10%" }, valori: ["Connettività", "Velocità"],
        target: ["Mass Market", "Gen Z"], dossier: []
    },
    {
        id: "intesasanpaolo", name: "Intesa Sanpaolo", icon: "landmark", tag: "BIG-BANK",
        sede: "Torino", pec: "intesa@pec.it", referente: "Marco Villani",
        cda: { pres: "G. Gros-Pietro", ad: "Carlo Messina", mktg: "S. Lucchini" },
        revenue: "25B €", roas: 4.5, cac: "320€", churn: "2.1%", ltv: "3.800€",
        struttura: { imp: "98%", ope: "2%" }, valori: ["Solidità", "Innovazione", "Affidabilità"],
        target: ["Retail", "Private Banking"], dossier: []
    },
    { id: "rinascente", name: "La Rinascente", icon: "shopping-bag", tag: "BIG-RETAIL", sede: "Milano", pec: "rina@pec.it", referente: "Marta Galli", cda: { pres: "S. Chirathivat", ad: "P. Cocchini", mktg: "F. De Filippis" }, revenue: "0.8B €", roas: 6.5, cac: "120€", churn: "3.2%", ltv: "2.500€", struttura: { imp: "95%", ope: "5%" }, valori: ["Esclusività", "Lifestyle"], target: ["High-Spenders", "Turisti Luxury"], dossier: [] },
    { id: "campari", name: "Campari", icon: "wine", tag: "BIG-BEVERAGE", sede: "Sesto S.G.", pec: "campari@pec.it", referente: "Luca Argentero", cda: { pres: "L. Garavoglia", ad: "B. Kunze", mktg: "Julka Villa" }, revenue: "2.7B €", roas: 5.9, cac: "35€", churn: "3.5%", ltv: "1.100€", struttura: { imp: "50%", ope: "50%" }, valori: ["Passione", "Stile", "Iconicità"], target: ["Gen Z", "Millennials"], dossier: [] },
    { id: "motorola", name: "Motorola", icon: "smartphone", tag: "MEDIUM-TECH", sede: "Sesto S.G.", pec: "moto@pec.it", referente: "Kevin Rossi", cda: { pres: "Y. Yang", ad: "C. Barlocco", mktg: "G. Bulgarella" }, revenue: "0.25B €", roas: 4.9, cac: "75€", churn: "15%", ltv: "600€", struttura: { imp: "100%", ope: "0%" }, valori: ["Innovazione", "Sfida"], target: ["Tech Savvy", "Gen Z"], dossier: [] },
    { id: "parmalat", name: "Parmalat", icon: "droplets", sede: "Collecchio", pec: "parma@pec.it", referente: "Simona Righi", cda: { pres: "E. Besnier", ad: "G. Pomella", mktg: "M. Bassani" }, revenue: "1.2B €", roas: 3.8, cac: "15€", churn: "5.5%", ltv: "800€", struttura: { imp: "35%", ope: "65%" }, valori: ["Salute", "Qualità", "Famiglia"], target: ["Mass Market", "Famiglie"], dossier: [] },
    { id: "sonos", name: "Sonos", icon: "speaker", tag: "MEDIUM-EXCELLENCE", sede: "Milano", pec: "sonos@pec.it", referente: "Francesca Volpi", cda: { pres: "P. Spence", ad: "S. Mauro", mktg: "P. Alagna" }, revenue: "0.15B €", roas: 6.8, cac: "85€", churn: "2.1%", ltv: "1.200€", struttura: { imp: "100%", ope: "0%" }, valori: ["Design", "Qualità Audio"], target: ["Design Lovers", "Audiofili"], dossier: [] },
    { id: "samsung", name: "Samsung", icon: "cpu", tag: "BIG-TECH", sede: "Milano", pec: "samsung@pec.it", referente: "Paolo Rossi", cda: { pres: "TM Roh", ad: "S. Sung", mktg: "F. Cordani" }, revenue: "2.5B €", roas: 5.8, cac: "110€", churn: "9.5%", ltv: "1.800€", struttura: { imp: "100%", ope: "0%" }, valori: ["Innovazione", "Visione"], target: ["Mass Market"], dossier: [] },
    { id: "generali", name: "Generali", icon: "umbrella", tag: "BIG-INSURANCE", sede: "Trieste", pec: "generali@pec.it", referente: "Gabriele Galateri", cda: { pres: "A. Sironi", ad: "P. Donnet", mktg: "I. Conner" }, revenue: "75B €", roas: 3.9, cac: "450€", churn: "4.5%", ltv: "8.500€", struttura: { imp: "90%", ope: "10%" }, valori: ["Protezione", "Sicurezza"], target: ["Famiglie", "B2B"], dossier: [] },
    { id: "barilla", name: "Barilla", icon: "utensils", tag: "BIG-FOOD", sede: "Parma", pec: "barilla@pec.it", referente: "Pietro Barilla", cda: { pres: "G. Barilla", ad: "C. Colzani", mktg: "G. Di Tondo" }, revenue: "3.9B €", roas: 4.1, cac: "10€", churn: "3.0%", ltv: "1.200€", struttura: { imp: "30%", ope: "70%" }, valori: ["Tradizione", "Famiglia"], target: ["Mass Market"], dossier: [] },
    { id: "nestle", name: "Nestlé", icon: "coffee", tag: "BIG-FOOD", sede: "Assago", pec: "nestle@pec.it", referente: "Marco Polo", cda: { pres: "M. Travaglia", ad: "M. Travaglia", mktg: "G. Piantoni" }, revenue: "1.6B €", roas: 4.2, cac: "25€", churn: "6.5%", ltv: "900€", struttura: { imp: "40%", ope: "60%" }, valori: ["Benessere", "Nutrizione"], target: ["Mass Market"], dossier: [] },
    { id: "itaairways", name: "ITA Airways", icon: "plane", tag: "BIG-TRAVEL", sede: "Roma", pec: "ita@pec.it", referente: "Fabio Volo", cda: { pres: "A. Turicchi", ad: "Andrea Benassi", mktg: "G. Perosino" }, revenue: "2.1B €", roas: 5.4, cac: "85€", churn: "12%", ltv: "1.500€", struttura: { imp: "70%", ope: "30%" }, valori: ["Stile", "Italianità"], target: ["Internazionale", "High-Spenders"], dossier: [] },
    { id: "a2a", name: "A2A", icon: "lightbulb", tag: "BIG-ENERGY", sede: "Brescia", pec: "a2a@pec.it", referente: "Giacomo Neri", cda: { pres: "R. Tasca", ad: "R. Mazzoncini", mktg: "C. Ventura" }, revenue: "13B €", roas: 3.9, cac: "95€", churn: "5.5%", ltv: "1.100€", struttura: { imp: "45%", ope: "55%" }, valori: ["Sostenibilità", "Territorio"], target: ["Cittadini"], dossier: [] },
    { id: "edison", name: "Edison", icon: "flame", tag: "BIG-ENERGY", sede: "Milano", pec: "edison@pec.it", referente: "Paolo Grassi", cda: { pres: "M. Benayoun", ad: "N. Monti", mktg: "C. Parenti" }, revenue: "9.5B €", roas: 3.6, cac: "105€", churn: "6.0%", ltv: "980€", struttura: { imp: "50%", ope: "50%" }, valori: ["Innovazione", "Efficienza"], target: ["B2B", "Residenziale"], dossier: [] },
    { id: "helog", name: "Helog", icon: "wind", tag: "SMALL-TECH", sede: "Milano", pec: "helog@pec.it", referente: "Gero Bosch", cda: { pres: "G. Bosch", ad: "G. Bosch", mktg: "M. Weber" }, revenue: "0.015B €", roas: 2.8, cac: "5.000€", churn: "2.0%", ltv: "150.000€", struttura: { imp: "20%", ope: "80%" }, valori: ["Soccorso", "Sicurezza"], target: ["NGO", "Istituzioni"], dossier: [] },
    { id: "svr", name: "SVR Lab", icon: "beaker", tag: "SMALL-GROWTH", sede: "Milano", pec: "svr@pec.it", referente: "Chiara Fontana", cda: { pres: "D. Tabary", ad: "D. Malvezzi", mktg: "F. De Santis" }, revenue: "0.02B €", roas: 5.2, cac: "18€", churn: "5.0%", ltv: "650€", struttura: { imp: "90%", ope: "10%" }, valori: ["Dermatologia", "Efficacia"], target: ["Beauty", "Pazienti"], dossier: [] },
    { id: "dellorto", name: "Dell'Orto", icon: "settings", tag: "SMALL-EXCELLENCE", sede: "Seregno", pec: "dell@pec.it", referente: "Luca Martini", cda: { pres: "G. Dell'Orto", ad: "A. Dell'Orto", mktg: "P. Colombo" }, revenue: "0.1B €", roas: 3.5, cac: "1.800€", churn: "2.1%", ltv: "45.000€", struttura: { imp: "30%", ope: "70%" }, valori: ["Performance", "Precisione"], target: ["Automotive"], dossier: [] }
];

let activeClientId = null;
let chartInstance = null;

function init() {
    const grid = document.getElementById('clientGrid');
    grid.innerHTML = '';
    clientDatabase.forEach(c => {
        const card = document.createElement('div');
        card.className = 'client-card glass';
        card.innerHTML = `<i data-lucide="${c.icon}"></i><h3>${c.name}</h3><small style="color:var(--primary)">${c.tag}</small>`;
        card.onclick = () => showDetail(c.id);
        grid.appendChild(card);
    });
    lucide.createIcons();
}

function showDetail(id) {
    activeClientId = id;
    const c = clientDatabase.find(x => x.id === id);
    document.getElementById('home-view').classList.add('hidden');
    document.getElementById('detail-view').classList.remove('hidden');

    document.getElementById('anagrafica-container').innerHTML = `
        <h1 style="color:var(--primary); margin:0; font-size:2.5rem;">${c.name}</h1>
        <p style="color:#666; margin-bottom:15px;">${c.sede} | ${c.pec}</p>
        <div style="display:flex; gap:30px; font-size:0.8rem;">
            <div>PRESIDENTE: <strong>${c.cda.pres}</strong></div>
            <div>AD: <strong>${c.cda.ad}</strong></div>
            <div>REFERENTE AGENCY: <strong>${c.referente}</strong></div>
        </div>
    `;

    document.getElementById('metrics-grid').innerHTML = `
        <div class="glass-sub"><small>REVENUE</small><br><strong>${c.revenue}</strong></div>
        <div class="glass-sub"><small>ROAS</small><br><strong>${c.roas}</strong></div>
        <div class="glass-sub"><small>CAC</small><br><strong>${c.cac}</strong></div>
        <div class="glass-sub"><small>CHURN</small><br><strong>${c.churn}</strong></div>
        <div class="glass-sub" style="grid-column: span 2;"><small>STRUTTURA</small><br>IMP: ${c.struttura.imp} / OPE: ${c.struttura.ope}</div>
    `;

    document.getElementById('vision-target-box').innerHTML = `
        <h4 class="label-primary">STRATEGIC VISION & VALORI</h4>
        <p style="font-size:1.1rem; line-height:1.6;">${c.valori.join(" • ")}</p>
        <h4 class="label-primary" style="margin-top:30px;">TARGET AUDIENCE</h4>
        <p style="font-size:1rem;">${c.target.join(", ")}</p>
    `;

    document.getElementById('scan-placeholder').style.display = 'block';
    document.getElementById('match-results-container').innerHTML = '';
    
    renderChart(c.roas);
    lucide.createIcons();
}

function runStrategicMatch() {
    const main = clientDatabase.find(x => x.id === activeClientId);
    const laser = document.getElementById('local-laser');
    const placeholder = document.getElementById('scan-placeholder');
    const resultsContainer = document.getElementById('match-results-container');

    placeholder.style.display = 'none';
    laser.style.display = 'block';

    setTimeout(() => {
        laser.style.display = 'none';
        clientDatabase.forEach(other => {
            if (main.id === other.id) return;
            const commonValues = main.valori.filter(v => other.valori.includes(v));
            const commonTarget = main.target.filter(t => other.target.includes(t));
            
            if (commonValues.length > 0 || commonTarget.length > 0) {
                let strategy = determineStrategy(main, other, commonValues, commonTarget);
                resultsContainer.innerHTML += `
                    <div class="match-item">
                        <div style="display:flex; justify-content:space-between; align-items:center;">
                            <strong>${other.name}</strong>
                            <span class="format-tag">${strategy.type}</span>
                        </div>
                        <div style="font-size:0.75rem; margin-top:5px; color:var(--primary);">Logica: Affinità su ${commonValues[0] || commonTarget[0]}</div>
                        <div class="synergy-how"><strong>PIANO D'AZIONE:</strong> ${strategy.how}</div>
                    </div>`;
            }
        });
    }, 1800);
}

function determineStrategy(m, o, values, targets) {
    if (m.tag.includes("BIG") && o.tag.includes("BIG") && targets.length > 0) {
        return { type: "CO-BRANDING", how: `Sviluppo di una linea esclusiva 'Limited Edition'. Fusione dei loghi per posizionamento Premium sui rispettivi database clienti.` };
    }
    if (m.tag.includes("SMALL") && o.tag.includes("BIG")) {
        return { type: "SPONSORSHIP", how: `${m.name} diventa 'Technical Partner' per ${o.name}. Legittimazione del brand tramite l'authority del partner leader.` };
    }
    if (values.length >= 2) {
        return { type: "EVENTO INTEGRATO", how: `Talk/Workshop esperienziale basato sul valore della '${values[0]}'. Networking di alto livello con invito incrociato dei top clienti.` };
    }
    return { type: "PARTNERSHIP", how: `Accordo di cross-selling. Vantaggi esclusivi incrociati per abbattere il costo di acquisizione (CAC) e aumentare il Life Time Value.` };
}

function renderChart(val) {
    const ctx = document.getElementById('financialChart').getContext('2d');
    if (chartInstance) chartInstance.destroy();
    chartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Q1', 'Q2', 'Q3', 'Q4'],
            datasets: [{ data: [val*0.8, val*0.9, val*1.1, val], borderColor: '#00d2ff', backgroundColor: 'rgba(0, 210, 255, 0.05)', fill: true, tension: 0.4 }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { y: { display: false }, x: { grid: { display: false } } } }
    });
}

function triggerGlobalScan() {
    const laser = document.getElementById('laser-scanner');
    laser.style.display = 'block';
    laser.style.animation = 'scanGlobal 2.5s linear infinite';
    setTimeout(() => { laser.style.display = 'none'; alert("Intelligence 2emme sincronizzata. 25 Dossier pronti."); }, 2500);
}

function closeDetail() {
    document.getElementById('detail-view').classList.add('hidden');
    document.getElementById('home-view').classList.remove('hidden');
}

window.onload = init;