const NUM_TILES = 50
const TILE_GAP = 4
const FADE_RATE = 0.98

let numCols
let numRows
let tileSize

class Tile {
    constructor(x, y, el) {
        this.x = x
        this.y = y
        this.el = el
        this.value = 0.5 + Math.sin(x / (numCols / Math.PI)) * Math.sin(y / (numRows / Math.PI))
    }
}

const tiles = []

document.addEventListener("DOMContentLoaded", () => {

    setupBack()
    addTiles()
    console.log(tiles)

    drawTiles()
})


const drawTiles = () => {
    tiles.forEach(tileCol => {
        tileCol.forEach(tile => {
            tile.el.style.opacity = tile.value
            tile.value = tile.value > 0.1 ? tile.value *= FADE_RATE : 0.1
        })
    })

    window.requestAnimationFrame(drawTiles)
}

const setupBack = () => {
    const body = document.getElementsByTagName("body")[0]
    const back = document.createElement("div")

    body.prepend(back)

    back.id = "back"

    back.style.position = "fixed"
    back.style.top = 0
    back.style.left = 0
    back.style.right = 0
    back.style.bottom = 0

    const area = back.getBoundingClientRect()
    const width = area.width
    const height = area.height

    tileSize = width > height ? width / NUM_TILES : height / NUM_TILES
    numCols = Math.ceil(width / tileSize)
    numRows = Math.ceil(height / tileSize)
}

const addTiles = () => {
    for (let col = 0; col < numCols; col++) {
        const colTiles = []

        for (let row = 0; row < numRows; row++) {
            const tileEl = document.createElement("div")

            tileEl.classList.add("tile")

            tileEl.style.position = "absolute"
            tileEl.style.top    = `${(row * tileSize) + (TILE_GAP / 2)}px`
            tileEl.style.left   = `${(col * tileSize) + (TILE_GAP / 2)}px`
            tileEl.style.width  = `${tileSize - TILE_GAP}px`
            tileEl.style.height = `${tileSize - TILE_GAP}px`
            tileEl.style.opacity = 1.0

            back.appendChild(tileEl)

            const tile = new Tile(col, row, tileEl)
            colTiles[row] = tile
        }

        tiles[col] = colTiles
    }
}