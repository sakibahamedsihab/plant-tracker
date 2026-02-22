let thrivingList = [];
let strugglingList = [];

let totalEl = document.getElementById("total");
let thrivingEl = document.getElementById("thriving");
let strugglingEl = document.getElementById("struggling");

const allCardEl = document.getElementById("all-cards");
const cards = allCardEl.querySelectorAll(".info-card");

let currentFilter = 'All';

function calculateCount() {
  totalEl.textContent = allCardEl.children.length;
  thrivingEl.textContent = thrivingList.length;
  strugglingEl.textContent = strugglingList.length;
}
calculateCount();

function applyFilter(filter) {
  const currentCards = document.querySelectorAll('.info-card');
  currentCards.forEach((card) => {
    const cardType = card.getAttribute('data-type');

    if(filter === 'All' || filter === cardType) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  })
}

const allNavBtns = document.querySelectorAll("#all-nav-btns button");
console.log(allNavBtns);

allNavBtns.forEach((navBtn) => {
  navBtn.addEventListener("click", function () {
    allNavBtns.forEach((btn) => {
      btn.classList.remove("text-white", "bg-blue-800");
    });
    navBtn.classList.add("bg-blue-800", "text-white");
    currentFilter = navBtn.textContent.trim();
    applyFilter(currentFilter);
  });
});


cards.forEach((card) => {
  const thriveBtn = card.querySelector("#thrive-btn");
  const struggleBtn = card.querySelector("#struggle-btn");
  const deleteBtn = card.querySelector('#delete-btn')

  deleteBtn.addEventListener('click', function() {
    card.remove();
    calculateCount();
  })

  const plantName = card.querySelector(".plant-name").textContent;
  const latinName = card.querySelector(".latin-name").textContent;
  const light = card.querySelector(".light").textContent;
  const water = card.querySelector(".water").textContent;
  const stats = card.querySelector('.stats').textContent;
  const note = card.querySelector(".note").textContent;

  const obj = {
    plantName,
    latinName,
    light,
    water,
    stats,
    note,
  };

  thriveBtn.addEventListener("click", function () {
    
      card.querySelector('.stats').classList.remove('border-pink-400', 'text-pink-400');
        card.querySelector('.stats').classList.add('border-green-400', 'text-green-400')
        card.querySelector('.stats').textContent = 'Thriving'
        card.setAttribute('data-type', 'Thriving');
      thrivingList.push(obj);
    
      applyFilter(currentFilter)
      calculateCount();
  });

  struggleBtn.addEventListener('click', function() {
    
      card.querySelector('.stats').classList.remove('border-green-400', 'text-green-400')
      card.querySelector('.stats').classList.add('border-pink-400', 'text-pink-400');
      card.querySelector('.stats').textContent = 'Strugling';
      card.setAttribute('data-type', 'Struggling');
      strugglingList.push(obj);
    
      applyFilter(currentFilter)
      calculateCount()
  })
});
