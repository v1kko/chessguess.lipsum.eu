"use strict";

class Info extends HTMLElement {
    constructor() {
        super();
        this.shadow = this.attachShadow({ mode: 'open' });      
        this.moves = 0;
    }

    connectedCallback() {
        const style = templates.content.querySelector("#info").content.cloneNode(true);
        this.shadow.replaceChildren(style); 
    }

    update() {
        this.moves = game.state.moves;
        this.shadow.querySelector("#moves").innerText = `Moves: ${this.moves}`;
    }
}

let info = undefined;