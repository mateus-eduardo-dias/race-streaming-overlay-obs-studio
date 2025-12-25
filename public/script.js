const drivers = [
    { pos: 1, first: "Max", last: "VERSTAPPEN", team: "Red Bull", teamColor: "#0000ff"},
    { pos: 2, first: "Lando", last: "NORRIS", team: "McLaren", teamColor: "#ff5500"},
    { pos: 3, first: "Charles", last: "LECLERC", team: "Ferrari", teamColor: "#ff0000"},
    { pos: 4, first: "Oscar", last: "PIASTRI", team: "McLaren", teamColor: "#ff5500"},
    { pos: 5, first: "Carlos", last: "SAINZ", team: "Ferrari", teamColor: "#ff0000"},
    { pos: 6, first: "Lewis", last: "HAMILTON", team: "Mercedes", teamColor: "#444444"},
    { pos: 7, first: "George", last: "RUSSELL", team: "Mercedes", teamColor: "#444444"},
    { pos: 8, first: "Sergio", last: "PEREZ", team: "Red Bull", teamColor: "#0000ff"},
    { pos: 9, first: "Fernando", last: "ALONSO", team: "Aston Martin", teamColor: "#004400"},
    { pos: 10, first: "Nico", last: "HULKENBERG", team: "Haas", teamColor: "#ffffff"},
    { pos: 11, first: "Lance", last: "STROLL", team: "Aston Martin", teamColor: "#004400"},
    { pos: 12, first: "Alex", last: "ALBON", team: "Williams", teamColor: "#0066ff"},
];
// drivers.sort((a,b) => a.pos - b.pos)
const n_drivers = drivers.length
const n_columns = Math.ceil(n_drivers/10)
for (let i = 0; i < n_columns; i++) {
    const column = document.createElement('div')
    column.classList.add('col')
    column.id = `grid-col-${i}`
    document.getElementById('grid-row').append(column)
}

drivers.forEach(d => {
    const card = `
        <div class="driver-card" id="driver-${d.pos}">
            <div class="pos">${d.pos}</div>
            <div class="name-container">
                <span class="first-name">${d.first}</span>
                <span class="last-name">${d.last}</span>
            </div>
            <div class="team-text align-self-end">${d.team}</div>
        </div>
    `;
    const gridDef = `grid-col-${d.pos % 10 == 0 ? Math.floor(d.pos / 10) - 1 : Math.floor(d.pos / 10)}`
    document.getElementById(gridDef).innerHTML += card;
    document.getElementById(`driver-${d.pos}`).style.borderLeftColor = d.teamColor
});

// 2. GSAP Animation Timeline
const tl = gsap.timeline({ paused:true, delay: 0.5 });

tl.to("#header", { opacity: 1, x: 20, duration: 0.6 })
    .to(".driver-card", { 
    opacity: 1, 
    x: 0, 
    duration: 0.4, 
    stagger: {
        amount: 5,
        from: 'end'
    },
    ease: "power2.out" 
    }, "-=0.3");

const obs = new OBSWebSocket();

async function connectOBS() {
    try {
        await obs.connect(WEBSOCKETINFO.url, WEBSOCKETINFO.password)
        console.log('Connected')
    } catch (err) {
        console.log(err)
    }
}

obs.on('CurrentProgramSceneChanged', (data) => {
    if (data.sceneName == 'F1') tl.restart()
    else {tl.restart(); tl.pause()}
})

connectOBS()