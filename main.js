"use strict";
var templates = document.createElement( 'template' );

async function fetchResources() {
    const [template, pieces] = await Promise.all([
        fetch('templates.html').then((response) => response.text()),
    ]) 
    templates.innerHTML = template;
    defineElements();
    game = new Game();
    info = document.querySelector("info-component");
}

function defineElements() {
    customElements.define('chess-king', King);
    customElements.define('chess-queen', Queen);
    customElements.define('chess-rook', Rook);
    customElements.define('chess-knight', Knight);
    customElements.define('chess-bisshop', Bisshop);
    customElements.define('chess-nopiece', NoPiece);
    customElements.define('chess-field', ChessField);
    customElements.define('bottom-turnclock', BottomTurnClock);
    customElements.define('bottom-turnanticlock', BottomTurnAntiClock);
    customElements.define('bottom-flip', BottomFlip);
    customElements.define('bottom-bar', BottomBar);
    customElements.define('bottom-flop',BottomFlop)
    customElements.define('chess-board', ChessBoard);
    customElements.define('chess-boardeditable', ChessBoardEditable);
    customElements.define('info-component', Info);
}

// Load everything in order, but JS style
fetchResources();
