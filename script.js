let boxes = document.querySelectorAll(".box");
let show = document.querySelector("h3");
let btn = document.querySelector(".reset");
let moves = 0;
const winPattern = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let turn0 = false;

boxes.forEach((value) => {
  value.addEventListener("click", () => {
    if (turn0 == true) {
      value.innerText = "O";
      turn0 = false;
    } else {
      value.innerText = "X";
      turn0 = true;
    }
    value.disabled = true;
    moves++;

    checkWinner();
  });
});

let checkWinner = () => {
  for (pattern of winPattern) {
    pos1val = boxes[pattern[0]].innerText;
    pos2val = boxes[pattern[1]].innerText;
    pos3val = boxes[pattern[2]].innerText;

    if (pos1val != "" && pos2val != "" && pos3val != "") {
      if (pos1val == pos2val && pos1val == pos3val) {
        show.innerText = `Winner ${pos1val}`;
        disableAll();
        return;
      }
    }
  }
  if (moves == 9) {
    show.innerText = `Its draw!`;
  }
};

let disableAll = () => {
  boxes.forEach((value) => {
    value.disabled = true;
  });
};

let restart = () => {
  boxes.forEach((value) => {
    value.disabled = false;
    value.innerText = ``;
    show.innerText = ``;
  });
};

btn.addEventListener("click", restart);
