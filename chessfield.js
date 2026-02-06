"use strict";

var dragged = null;
var off_x = 0;
var off_y = 0;
var dragging = false;


function handleDrag(e) {   
    if (!dragged) return;
    const y = e.pageY - off_y;
    const x = e.pageX - off_x;
    dragged.style.top = y  + "px";
    dragged.style.left = x + "px";
};


class ChessField extends HTMLElement {
    constructor() {
        super();    
        this.classList.add('chessfield');
        this.template = templates.content.querySelector("#chessfield").content.cloneNode(true);
        this.shadow = this.attachShadow({mode:'open'})
        this.shadow.appendChild(this.template.cloneNode(true));
    }
    setrowcol(row,col) {
        this.dataset.row = row;
        this.dataset.col = col;
    }
    setpiece(piece) {
        const oldpiece = this.shadow.querySelector(".chesspiece");
        if (oldpiece) {
            if (oldpiece.id == piece.id) {
                oldpiece.show();
                return;
            }
        }
        this.shadow.appendChild(piece.cloneNode(true));
        this.piece = piece;
        if (oldpiece) {
            oldpiece.hide();
            oldpiece.remove();
        }
    }
    getpiece() {
        const x  = this.shadow.querySelector(".chesspiece");
        return x ? x: new NoPiece();
    }



    connectedCallback() {
        let x = parseInt(this.dataset.row) + parseInt(this.dataset.col);
        if (x%2 == 0) {
            this.classList.add('even');
        }else{
            this.classList.add('uneven');
        }
        if (this.classList.contains('clickable')) {
            this.addEventListener('click',this.handleClick);
        }
    }

    getrow() { return parseInt(this.dataset.row);}
    getcol() { return parseInt(this.dataset.col);}

    handleClick_(e, dragged) {
        const row = this.getrow();
        const col = this.getcol();

        if (game.state.clicked) {
            game.state.clicked = false;
            game.state.clickedfield.classList.remove('selected')
            for (const move of game.state.pmoves) {
                game.puzzle.fields[move[0]][move[1]].classList.remove('possible') 
            }
            if (! (game.puzzle.board[row][col] instanceof NoPiece) ) {
                if (!dragged) {
                    this.handleClick(e);
                }
                return;
            }

            if (! game.legalmove(row,col)) {
                 return; 
            }
            const prevrow = game.state.clickedfield.getrow();
            const prevcol = game.state.clickedfield.getcol();
            game.puzzle.board[row][col] = game.puzzle.board[prevrow][prevcol];
            game.puzzle.board[prevrow][prevcol] = new NoPiece();
            game.update();
        } else {
            if (game.puzzle.board[row][col] instanceof NoPiece) { return; };
            game.puzzle.fields[row][col].classList.add('selected');
            const pmoves = game.puzzle.board[row][col].allowedmoves(row,col);
            for (const move of pmoves) {
                game.puzzle.fields[move[0]][move[1]].classList.add('possible') 
            }
            game.state.pmoves = pmoves;
            game.state.clickedfield = game.puzzle.fields[row][col];
            game.state.clicked = true;
        }   
    }
    handleClick(e) {
        this.handleClick_(e, false);
        game.puzzle.renderboard();
    }
    makeDraggable() {
        this.classList.add('draggable');
        this.setAttribute('draggable', 'true');
        this.addEventListener('pointerdown', this.handleDragStart);
        document.addEventListener('pointerup', this.handleDragEnd);
        document.addEventListener('pointerleave', this.handleDragEnd);


    }
    handleDragStart(e) {
        console.log("dragstart")
        const y = e.target.getBoundingClientRect().top + window.scrollY;
        const x = e.target.getBoundingClientRect().left + window.scrollX;
        off_x = e.pageX - x
        off_y = e.pageY - y;
 
        if (dragged) {
            dragged.remove();
            dragged = null;
        }
        dragged = e.target.shadow.querySelector(".chesspiece").getimg();
        if (!dragged) return;
        dragged.style.width = getComputedStyle(e.target).width;
        dragged.style.height = getComputedStyle(e.target).height;
        dragged.style.position = "absolute";
        dragged.style.top = y + "px";
        dragged.style.left = x + "px";
        document.body.appendChild(dragged);
        this.handleClick(e);
        e.target.shadow.querySelector(".chesspiece").hide();
        dragging = true;
        document.addEventListener('pointermove', handleDrag);

        e.preventDefault();
    };

    handleDragEnd(e) {
        console.log("dragend")
        document.removeEventListener('pointermove', handleDrag);
        if (!dragging) return;
        const y = e.clientY;
        const x = e.clientX;
        const elements = game.puzzle.shadow.elementsFromPoint(x,y).filter(value => value instanceof ChessField);
        if (elements.length == 0) {
            if (dragged ) {
                dragged.remove();
                dragged = null;
            }
            game.puzzle.renderboard();
            return;
        }

        if (dragged) {
            dragged.remove();
            dragged = null;
        }
        const field = elements[0];
        if(field.getrow() == game.state.clickedfield.getrow() && field.getcol() == game.state.clickedfield.getcol()) {
            game.puzzle.renderboard();
            return
        }
        dragging = false;

        field.handleClick_(e, true);
        game.puzzle.renderboard();
    };

    move_to(other_field) {
        //get the location of this field, and make it absolute
        const rect = this.getBoundingClientRect();
        const y = this.offsetTop;
        const x = this.offsetLeft;
        const y_to = other_field.offsetTop;
        const x_to = other_field.offsetLeft;
        
        const animation = document.createElement('div');
        animation.classList = this.classList;

        
        game.puzzle.shadow.appendChild(animation);
        this.classList.add('transparent');
        animation.style.width = window.getComputedStyle(this).width;
        animation.style.height = window.getComputedStyle(this).height;
        animation.style.position = "absolute";
        animation.style.top = y + "px";
        animation.style.left = x + "px";
        animation.appendChild(this.shadow.querySelector(".chesspiece").cloneNode(true));
   
        const translate = [ {transform: `translate(${x_to-x}px, ${y_to-y}px)`}];
        const timing = {duration: 300, iterations: 1, fill: 'both'};
      
        const animation2 = animation.animate(translate, timing);
        animation2.addEventListener('finish', () => {
            this.classList.remove('transparent');
            animation.remove();
        });
    }

}


