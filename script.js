!function () {
    var turn = false, moves = 0, gameOver = false;

    document.getElementById("restart").addEventListener("click", reset);

    function reset() {
        var i, tile;
        turn = false;
        moves = 0;
        gameOver = false;
        document.getElementById("mainWrapper").innerHTML = "";
        document.querySelector("#result-message").style.display = "none";
        for (i = 1; i <= 9; i++) {
            tile = document.createElement("div");
            tile.className = "tiles";
            tile.innerText = i;
            tile.addEventListener("click", function () {
                if (this.classList.contains("checked") || gameOver) return;
                play(this);
            });
            document.getElementById("mainWrapper").appendChild(tile);
        }
    }

    function play(tile) {
        if (turn) {
            tile.className += " red checked";
            tile.innerText = "O";
        } else {
            tile.className += " green checked";
            tile.innerText = "X";
        }
        moves++;
        turn = !turn;
        check();
    }

    function check() {
        var t = document.getElementById("mainWrapper").getElementsByClassName("tiles");
        if (
            win(t[0], t[1], t[2]) || win(t[3], t[4], t[5]) || win(t[6], t[7], t[8]) ||
            win(t[0], t[3], t[6]) || win(t[1], t[4], t[7]) || win(t[2], t[5], t[8]) ||
            win(t[0], t[4], t[8]) || win(t[6], t[4], t[2])
        ) {
            gameOver = true;
            document.querySelector("#result-message").innerHTML =
                !turn ? "<div class='message success'>Player 1 won.</div>" : "<div class='message success'>Player 2 won.</div>";
            document.querySelector("#result-message").style.display = "inline-block";
        } else if (moves === 9) {
            document.querySelector("#result-message").innerHTML = "<div class='message'>No result.</div>";
            document.querySelector("#result-message").style.display = "inline-block";
        }
    }

    function win(a, b, c) {
        return a.innerText === b.innerText && b.innerText === c.innerText;
    }

    reset();
}();
