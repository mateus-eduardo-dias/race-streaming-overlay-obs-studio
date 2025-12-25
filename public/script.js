
async function connectOBS(obs) {
    try {
        await obs.connect(WEBSOCKETINFO.url, WEBSOCKETINFO.password)
        console.log('Connected')
    } catch (err) {
        console.log(err)
    }
}

fetch('/api/grid')
.then(res => res.json())
.then(data => {
    console.log(data)
    processData(data)
})

function processData(gridInfo) {
    const drivers = gridInfo.rows
    // drivers.sort((a,b) => a.pos - b.pos)
    const n_drivers = gridInfo.rowCount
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
                    <span class="first-name">${d.firstname}</span>
                    <span class="last-name">${d.lastname}</span>
                </div>
                <div class="team-text align-self-end">${d.team}</div>
            </div>
        `;
        const gridDef = `grid-col-${d.pos % 10 == 0 ? Math.floor(d.pos / 10) - 1 : Math.floor(d.pos / 10)}`
        document.getElementById(gridDef).innerHTML += card;
        //console.log(`Driver ${d.firstname} ${d.lastname} with team ${d.team} is #${d.color.toString(16)}`)
        document.getElementById(`driver-${d.pos}`).style.borderLeftColor = `#${d.color.toString(16).toUpperCase().padStart(6, '0')}`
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

    obs.on('CurrentProgramSceneChanged', (data) => {
        if (data.sceneName == 'F1') tl.restart()
        else {tl.restart(); tl.pause()}
    })

    connectOBS(obs)
}
