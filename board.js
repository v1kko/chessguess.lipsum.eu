"use strict";

class ChessBoard extends HTMLElement { 
    board = []; 
    fields = [];
    chessboard;
    shadow;

    constructor() { 
        //Initialize everything
        super();
        this.style.height = "31dvh";
        this.style.display = "flex";
        //this.style.padding = "0.5dvh";
        this.style.justifyContent = "center";
        this.chessboard = document.createElement('div');
        this.chessboard.classList.add('chessboard');
        for (let i = 0; i < 3; i++) {
            this.board.push([]);
            this.fields.push([])
            const row = document.createElement('div');
            row.classList.add('row');
            this.chessboard.appendChild(row);
            for(let j = 0; j< 3; j++) {
                this.board[i].push(new NoPiece());
                this.fields[i].push(new ChessField());
                this.fields[i][j].setrowcol(i,j);
                this.fields[i][j].setpiece(this.board[i][j]);
                row.appendChild(this.fields[i][j]);
            }
        }
        this.board_container = document.createElement('div')

        this.sideboard_container = document.createElement('div');
        this.sideboard_container.style.height = "100%";
        this.sideboard_container.style.aspectRatio = "1";
        this.sideboard_container.classList.add('boardcontainer');
        this.sidebar = document.createElement('div');
        this.sidebar.classList.add('sidebar');


        this.sideboard_container.appendChild(this.sidebar);

        this.sideboard_container.appendChild(this.chessboard);
        
        //this.board_container.appendChild(this.sideboard_container);
        this.board_container = this.sideboard_container;
    }

    connectedCallback() {
        this.shadow = this.attachShadow({ mode: 'open' });
        const style = templates.content.querySelector("#chessboard").content.cloneNode(true);
        style.appendChild(this.board_container);
        this.shadow.replaceChildren(style); 
    }

    randomize() {
        let random = Math.floor(Math.random() * 8);
        const knightfield = Knight.legalfields()[random];
        let bisshopfield = undefined;
        do{
            random = Math.floor(Math.random() * 5);
            bisshopfield = Bisshop.legalfields()[Math.floor(random)];
        } while (bisshopfield[0] == knightfield[0] && bisshopfield[1] == knightfield[1]);

        this.board[knightfield[0]][knightfield[1]] = new Knight();
        this.board[bisshopfield[0]][bisshopfield[1]] = new Bisshop();
        let pieces = [new King(),new Queen(),new Rook(), new NoPiece(), new NoPiece(), new NoPiece(), new NoPiece()];
        pieces = pieces.map(value => ({ value, sort: Math.random() }))
                       .sort((a, b) => a.sort - b.sort)
                       .map(({ value }) => value);
        let counter = 0;
        for (let i = 0; i < 3; i++) {
            for(let j = 0; j< 3; j++) {
                if (this.board[i][j] instanceof NoPiece) {
                    this.board[i][j] = pieces[counter];
                    counter++;
                }
            }
        }
    }
 
    renderboard(){
        for (let i = 0; i < 3; i++) {
            for(let j = 0; j< 3; j++) {
                this.fields[i][j].setpiece(this.board[i][j]);
            }
        }    
    }

    equals(other) {
        for (let i = 0; i < 3; i++) {
            for(let j = 0; j< 3; j++) {
                if (! this.board[i][j].equals(other.board[i][j])) {
                    return false;
                }
            }
        }
        return true;
    }
}

class ChessBoardEditable extends ChessBoard {
    constructor() {
        super();
    }
    
    renderboard() { 
        for(let i = 0; i< 3; i++) {
            for(let j = 0; j< 3; j++) {
                this.fields[i][j].makeDraggable();
                this.fields[i][j].setpiece(this.board[i][j]);
            }
        }
    }
}
