const obs = new OBSWebSocket()

const tl = gsap.timeline({paused:true})

tl.to('#box', {x: 200, duration: 3})

window.addEventListener('keydown', (event) => {
    if (event.keyCode == 70) {
        tl.restart()
    }
})

obs.on('CurrentProgramSceneChanged', (data) => {
    if (data.sceneName == 'Browser Overlay') tl.restart()
    else {tl.restart(); tl.pause()}
})

async function connectOBS() {
    try {
        await obs.connect(WEBSOCKETINFO.url, WEBSOCKETINFO.password)
        console.log('connected')
    } catch (err) {
        console.log(err)
    }
}

connectOBS()
