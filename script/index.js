const createElements = (arr) => {
   const htmlElements = arr.map(el =>`<span class="btn">${el}</span>`);
  return htmlElements.join(" ");
};

function pronounceWord(word) {
   const utterance = new SpeechSynthesisUtterance(word);
   utterance.lang = "bangla"; // English
   window.speechSynthesis.speak(utterance);
 }
const manageSpinner = (status) =>{
   if(status == true){
      document.getElementById("spiner").classList.remove("hidden");
      document.getElementById("word-container").classList.add("hidden");

   }
else{
   document.getElementById("word-container").classList.remove("hidden");
   document.getElementById("spiner").classList.add("hidden");
}
};


const loadLessons = () =>{
    fetch("https://openapi.programming-hero.com/api/levels/all") // promiss of respons
    .then((res) => res.json()) //promise of json data
    .then((json) => displayLesson(json.data));
};

const removeActive = () => {
   const lessonButtons = document.querySelectorAll(".lesson-btn")
   // console.log(lessonButtons);
   lessonButtons.forEach(btn=> btn.classList.remove('active'));
}
const loadLevelWord = (id) => {
   manageSpinner(true);
   //  console.log(id);
    const url = `https://openapi.programming-hero.com/api/level/${id}`
    // console.log(url);
    fetch(url)
    .then((res) => res.json())
    .then((data) => {
      removeActive();
      const clickBtn = document.getElementById(`lesson-btn-${id}`);
      // console.log(clickBtn);
   clickBtn.classList.add("active");
 
      displayLevelWord(data.data)
   });

};

const loadWordDetail = async(id) => {
   const url = `https://openapi.programming-hero.com/api/word/${id}`;
   console.log(url);
   const res = await fetch(url);
   const details = await res.json();
  displayWordDetails(details.data);
};
const displayWordDetails = (word) => {
   console.log(word);
   const detailsBox = document.getElementById('details-container');
   detailsBox.innerHTML= `
   <div class="">
   <h2 class="text-2xl font-bold">${word.word}(<i class="fa-solid fa-microphone"></i> ${word.pronunciation})</h2>
 </div>
 <div class="">
   <h2 class="text-2xl font-bold">Meaning</h2>
   <p>${word.meaning}</p>
 </div>
 <div class="">
   <h2 class="text-2xl font-bold">Example</h2>
 <p>${word.sentence}</p>
 </div>
 <div class="">
   <h2 class="text-2xl font-bold">Synonym</h2>
<div class="">${createElements(word.synonyms)}</div>
 </div>
   
   `;
   document.getElementById("my_modal_5").showModal();
};

const displayLevelWord = (words) => {
   const wordContainer = document.getElementById('word-container');
   wordContainer.innerHTML = "";

   if(words.length == 0){
    wordContainer.innerHTML = `
    <div class=" text-center  font-medium col-span-full rounded-xl py-10 space-y-6 font-bangla">
    <img class="mx-auto" src="/assets/alert-error.png">
    <p class="text-xl font-medium text-gray-400">এই lesson এখনও কোন  lesson যুক্ত করা হয় নি</p>
    <h2 class="font-bold text-4xl">নেক্সট lesson যান</h2>
  </div>
  `;
  manageSpinner(false);
    return;
   }
//    {id: 90, 
//     level: 1,
//      word: 'Water', 
//      meaning: 'পানি',
//       pronunciation: 'ওয়াটার'}

   words.forEach((word) => {
    console.log(word);
    const card = document.createElement("div");
    card.innerHTML = `
    <div class="bg-white rounded-xl shadow-sm text-center py-10 px-5">
    <h2 class=" font-bold">${word.word ? word.word : "শব্দ পাওয়া যায়নি"}</h2>
    <p class=" font-semibold">Meaning/ pronounciation</p>

    <div class=" text-2xl font-medium font-bangla">"${word.meaning ? word.meaning :"অর্থ পাওয়া যায়নি"} / ${word.pronunciation ? word.pronunciation : "pronounciation পাওয়া যায়নি"}"</div>

    <div class="flex  justify-between items-center">
      <button onclick="loadWordDetail(${word.id})" class="btn bg-[#1A91FF10] hover:bg-[#1A91FF80] "><i class="fa-solid fa-circle-info"></i></button>
      <button onclick="pronounceWord('${word.word}')" class=" btn bg-[#1A91FF10]  hover:bg-[#1A91FF80]"><i class="fa-solid fa-volume-high"></i></button>
    </div>
  </div>
    `;
    wordContainer.append(card);
   });
   manageSpinner(false);
};
const displayLesson = (lessons) => {
   
//   1. get container & empty 
const levelContainer = document.getElementById("level-container");
levelContainer.innerHTML = "";
//2.get into every lessons
for(let lesson of lessons){
    // 3. create Element 
    console.log(lesson);
    const btnDiv = document.createElement("div");
    btnDiv.innerHTML = `
            <button id="lesson-btn-${lesson.level_no}" onclick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary btn-primary lesson-btn  ">
            <i class="fa-solid fa-book-open"></i>Lesson - ${lesson.level_no}
            </button>`;
    // 4. append into container 
   levelContainer.append(btnDiv);
}
};
loadLessons();

document.getElementById("btn-search").addEventListener("click", ()=>{
   const input = document.getElementById("input-search");
   const searchValue = input.value;
   console.log(searchValue);

   fetch("https://openapi.programming-hero.com/api/words/all")
   .then(res => res.json())
   .then((data) => {
      const allwords = data.data;
      console.log(allwords);
      const filterWords = allwords.filter(word=>
         word.word.toLowerCase().includes(searchValue));
         displayLevelWord(filterWords);
   });


});