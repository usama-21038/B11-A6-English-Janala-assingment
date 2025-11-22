
function loadLessions(){
    fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res)=>res.json())
    .then((data)=>displayLessions(data.data))
}
function displayLessions(lessions){
   //get the container
   const btnContainer=document.getElementById("btn-container");
   //loop operation
   for(let less of lessions){
    // create element
    const lessionDiv=document.createElement("div");
    lessionDiv.innerHTML=`<button class="flex btn btn-outline btn-primary font-bold items-center text-center hover:text-white"><img class="bg-white" src="assets/fa-book-open.png" alt="">Lesson-${less.level_no}</button>`;
    // append the element
    btnContainer.append(lessionDiv);
    // add click event to button
    const btn = lessionDiv.querySelector('button');
    btn.addEventListener('click', function() {
      // Remove active from all lesson buttons
      const allBtns = btnContainer.querySelectorAll('button');
      allBtns.forEach(b => b.classList.remove('bg-blue-100', 'text-blue-700'));
      // Add active style to clicked button
      btn.classList.add('bg-blue-100', 'text-blue-700');
      loadCategoryCards(less.level_no);
      hideDiv();
      // Hide default lesson message
      const defaultMsg = document.getElementById('defaultLessonMsg');
      if (defaultMsg) defaultMsg.style.display = 'none';
    });
   }
}


function loadCards(){
  fetch("https://openapi.programming-hero.com/api/level/all")
  .then((res)=>res.json())
    .then((data)=>displayCard(data.data))
}

function displayCard(cards){
  const getCard=document.getElementById("card-container");

   getCard.innerHTML="";

if(cards.length==0)
{
  getCard.innerHTML=`<div class="flex flex-col justify-center items-center bg-gray-100 mx-20 py-10 text-center rounded-md">
        <img class="mx-auto mb-4" src="assets/alert-error.png" alt="">
        <p class="text-gray-500">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
        <h2 class="text-3xl pt-5 font-bold">নেক্সট Lesson এ যান</h2>
    </div>`
  return;
}

  for(let card of cards){
    const cardDiv=document.createElement("div");
    cardDiv.innerHTML=` <div class="card_container m-2 p-2 w-11/12 mx-auto item-center justify-center">
            <div class="card  bg-base-100 card-xl">
  <div class="card-body">
    <h2 class="text-center text-4xl font-bold">${card.word}</h2>
    <p class="text-[#18181B] text-center items-center">Meaning /Pronounciation</p>
    <h2 class="text-2xl text-center items-center text-[#18181B]">"${card.meaning} / ${card.pronunciation}"</h2>
      <div class="flex justify-between mt-5">
        <button class="hover:border border-blue-500 rounded-md"><img class="h-10 w=10 rounded-md" src="assets/information icon.png" alt=""></button>
        <button  class="hover:border border-blue-500 rounded-md"><img class="h-10 w=10 rounded-md" src="assets/audio icon.png" alt=""></button>
    </div>
  </div>
</div>
        </div>`

        getCard.append(cardDiv);
  }
}

function loadCategoryCards(id){
const url=`https://openapi.programming-hero.com/api/level/${id}`;
console.log(url)
fetch(url)
.then(res=>res.json())
.then(data=>displayCard(data.data))
}

loadLessions()
loadCards()






// accordion item
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
  item.addEventListener("click", () => {
    
    // Close others
    faqItems.forEach(i => {
      if (i !== item) i.classList.remove("active");
    });

    // Toggle current
    item.classList.toggle("active");
  });
});

//scroll section
 (function(){
      const btn = document.getElementById('btn-top-to-target');
      const target = document.getElementById('target-section');

      const headerHeight = document.querySelector('header')?.offsetHeight || 0;

        btn.addEventListener('click', function (e) {
        e.preventDefault();

         const targetRect = target.getBoundingClientRect();
        const absoluteElementTop = window.pageYOffset + targetRect.top;
        const scrollToPosition = absoluteElementTop - headerHeight - 12; // 12px extra gap

        // smooth scroll
        window.scrollTo({
          top: scrollToPosition,
          behavior: 'smooth'
        });
         setTimeout(() => {
          target.focus({ preventScroll: true });
        }, 600);
      });
    })();

    // scroll section for learn
     (function(){
      const btn = document.getElementById('btn-top-to-target1');
      const target = document.getElementById('target-section1');

      const headerHeight = document.querySelector('header')?.offsetHeight || 0;

        btn.addEventListener('click', function (e) {
        e.preventDefault();

         const targetRect = target.getBoundingClientRect();
        const absoluteElementTop = window.pageYOffset + targetRect.top;
        const scrollToPosition = absoluteElementTop - headerHeight - 12; // 12px extra gap

        // smooth scroll
        window.scrollTo({
          top: scrollToPosition,
          behavior: 'smooth'
        });
         setTimeout(() => {
          target.focus({ preventScroll: true });
        }, 600);
      });
    })();


    function hideDiv() {
    const myDiv = document.getElementById("myDiv");
    if (myDiv) myDiv.style.display = "none";
  }










    function login(){
      const users=document.getElementById("user").value;
      const password=document.getElementById('pass').value;

      if(users && password==='123456'){
        document.getElementById("loginPage").style.display='none';
        document.getElementById('mainPage').style.display='block';
      }
      else if(user=="" || password==""){
        alert('Please Tell use your Name first');
      }
      else{
        alert('Wrong Password.Contect admin to get your Login Code');
      }
    }
    function logout(){
      document.getElementById('mainPage').style.display='none';
      document.getElementById('loginPage').style.display='block';

    }