let tempo = 300
let metod = 0   // 0 = MakeCodes musikblock, 1 = manuell pin-styrning

let C = 523
let D = 587
let E = 659
let F = 698
let G = 784

let noter = [
    E, E, E, E, E, E, E, G, C, D, E,
    F, F, F, F, F, E, E, E, E, E, D, D, E, D, G,
    E, E, E, E, E, E, E, G, C, D, E,
    F, F, F, F, F, E, E, E, E, G, G, F, D, C
]

let langd = [
    1, 1, 2, 1, 1, 2, 1, 1, 1.5, 0.5, 4,
    1, 1, 1.5, 0.5, 1, 1, 1, 0.5, 0.5, 1, 1, 1, 1, 2, 2,
    1, 1, 2, 1, 1, 2, 1, 1, 1.5, 0.5, 4,
    1, 1, 1.5, 0.5, 1, 1, 1, 0.5, 0.5, 1, 1, 1, 1, 4
]

function ton(frekvens: number, ms: number) {
    if (metod == 0) {
        music.playTone(frekvens, ms)
    } else {
        let halv = 500000 / frekvens
        let cykler = frekvens * ms / 1000
        for (let i = 0; i < cykler; i++) {
            pins.digitalWritePin(DigitalPin.P0, 1)
            control.waitMicros(halv)
            pins.digitalWritePin(DigitalPin.P0, 0)
            control.waitMicros(halv)
        }
    }
}

function jingle() {
    for (let i = 0; i < noter.length; i++) {
        let ms = langd[i] * tempo
        led.plotBarGraph(noter[i] - 500, 300)
        ton(noter[i], ms * 0.85)
        basic.pause(ms * 0.15)
    }
    basic.clearScreen()
}

input.onButtonPressed(Button.A, function () {
    jingle()
})

input.onButtonPressed(Button.B, function () {
    metod = 1 - metod
    basic.showNumber(metod + 1)
    ton(440, 300)
    basic.clearScreen()
})

basic.showIcon(IconNames.Heart)
ton(440, 300)
basic.pause(500)
basic.clearScreen()