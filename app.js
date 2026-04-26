class Flashcard {
    constructor(question, answer, category, isFlipped = false){
        this.question = question;
        this.answer = answer;
        this.category = category;
        this.isFlipped = isFlipped;
    }

    toggleFlip(){
        this.isFlipped = !this.isFlipped;
    }
}
const savedData = JSON.parse(localStorage.getItem("myCards")) || [];
export let deck = savedData.map(item => new Flashcard(item.question, item.answer, item.category, item.isFlipped));

const container = document.getElementById("card-container");
const addBtn = document.getElementById("add-card");
const filterSelect = document.getElementById("category-filter");

function renderDeck(){
    container.innerHTML = "";
    const currentFilter = filterSelect.value;
   const filteredDeck = currentFilter === "All" 
        ? deck 
        : deck.filter(card => card.category === currentFilter);

    filteredDeck.forEach((card, index) => {
        const cardElement = document.createElement("div");
        cardElement.classList.add("flashcard");

        cardElement.innerHTML = `
            <div class="card-content">${card.isFlipped ? card.answer : card.question}</div>
            <span class="category-tag">${card.category || 'General'}</span>
            <button class="delete-btn" data-index="${index}">X</button>
        `;

        cardElement.addEventListener("click", (e) => {
            if (e.target.classList.contains('delete-btn')) return;
            card.toggleFlip();
            updateStorage();
            renderDeck();
        });
        container.appendChild(cardElement);
    });

    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const idx = e.target.getAttribute('data-index');
            deleteItem(idx);
        });
    });
    updateFilterOptions(); 
}

function deleteItem(index) {
  deck.splice(index, 1);
  updateStorage();
  updateFilterOptions();
  renderDeck();
}

addBtn.addEventListener("click", ()=>{
    const q = document.getElementById("question-input").value;
    const a = document.getElementById("answer-input").value;
    const c = document.getElementById("category-input").value;

    if(q && a){
        const newCard = new Flashcard(q, a, c);

        deck.push(newCard);
        updateStorage();
        updateFilterOptions();
        renderDeck();

        document.getElementById("question-input").value = "";
        document.getElementById("answer-input").value = "";
        document.getElementById("category-input").value = "";
    }
})

function updateFilterOptions() {
    const currentSelection = filterSelect.value; // Remember what was picked
    const categories = ["All", ...new Set(deck.map(card => card.category))];

    filterSelect.innerHTML = categories.map(cat => 
        `<option value="${cat}" ${cat === currentSelection ? 'selected' : ''}>${cat}</option>`
    ).join("");
}

export const updateStorage = () =>{
    localStorage.setItem("myCards", JSON.stringify(deck));
}

filterSelect.addEventListener("change", renderDeck);


updateFilterOptions();
renderDeck();