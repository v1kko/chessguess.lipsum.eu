"use strict";


// Create a class for the element
class ChessPiece extends HTMLElement {

    constructor() {
        super();
        this.classList.add("chesspiece");
        this.shadow = this.attachShadow({ mode: 'open' });
    }
    equals(other) {
        return this.id == other.id;
    }
    hide() {
        this.style.display = 'none';
    }
    show() {
        this.style.display = 'flex';
    }
    connectedCallback() {
        if (this.id == "nopiece") { return };
        const img = templates.content.querySelector("#"+this.id).content.cloneNode(true);
        const style = templates.content.querySelector("#chesspiece").content.cloneNode(true);
        style.appendChild(img);
        this.shadow.replaceChildren(style.cloneNode(true));
    }
    possiblemoves(row,col) {return []}
    inbetween(startrow,startcol, row,col) {return []}
    allowedmoves(row,col){
        const pmoves = this.possiblemoves(row, col);
        const moves = []
        for (const move of pmoves) {
            const ib = this.inbetween(row,col, move[0],move[1]);
            let blocked = false;
            for (const field of ib) {
                if (!(game.puzzle.board[field[0]][field[1]] instanceof NoPiece)) blocked = true
            }
            if (blocked) continue;
            if (game.puzzle.board[move[0]][move[1]] instanceof NoPiece) moves.push(move)
        }
        return moves;
    }
    getimg() {
        const x = this.shadow.querySelector(".chessimg")
        return x ? x.cloneNode(true) : null;
    }
}  

class King extends ChessPiece { 
    id = "king";
    possiblemoves(row,col){
        const ret = []
        for (let i = Math.max(0,row-1);i<=Math.min(2,row+1); i++) {
            for (let j = Math.max(0,col-1);j<=Math.min(2,col+1); j++) {
                if (!((i == row) && (j == col))) {
                    ret.push([i,j]);
                }
            }
        }
        return ret;
    }
    allowedmoves(row,col){
        const pmoves = this.possiblemoves(row, col);
        const moves = []
        for (const move of pmoves) {
            if (game.puzzle.board[move[0]][move[1]] instanceof NoPiece) moves.push(move)
        }
        return moves;
    }
}
class Queen extends ChessPiece { 
    id = "queen";
    possiblemoves(row,col){
        const ret = []
        for (let i = 0;i<=2; i++) {
            for (let j = 0;j<=2; j++) {
                if (((i == row) && (j == col))) continue;
                if ((i==row) || (j==col)) {
                    ret.push([i,j]);
                    continue;
                }
                if (Math.abs(i-row) == Math.abs(j-col)) {
                    ret.push([i,j]);                    
                }
            }
        }
        return ret;
    }
    inbetween(startrow, startcol, row, col) {
        if (Math.abs(startrow-row) == 2 && startcol == col) return [[1, startcol]]
        if (Math.abs(startcol-col) == 2 && startrow == row) return [[startrow, 1]]
        if (Math.abs(startrow-row) == 2 && Math.abs(startcol-col) == 2) return [[1, 1]]
        return [];
    }
}
class Rook extends ChessPiece {
    id = "rook";
    possiblemoves(row,col) {
        const ret = []
        for (let i = 0;i<=2; i++) {
            if (i != row) ret.push([i,col]);
            if (i != col) ret.push([row,i]);
        }
        return ret
    }
    inbetween(startrow, startcol, row, col) {
        if (Math.abs(startrow-row) == 2) return [[1, startcol]]
        if (Math.abs(startcol-col) == 2) return [[startrow, 1]]
        return [];
    }
}
class Knight extends ChessPiece {
    id = "knight";
    static legalfields() {
        return [[0,0],[0,1],[0,2],[1,0],[1,2],[2,0],[2,1],[2,2]];
    }
    possiblemoves(row,col) {
        const fields = Knight.legalfields();
        const ret = []
        fields.forEach(([i,j]) => {
                if (Math.abs(i-row) == 2 && Math.abs(j-col) == 1 ) {
                    ret.push([i,j])
                } else if (Math.abs(i-row) == 1 && Math.abs(j-col) == 2 ) {
                    ret.push([i,j])
                }    
        })
        return ret;
    }
}
class Bisshop extends ChessPiece { 
    id = "bisshop";
    static legalfields() {
        return [[0,0],[0,2],[1,1],[2,0],[2,2]];
    }
    possiblemoves(row,col) {
        const fields = Bisshop.legalfields();
        const ret = []
        fields.forEach(([i,j]) => {
                if (Math.abs(i-row) == Math.abs(j-col)) {
                    ret.push([i,j])
                }
        })
        return ret;
    }
    inbetween(startrow, startcol, row, col) {
        if (Math.abs(startrow-row) == 2) return [[1, 1]]
        return [];
    }
}
class NoPiece extends ChessPiece { 
    id = "nopiece"
}