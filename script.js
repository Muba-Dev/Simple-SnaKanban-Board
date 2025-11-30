const cards = document.querySelectorAll(".card");
const lists = document.querySelectorAll(".list");

// Add drag events to cards
cards.forEach(card => {
    card.addEventListener("dragstart", dragStart);
    card.addEventListener("dragend", dragEnd);
});

// Add drag events to lists
lists.forEach(list => {
    list.addEventListener("dragover", dragOver);
    list.addEventListener("dragenter", dragEnter);
    list.addEventListener("dragleave", dragLeave);
    list.addEventListener("drop", dragDrop);
});

// When dragging starts
function dragStart(e) {
    e.dataTransfer.setData("text/plain", this.id);
    setTimeout(() => this.classList.add("hide"), 0);
}

// When dragging ends
function dragEnd() {
    this.classList.remove("hide");
}

// When card enters a list area
function dragEnter(e) {
    e.preventDefault();
    this.classList.add("over");
}

// Must have this for dropping to work
function dragOver(e) {
    e.preventDefault();
}

// When card leaves a list area
function dragLeave() {
    this.classList.remove("over");
}

// When card is dropped into a list
function dragDrop(e) {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain");
    const card = document.getElementById(id);

    if (card) {
        this.appendChild(card);
    }

    this.classList.remove("over");
}
