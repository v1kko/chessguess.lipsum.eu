"use strict";

class Game {
    constructor() {
        this.state = { 
            clicked : false,
            clickedfield : undefined,
            pmoves : undefined,
            moves : 0,
        } ;
        this.goal = document.querySelector("chess-board");
        this.puzzle = document.querySelector("chess-boardeditable");
        this.goal.randomize();
        this.goal.renderboard();
        this.puzzle.randomize();
        this.puzzle.renderboard();
    }
    update() {
        this.puzzle.renderboard();
        this.state.moves += 1;
        info.update();
        this.checkwin();
    }
    legalmove(row,col){
        let ret = false;
        const startrow = this.state.clickedfield.getrow();
        const startcol = this.state.clickedfield.getcol();
        const possiblities = this.puzzle.board[startrow][startcol].possiblemoves(startrow, startcol);
        for (const possibility of possiblities) {
            if (possibility[0] == row && possibility[1] == col) {
                ret = true;
            }
        }
        const inbetween =  this.puzzle.board[startrow][startcol].inbetween(startrow, startcol, row, col)
        for (const [rowi,coli] of inbetween) {
            if (! (this.puzzle.board[rowi][coli] instanceof NoPiece)) ret = false;
        }
        return ret; 
    }
    won() {
        alert(`Congratulations! You won in ${this.state.moves} moves!`);
    }
    checkwin() {
        if (game.puzzle.equals(game.goal)) {
            this.won();
        }
    }
}

let game = undefined;
