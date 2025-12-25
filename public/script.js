const drivers = [
    { pos: 1, first: "Max", last: "VERSTAPPEN", team: "Red Bull" },
    { pos: 2, first: "Lando", last: "NORRIS", team: "McLaren" },
    { pos: 3, first: "Charles", last: "LECLERC", team: "Ferrari" },
    { pos: 4, first: "Oscar", last: "PIASTRI", team: "McLaren" },
    { pos: 5, first: "Carlos", last: "SAINZ", team: "Ferrari" },
    { pos: 6, first: "Lewis", last: "HAMILTON", team: "Mercedes" },
    { pos: 7, first: "George", last: "RUSSELL", team: "Mercedes" },
    { pos: 8, first: "Sergio", last: "PEREZ", team: "Red Bull" },
    { pos: 9, first: "Fernando", last: "ALONSO", team: "Aston Martin" },
    { pos: 10, first: "Nico", last: "HULKENBERG", team: "Haas" },
    { pos: 11, first: "Lance", last: "STROLL", team: "Aston Martin" },
    { pos: 12, first: "Alex", last: "ALBON", team: "Williams" },
];

const leftCol = document.getElementById('col-left');
const rightCol = document.getElementById('col-right');

drivers.forEach(d => {
    const card = `
        <div class="driver-card">
            <div class="pos">${d.pos}</div>
            <div class="name-container">
                <span class="first-name">${d.first}</span>
                <span class="last-name">${d.last}</span>
            </div>
            <div class="team-text pe-4 small opacity-50">${d.team}</div>
        </div>
    `;
    if(d.pos <= 10) leftCol.innerHTML += card;
    else rightCol.innerHTML += card;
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