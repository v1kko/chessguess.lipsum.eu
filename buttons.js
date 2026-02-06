"use strict"

class BottomButton extends HTMLElement {
    constructor() {
        super();
        this.shadow = this.attachShadow({ mode: 'open' });
        const style = templates.content.querySelector("#bottombutton").content.cloneNode(true);
        this.shadow.replaceChildren(style);
        this.img = this.shadow.querySelector('#buttonimg');
        this.button = this.shadow.querySelector('.bottombutton');
        //handle click event
        this.img.addEventListener('click', this.handleClick);   
        this.style.display = 'flex';
        this.style.flexShrink = '1';
        this.style.width = '11dvh'
    }

    fix_highlighting() {
        if (game.state.clickedfield) {
            game.state.clickedfield.classList.remove('selected')
        }
        if (game.state.pmoves){
            for (const move of game.state.pmoves) {
                game.puzzle.fields[move[0]][move[1]].classList.remove('possible') 
            }
            game.state.pmoves = undefined;
        }
        game.state.clicked = false;
    }
}

class BottomFlip extends BottomButton {
    constructor() {
        super();
    }
    connectedCallback() { 
        this.img.src = "images/switch-arrow-button.svg";
        this.img.alt = "Flip board";
    }

    handleClick(e) {
        super.fix_highlighting();        
        const board = game.puzzle;
        for (let i = 0; i < 3; i++) {

            board.fields[i][0].move_to(board.fields[i][2]);
            board.fields[i][2].move_to(board.fields[i][0]);

            const tmp = board.board[i][0];
            board.board[i][0] = board.board[i][2];
            board.board[i][2] = tmp;
        }
        game.update();
    }
}

class BottomFlop extends BottomButton {
    connectedCallback() { 
        this.img.src = "images/switch-arrow-button.svg";
        this.img.alt = "Flop board";
        this.img.style.transform = "rotate(90deg)";
    }

    handleClick(e) {
        super.fix_highlighting();        
        const board = game.puzzle;
        for (let i = 0; i < 3; i++) {

            board.fields[0][i].move_to(board.fields[2][i]);
            board.fields[2][i].move_to(board.fields[0][i]);

            const tmp = board.board[0][i];
            board.board[0][i] = board.board[2][i];
            board.board[2][i] = tmp;
        }
        game.update();
    }
}

class BottomTurnClock extends BottomButton {
    connectedCallback() { 
        this.img.src = "images/turn.svg";
        this.img.alt = "Turn board clockwise";
        this.img.style.transform = "rotate(270deg)";
        this.button.style.justifyContent = "right";
    }

    handleClick(e) {
        super.fix_highlighting();        
        const board = game.puzzle;

        board.fields[2][0].move_to(board.fields[0][0]);
        board.fields[0][0].move_to(board.fields[0][2]);
        board.fields[0][2].move_to(board.fields[2][2]);
        board.fields[2][2].move_to(board.fields[2][0]);
        board.fields[1][0].move_to(board.fields[0][1]);
        board.fields[0][1].move_to(board.fields[1][2]);
        board.fields[1][2].move_to(board.fields[2][1]);
        board.fields[2][1].move_to(board.fields[1][0]);
        board.fields[1][0].move_to(board.fields[0][1]);

        let tmp = board.board[0][0];
        board.board[0][0] = board.board[2][0]; 
        board.board[2][0] = board.board[2][2];
        board.board[2][2] = board.board[0][2];
        board.board[0][2] = tmp;
        tmp = board.board[0][1];
        board.board[0][1] = board.board[1][0];
        board.board[1][0] = board.board[2][1];
        board.board[2][1] = board.board[1][2];
        board.board[1][2] = tmp; 
        game.update();
    }
}

class BottomTurnAntiClock extends BottomButton {
    connectedCallback() { 
        this.img.src = "images/turn.svg";
        this.img.alt = "Turn board anticlockwise";
        this.img.style.transform = "rotate(90deg) scaleX(-1)";
        this.button.style.justifyContent = "left";

    }

    handleClick(e) {
        super.fix_highlighting();        
        const board = game.puzzle;
        
        board.fields[0][0].move_to(board.fields[2][0]);
        board.fields[0][2].move_to(board.fields[0][0]);
        board.fields[2][2].move_to(board.fields[0][2]);
        board.fields[2][0].move_to(board.fields[2][2]);
        board.fields[0][1].move_to(board.fields[1][0]);
        board.fields[1][2].move_to(board.fields[0][1]);
        board.fields[2][1].move_to(board.fields[1][2]);
        board.fields[1][0].move_to(board.fields[2][1]);
        board.fields[0][1].move_to(board.fields[1][0]);

        let tmp = board.board[0][0];
        board.board[0][0] = board.board[0][2];
        board.board[0][2] = board.board[2][2];
        board.board[2][2] = board.board[2][0];
        board.board[2][0] = tmp;
        tmp = board.board[0][1];
        board.board[0][1] = board.board[1][2];
        board.board[1][2] = board.board[2][1];
        board.board[2][1] = board.board[1][0];
        board.board[1][0] = tmp;
        game.update();
    }
}

class BottomBar extends HTMLElement {
    constructor() {
        super();
        }
    connectedCallback() {
        this.shadow = this.attachShadow({ mode: 'open' });
        const style = templates.content.querySelector("#bottombar").content.cloneNode(true);        
        this.shadow.replaceChildren(style);
    }
}