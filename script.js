// ==========================================
// OMKASYS CHRISTMAS SANCTUARY
// COMPLETE JAVASCRIPT
// ==========================================

// ==========================================
// 1. SECRET LETTERS
// ==========================================

const letters = [
{
 password:"OMKASYS",
 title:"You Don't Have to Be Strong All the Time.",
 subtitle:"Untuk seseorang yang selalu berusaha terlihat baik-baik saja.",
 paragraphs:[
 "Aku tidak tahu berapa banyak hal yang selama ini kamu simpan sendirian. Berapa kali kamu mengatakan bahwa semuanya baik-baik saja, padahal ada bagian dari dirimu yang sebenarnya sedang meminta untuk dimengerti.",
 "Mungkin selama ini kamu terlalu terbiasa menjadi orang yang kuat. Menjadi tempat orang lain bercerita, menjadi seseorang yang bisa diandalkan, menjadi orang yang selalu berusaha memahami keadaan. Sampai terkadang kamu lupa bahwa dirimu juga manusia yang boleh merasa lelah.",
 "Dengarkan ini baik-baik: kamu tidak harus selalu kuat untuk menjadi seseorang yang berharga. Kamu tidak harus menyelesaikan semuanya hari ini. Kamu tidak perlu menyembunyikan perasaanmu hanya karena takut dianggap lemah.",
 "Kalau hari ini kamu hanya mampu bertahan, itu pun sudah sesuatu. Kalau hari ini kamu ingin diam, beristirahat, dan tidak melakukan apa-apa, tidak apa-apa.",
 "Semoga suatu hari kamu menemukan tempat di mana kamu tidak perlu berpura-pura baik-baik saja. Tempat di mana kamu bisa menjadi dirimu sendiri, dengan segala kekhawatiran dan ketidaksempurnaanmu.",
 "For now, please be gentle with yourself. You deserve the same kindness that you keep giving to everyone else."
 ]
},
{
 password:"SANTOYOSEPH",
 title:"You Are Not Falling Behind.",
 subtitle:"Untuk seseorang yang merasa hidupnya berjalan terlalu lambat.",
 paragraphs:[
 "Pernahkah kamu melihat kehidupan orang lain dan tiba-tiba merasa bahwa hidupmu sendiri tidak bergerak ke mana-mana?",
 "Melihat seseorang sudah mencapai sesuatu, sementara kamu masih berusaha memahami apa yang sebenarnya ingin kamu lakukan.",
 "Aku ingin mengingatkanmu bahwa hidup bukan perlombaan. Tidak ada satu garis waktu yang wajib diikuti semua orang. Kamu tidak terlambat hanya karena perjalananmu berbeda.",
 "Ada hal-hal yang sedang tumbuh dalam dirimu yang bahkan belum bisa kamu lihat sekarang.",
 "Jangan terlalu sibuk menghitung seberapa jauh orang lain sudah berjalan sampai kamu lupa menghargai langkah kecilmu sendiri.",
 "You are not behind. You are becoming. And becoming takes time."
 ]
},
{
 password:"NATAL26",
 title:"Rest Is Not a Reward.",
 subtitle:"Untuk seseorang yang merasa harus produktif setiap saat.",
 paragraphs:[
 "Aku harap kamu tahu bahwa keberadaanmu tidak ditentukan oleh seberapa banyak hal yang berhasil kamu selesaikan hari ini.",
 "Kamu tetap berharga ketika tugasmu belum selesai. Kamu tetap pantas dihargai ketika hasil kerjamu tidak sempurna.",
 "Mungkin kamu sudah terlalu lama mengukur dirimu melalui pencapaian.",
 "Kamu bukan mesin yang harus terus berjalan. Kamu adalah manusia yang membutuhkan jeda, kehangatan, dan ruang untuk bernapas.",
 "So, put down your responsibilities for a moment. Drink some water. Take a deep breath. You deserve to live, not just to accomplish."
 ]
},
{
 password:"SANTACLAUS",
 title:"You Are More Than Enough.",
 subtitle:"Untuk seseorang yang sering merasa dirinya kurang.",
 paragraphs:[
 "Aku berharap kamu bisa melihat dirimu melalui mata seseorang yang benar-benar menyayangimu.",
 "Mungkin kamu terlalu sering memperhatikan kekuranganmu. Terlalu sibuk memikirkan bagian mana dari dirimu yang perlu diperbaiki.",
 "Tetapi, kamu tahu? Kamu tidak harus menjadi versi paling sempurna dari dirimu untuk pantas dicintai.",
 "Ada sesuatu yang berharga dalam caramu tertawa, caramu peduli, caramu mencoba lagi setelah gagal.",
 "Please stop treating yourself like someone you need to fix all the time. You are a person who deserves to be loved, including by yourself."
 ]
},
{
 password:"HAPPYLIFE",
 title:"It's Okay If You're Still Healing.",
 subtitle:"Untuk seseorang yang masih membawa luka dari masa lalu.",
 paragraphs:[
 "Tidak semua luka terlihat. Ada hal-hal yang mungkin sudah lama berlalu bagi orang lain, tetapi masih terasa begitu dekat ketika kamu mengingatnya.",
 "Mungkin ada percakapan yang masih kamu ulang dalam pikiran. Ada keputusan yang masih kamu sesali.",
 "Aku tidak akan memintamu untuk segera melupakan semuanya.",
 "Kamu boleh mengakui bahwa sesuatu pernah menyakitimu. Kamu boleh membutuhkan waktu lebih panjang untuk berdamai dengan apa yang sudah terjadi.",
 "Your past is a chapter, not your entire story.",
 "May your heart find the peace it has been searching for."
 ]
},
{
 password:"SANTAMARIA",
 title:"You Deserve to Be Chosen, Too.",
 subtitle:"Untuk seseorang yang selalu berusaha mempertahankan orang lain.",
 paragraphs:[
 "Aku tahu terkadang kamu berusaha begitu keras agar seseorang tetap tinggal. Kamu mencoba memahami, memaklumi, mengalah, dan menyesuaikan diri.",
 "Tapi, hubungan yang baik seharusnya tidak membuatmu merasa harus terus-menerus membuktikan bahwa kamu layak dipertahankan.",
 "Kamu juga pantas dicari. Pantas ditanyakan kabarnya. Pantas didengarkan tanpa harus memohon.",
 "Jangan sampai keinginanmu untuk dicintai membuatmu melupakan bagaimana rasanya menghargai diri sendiri.",
 "You deserve a love that feels safe, mutual, and sincere."
 ]
},
{
 password:"SANTOYOSEPH",
 title:"You Don't Have to Figure It All Out.",
 subtitle:"Untuk seseorang yang terlalu banyak memikirkan masa depan.",
 paragraphs:[
 "Ada begitu banyak hal yang belum kamu ketahui. Tentang kuliah, pekerjaan, hubungan, keluarga, impian, dan kehidupan yang akan kamu jalani beberapa tahun dari sekarang.",
 "Mungkin kamu takut membuat keputusan yang salah.",
 "Tetapi, tidak semua pertanyaan harus memiliki jawaban malam ini.",
 "Kamu boleh menjalani hidup sambil belajar. Kamu boleh berubah pikiran.",
 "Take it one day at a time. Kamu tidak perlu mengetahui seluruh perjalanan untuk berani mengambil langkah pertama.",
 "God's timing is not always the timing we imagine."
 ]
},
{
 password:"IYAWAK",
 title:"Thank You for Staying.",
 subtitle:"Untuk seseorang yang sudah melewati banyak hari sulit.",
 paragraphs:[
 "Sebelum apa pun, aku ingin mengatakan terima kasih.",
 "Terima kasih karena sudah sampai sejauh ini. Terima kasih karena tetap mencoba meskipun ada hari-hari ketika semuanya terasa terlalu berat.",
 "Mungkin tidak semua orang mengetahui perjuanganmu. Mungkin ada hal-hal yang tidak pernah kamu ceritakan kepada siapa pun.",
 "Look at you. You made it through days you once thought you couldn't survive.",
 "Semoga kamu terus menemukan alasan untuk menyambut hari esok.",
 "I'm proud of you, even for the things nobody saw."
 ]
},
{
 password:"BUNDACORLA",
 title:"God Has Not Forgotten You.",
 subtitle:"Untuk seseorang yang sedang belajar percaya pada waktu Tuhan.",
 paragraphs:[
 "Mungkin ada doa-doa yang sudah lama kamu sampaikan, tetapi sampai hari ini belum menemukan jawaban seperti yang kamu harapkan.",
 "Aku tidak tahu jawaban dari semua pertanyaan itu. Tetapi, aku ingin mengajakmu untuk tidak buru-buru menganggap bahwa Tuhan meninggalkanmu.",
 "Natal mengingatkan kita tentang harapan yang hadir bahkan di tengah kesederhanaan dan ketidakpastian.",
 "Kamu boleh datang kepada Tuhan dengan hati yang lelah. Tidak perlu menyusun kata-kata yang indah.",
 "Semoga kamu menemukan ketenangan untuk menerima hal yang belum bisa kamu pahami.",
 "You are not forgotten. May God's love meet you exactly where you are."
 ]
},
{
 password:"SEISEKAMBING",
 title:"A Letter to Your Future Self.",
 subtitle:"Untuk dirimu, yang masih sedang bertumbuh.",
 paragraphs:[
 "Dear you,",
 "Aku tidak tahu akan seperti apa kehidupanmu ketika membaca surat ini.",
 "Namun, aku berharap satu hal: semoga kamu tidak kehilangan dirimu sendiri dalam perjalanan mengejar kehidupan yang kamu inginkan.",
 "Semoga kamu tetap menjadi seseorang yang memiliki hati yang lembut, bahkan setelah bertemu dengan banyak hal yang mengecewakan.",
 "Jika suatu hari kamu gagal, ingatlah bahwa kegagalan bukan akhir dari nilaimu sebagai manusia.",
 "I hope you never stop believing that.",
 "With love, from the version of you who is still trying."
 ]
}
];

// ==========================================
// 2. DEFAULT DATA
// ==========================================

const DEFAULT_QUESTIONS = [
 {
  question:"Apa warna liturgi saat hari Natal?",
  options:["Merah","Putih","Ungu","Hijau"],
  correct:"Putih"
 },
 {
  question:"Siapa nama Pastor yang memimpin misa pada malam Natal?",
  options:["Pastor Richard","Pastor Albert","Pastor Nathanio","Pastor Hotraja"],
  correct:"Pastor Hotraja"
 }
];

const DEFAULT_REMINDER = {
 title:"A Little Reminder",
 quote:"May your heart find reasons to smile, even in the little things.",
 text:"Semoga Natal kali ini membawa kehangatan, kedamaian, dan harapan baru untuk kita semua."
};

const STORE_KEY="omkasysChristmasWebsite_v3";
const DEFAULT_PIN="OMKASYS2026";

const $=id=>document.getElementById(id);

// ==========================================
// 3. LOCAL STORAGE
// ==========================================

function loadState(){

 try{
  const saved=JSON.parse(localStorage.getItem(STORE_KEY)||"null");

  if(saved){
   return {
    questions:saved.questions||DEFAULT_QUESTIONS,
    letters:saved.letters||letters,
    reminder:saved.reminder||DEFAULT_REMINDER,
    gallery:saved.gallery||[],
    messages:saved.messages||[],
    tagline:saved.tagline||"May this little place bring you happiness.",
    ownerPin:saved.ownerPin||DEFAULT_PIN
   };
  }

 }catch(e){
  console.error("Gagal membaca data:",e);
 }

 return {
  questions:DEFAULT_QUESTIONS,
  letters:letters,
  reminder:DEFAULT_REMINDER,
  gallery:[],
  messages:[],
  tagline:"May this little place bring you happiness.",
  ownerPin:DEFAULT_PIN
 };

}

let state=loadState();

let ownerMode=false;
let questionIndex=0;
let score=0;
let answered=false;

function persist(){

 try{
  localStorage.setItem(STORE_KEY,JSON.stringify(state));
 }catch(e){
  alert("Penyimpanan penuh atau tidak tersedia.");
 }

}

function safeText(value){

 return String(value??"").replace(/[&<>"']/g,ch=>({
  "&":"&amp;",
  "<":"&lt;",
  ">":"&gt;",
  '"':"&quot;",
  "'":"&#39;"
 }[ch]));

}

// ==========================================
// 4. QUIZ SYSTEM
// ==========================================

function renderQuiz(){

 const q=state.questions[questionIndex];

 if(!q){
  $("questionText").textContent="Quiz belum memiliki pertanyaan.";
  $("quizOptions").replaceChildren();
  return;
 }

 $("quizProgress").textContent=
 `Pertanyaan ${questionIndex+1} dari ${state.questions.length} · Skor ${score}`;

 $("questionText").textContent=q.question;

 $("quizOptions").replaceChildren();

 q.options.forEach(opt=>{

  const b=document.createElement("button");

  b.className="option";
  b.textContent=opt;

  b.addEventListener("click",()=>{

   if(answered)return;

   answered=true;

   const right=
    opt.trim().toLowerCase()===
    q.correct.trim().toLowerCase();

   if(right){

    score++;

    b.classList.add("selected");

    $("gameFeedback").textContent=
    "Benar! Hebat sekali. ❤️";

   }else{

    $("gameFeedback").textContent=
    "Belum tepat. Jawaban yang benar: "+q.correct+" 🎀";

   }

   [...$("quizOptions").children].forEach(x=>{

    x.disabled=true;

    if(x.textContent===q.correct){
     x.classList.add("selected");
    }

   });

   $("nextQuestionBtn").classList.toggle(
    "hidden",
    questionIndex>=state.questions.length-1
   );

   $("continueBtn").classList.toggle(
    "hidden",
    questionIndex<state.questions.length-1
   );

  });

  $("quizOptions").appendChild(b);

 });

 $("gameFeedback").textContent="";

 answered=false;

 $("nextQuestionBtn").classList.add("hidden");

 $("continueBtn").classList.add("hidden");

}

$("nextQuestionBtn").addEventListener("click",()=>{

 questionIndex++;

 renderQuiz();

});

$("continueBtn").addEventListener("click",()=>{

 $("passwordSection").classList.remove("hidden");

 $("passwordSection").scrollIntoView({
  behavior:"smooth",
  block:"center"
 });

});

// ==========================================
// 5. SECRET LETTERS SYSTEM
// ==========================================

function showLetter(found){

 $("letterTitle").textContent=found.title;

 $("letterSubtitle").textContent=found.subtitle;

 $("letterBody").replaceChildren(
  ...found.paragraphs.map(t=>{

   const p=document.createElement("p");

   p.textContent=t;

   return p;

  })
 );

 $("duplicateChoice").classList.add("hidden");

 $("letterSection").classList.remove("hidden");

 $("letterSection").scrollIntoView({
  behavior:"smooth",
  block:"start"
 });

}

function unlock(){

 const code=$("password").value.trim().toUpperCase();

 const matches=state.letters.filter(
  item=>item.password.toUpperCase()===code
 );

 if(!matches.length){

  $("passwordFeedback").textContent=
  "Sandi belum cocok. Periksa kembali, ya! ❤️";

  return;

 }

 $("passwordFeedback").textContent="";

 $("letterSection").classList.add("hidden");

 if(matches.length>1){

  const buttons=$("duplicateButtons");

  buttons.replaceChildren();

  matches.forEach((item,index)=>{

   const b=document.createElement("button");

   b.className="option";

   b.textContent="Surat "+(index+1)+": "+item.title;

   b.addEventListener("click",()=>showLetter(item));

   buttons.appendChild(b);

  });

  $("duplicateChoice").classList.remove("hidden");

  $("duplicateChoice").scrollIntoView({
   behavior:"smooth",
   block:"center"
  });

 }else{

  showLetter(matches[0]);

 }

}

$("unlockBtn").addEventListener("click",unlock);

$("password").addEventListener("keydown",e=>{

 if(e.key==="Enter")unlock();

});

$("closeLetter").addEventListener("click",()=>{

 $("letterSection").classList.add("hidden");

 $("password").value="";

 $("passwordSection").scrollIntoView({
  behavior:"smooth",
  block:"center"
 });

});

// ==========================================
// 6. REMINDER SYSTEM
// ==========================================

function renderReminder(){

 $("reminderTitle").textContent=state.reminder.title;

 $("reminderQuote").textContent=state.reminder.quote;

 $("reminderText").textContent=state.reminder.text;

}

// ==========================================
// 7. GALLERY SYSTEM
// ==========================================

function renderGallery(){

 const box=$("galleryGrid");

 box.replaceChildren();

 if(!state.gallery.length){

  const empty=document.createElement("div");

  empty.className="gallery-empty";

  empty.textContent=
  "Foto-foto Natal akan ditampilkan di sini. ✨";

  box.appendChild(empty);

  return;

 }

 state.gallery.forEach(item=>{

  const card=document.createElement("div");

  card.className="gallery-item";

  const img=document.createElement("img");

  img.src=item.src;

  img.alt=item.caption||"Foto Natal OMKASYS";

  img.loading="lazy";

  img.onerror=()=>{

   img.style.display="none";

   const e=document.createElement("p");

   e.textContent="Gambar tidak ditemukan: "+item.src;

   card.prepend(e);

  };

  const cap=document.createElement("p");

  cap.textContent=item.caption||"Christmas Memory";

  card.append(img,cap);

  box.appendChild(card);

 });

}

// ==========================================
// 8. GUESTBOOK SYSTEM
// ==========================================

function renderMessages(){

 const box=$("guestMessages");

 box.replaceChildren();

 state.messages.slice().reverse().slice(0,8).forEach(m=>{

  const d=document.createElement("div");

  d.className="guest-note";

  const b=document.createElement("strong");

  b.textContent=m.name||"Anonymous";

  const p=document.createElement("p");

  p.textContent=m.text;

  d.append(b,p);

  box.appendChild(d);

 });

}

$("sendGuestMessage").addEventListener("click",()=>{

 const text=$("guestMessage").value.trim();

 if(!text){

  $("guestFeedback").textContent=
  "Pesan masih kosong, tulis sedikit ucapanmu ya.";

  return;

 }

 state.messages.push({

  name:$("guestName").value.trim(),

  text,

  createdAt:new Date().toISOString()

 });

 persist();

 renderMessages();

 $("guestName").value="";

 $("guestMessage").value="";

 $("guestFeedback").textContent=
 "Terima kasih sudah meninggalkan pesan! ❤️";

});

// ==========================================
// 9. OWNER DASHBOARD
// ==========================================

function ownerFeedback(msg){

 $("ownerFeedback").textContent=msg;

}

// ==========================================
// 10. EDIT QUIZ
// ==========================================

function renderQuestionEditor(){

 const box=$("questionEditor");

 box.replaceChildren();

 state.questions.forEach((q,i)=>{

  const d=document.createElement("div");

  d.className="editor-item";

  d.innerHTML=`
   <strong>Pertanyaan ${i+1}</strong>

   <input data-q="question"
    value="${safeText(q.question)}">

   <textarea data-q="options" rows="4">${safeText(q.options.join("\n"))}</textarea>

   <input data-q="correct"
    value="${safeText(q.correct)}"
    placeholder="Jawaban benar">

   <div class="editor-actions">

    <button class="green" data-save-q="${i}">
     Simpan
    </button>

    <button class="ghost" data-delete-q="${i}">
     Hapus
    </button>

   </div>
  `;

  box.appendChild(d);

 });

 box.querySelectorAll("[data-save-q]").forEach(b=>
  b.addEventListener("click",()=>{

   const d=b.closest(".editor-item");

   const i=+b.dataset.saveQ;

   const options=d.querySelector(
    '[data-q="options"]'
   ).value.split("\n").map(x=>x.trim()).filter(Boolean);

   const correct=d.querySelector(
    '[data-q="correct"]'
   ).value.trim();

   if(!options.includes(correct)){

    ownerFeedback(
     "Jawaban benar harus sama persis dengan salah satu pilihan."
    );

    return;

   }

   state.questions[i]={

    question:d.querySelector(
     '[data-q="question"]'
    ).value.trim(),

    options,

    correct

   };

   persist();

   renderQuestionEditor();

   renderQuiz();

   ownerFeedback("Pertanyaan berhasil disimpan.");

  })
 );

 box.querySelectorAll("[data-delete-q]").forEach(b=>
  b.addEventListener("click",()=>{

   state.questions.splice(+b.dataset.deleteQ,1);

   persist();

   renderQuestionEditor();

   renderQuiz();

   ownerFeedback("Pertanyaan dihapus.");

  })
 );

}

// ==========================================
// 11. EDIT SECRET LETTERS
// ==========================================

function renderLetterEditor(){

 const box=$("letterEditor");

 box.replaceChildren();

 state.letters.forEach((l,i)=>{

  const d=document.createElement("div");

  d.className="editor-item";

  d.innerHTML=`
   <strong>Surat ${i+1}</strong>

   <input data-l="password"
    value="${safeText(l.password)}"
    placeholder="Password">

   <input data-l="title"
    value="${safeText(l.title)}"
    placeholder="Judul">

   <input data-l="subtitle"
    value="${safeText(l.subtitle)}"
    placeholder="Subjudul">

   <textarea data-l="paragraphs" rows="6">${safeText(l.paragraphs.join("\n"))}</textarea>

   <div class="editor-actions">

    <button class="green" data-save-l="${i}">
     Simpan surat
    </button>

    <button class="ghost" data-delete-l="${i}">
     Hapus surat
    </button>

   </div>
  `;

  box.appendChild(d);

 });

 box.querySelectorAll("[data-save-l]").forEach(b=>
  b.addEventListener("click",()=>{

   const d=b.closest(".editor-item");

   const i=+b.dataset.saveL;

   state.letters[i]={

    password:d.querySelector(
     '[data-l="password"]'
    ).value.trim().toUpperCase(),

    title:d.querySelector(
     '[data-l="title"]'
    ).value.trim(),

    subtitle:d.querySelector(
     '[data-l="subtitle"]'
    ).value.trim(),

    paragraphs:d.querySelector(
     '[data-l="paragraphs"]'
    ).value.split("\n").map(x=>x.trim()).filter(Boolean)

   };

   persist();

   renderLetterEditor();

   ownerFeedback("Surat berhasil disimpan.");

  })
 );

 box.querySelectorAll("[data-delete-l]").forEach(b=>
  b.addEventListener("click",()=>{

   state.letters.splice(+b.dataset.deleteL,1);

   persist();

   renderLetterEditor();

   ownerFeedback("Surat dihapus.");

  })
 );

}

// ==========================================
// 12. EDIT GALLERY
// ==========================================

function renderGalleryEditor(){

 const box=$("galleryEditor");

 box.replaceChildren();

 state.gallery.forEach((g,i)=>{

  const d=document.createElement("div");

  d.className="editor-item";

  d.textContent=(g.caption||"Foto")+" — "+g.src+" ";

  const b=document.createElement("button");

  b.className="ghost";

  b.textContent="Hapus";

  b.addEventListener("click",()=>{

   state.gallery.splice(i,1);

   persist();

   renderGallery();

   renderGalleryEditor();

  });

  d.appendChild(b);

  box.appendChild(d);

 });

}

// ==========================================
// 13. OWNER MESSAGE MANAGEMENT
// ==========================================

function renderOwnerMessages(){

 const box=$("ownerMessageList");

 box.replaceChildren();

 if(!state.messages.length){

  box.textContent="Belum ada pesan dari pengunjung.";

  return;

 }

 state.messages.forEach(m=>{

  const d=document.createElement("div");

  d.className="guest-note";

  d.textContent=(m.name||"Anonymous")+": "+m.text;

  box.appendChild(d);

 });

}

// ==========================================
// 14. OWNER NAVIGATION TABS
// ==========================================

function openOwnerTab(id){

 document.querySelectorAll(".owner-tab-panel").forEach(p=>

  p.classList.toggle("hidden",p.id!==id)

 );

 document.querySelectorAll(".owner-tab").forEach(b=>

  b.classList.toggle("active",b.dataset.tab===id)

 );

}

document.querySelectorAll(".owner-tab").forEach(b=>

 b.addEventListener("click",()=>openOwnerTab(b.dataset.tab))

);

// ==========================================
// 15. OWNER LOGIN
// ==========================================

$("ownerLoginBtn").addEventListener("click",()=>{

 if($("ownerPin").value===state.ownerPin){

  ownerMode=true;

  $("ownerLogin").classList.add("hidden");

  $("ownerDashboard").classList.remove("hidden");

  renderQuestionEditor();

  renderLetterEditor();

  renderGalleryEditor();

  renderOwnerMessages();

  $("editReminderTitle").value=state.reminder.title;

  $("editReminderQuote").value=state.reminder.quote;

  $("editReminderText").value=state.reminder.text;

  $("editTagline").value=state.tagline;

  ownerFeedback("Selamat datang, Owner!");

 }else{

  $("ownerLoginFeedback").textContent="PIN tidak cocok.";

 }

});

$("ownerPin").addEventListener("keydown",e=>{

 if(e.key==="Enter")$("ownerLoginBtn").click();

});

// ==========================================
// 16. OWNER LOGOUT
// ==========================================

$("ownerLogoutBtn").addEventListener("click",()=>{

 ownerMode=false;

 $("ownerDashboard").classList.add("hidden");

 $("ownerLogin").classList.remove("hidden");

 $("ownerPin").value="";

});

// ==========================================
// 17. ADD NEW QUESTION
// ==========================================

$("addQuestionBtn").addEventListener("click",()=>{

 const question=$("newQuestion").value.trim();

 const options=$("newOptions").value
  .split("\n")
  .map(x=>x.trim())
  .filter(Boolean);

 const correct=$("newCorrect").value.trim();

 if(!question||options.length<2||!options.includes(correct)){

  ownerFeedback(
   "Isi pertanyaan, minimal dua pilihan, dan jawaban benar yang cocok."
  );

  return;

 }

 state.questions.push({
  question,
  options,
  correct
 });

 persist();

 $("newQuestion").value="";

 $("newOptions").value="";

 $("newCorrect").value="";

 renderQuestionEditor();

 renderQuiz();

 ownerFeedback("Pertanyaan baru ditambahkan.");

});

// ==========================================
// 18. ADD NEW SECRET LETTER
// ==========================================

$("addLetterBtn").addEventListener("click",()=>{

 const password=$("newLetterPassword").value.trim().toUpperCase();

 const title=$("newLetterTitle").value.trim();

 const subtitle=$("newLetterSubtitle").value.trim();

 const paragraphs=$("newLetterParagraphs").value
  .split("\n")
  .map(x=>x.trim())
  .filter(Boolean);

 if(!password||!title||!paragraphs.length){

  ownerFeedback(
   "Password, judul, dan isi surat wajib diisi."
  );

  return;

 }

 state.letters.push({
  password,
  title,
  subtitle,
  paragraphs
 });

 persist();

 [
  "newLetterPassword",
  "newLetterTitle",
  "newLetterSubtitle",
  "newLetterParagraphs"
 ].forEach(id=>$(id).value="");

 renderLetterEditor();

 ownerFeedback("Surat baru berhasil ditambahkan.");

});

// ==========================================
// 19. SAVE REMINDER
// ==========================================

$("saveReminderBtn").addEventListener("click",()=>{

 state.reminder={

  title:$("editReminderTitle").value.trim(),

  quote:$("editReminderQuote").value.trim(),

  text:$("editReminderText").value.trim()

 };

 persist();

 renderReminder();

 ownerFeedback("Reminder berhasil diperbarui.");

});

// ==========================================
// 20. ADD GALLERY IMAGE
// ==========================================

$("addGalleryBtn").addEventListener("click",()=>{

 const src=$("gallerySource").value.trim();

 const caption=$("galleryCaption").value.trim();

 if(!src){

  ownerFeedback("Masukkan nama file atau URL foto.");

  return;

 }

 state.gallery.push({
  src,
  caption
 });

 persist();

 $("gallerySource").value="";

 $("galleryCaption").value="";

 renderGallery();

 renderGalleryEditor();

 ownerFeedback("Foto ditambahkan ke galeri.");

});

// ==========================================
// 21. DELETE GUESTBOOK MESSAGES
// ==========================================

$("clearMessagesBtn").addEventListener("click",()=>{

 if(confirm("Hapus semua pesan pengunjung?")){

  state.messages=[];

  persist();

  renderMessages();

  renderOwnerMessages();

  ownerFeedback("Semua pesan dihapus.");

 }

});

// ==========================================
// 22. WEBSITE SETTINGS
// ==========================================

$("saveSettingsBtn").addEventListener("click",()=>{

 state.tagline=
 $("editTagline").value.trim()||state.tagline;

 if($("editOwnerPin").value.trim()){

  state.ownerPin=$("editOwnerPin").value.trim();

 }

 persist();

 $("heroTagline").textContent=state.tagline;

 $("editOwnerPin").value="";

 ownerFeedback("Pengaturan berhasil disimpan.");

});

// ==========================================
// 23. CHRISTMAS GIFT ANIMATION
// ==========================================

function initGiftShower(){

 const box=$("giftBurst");

 const gifts=[
  "🎁","🎀","🍬","⭐","🔔","❄️","🧸","❤️"
 ];

 for(let i=0;i<22;i++){

  const item=document.createElement("span");

  item.textContent=gifts[i%gifts.length];

  item.style.left=(Math.random()*100)+"%";

  item.style.animationDelay=(Math.random()*1.7)+"s";

  item.style.animationDuration=(2.8+Math.random()*2)+"s";

  box.appendChild(item);

 }

 setTimeout(()=>box.remove(),6500);

}

// ==========================================
// 24. INITIALIZE WEBSITE
// ==========================================

function init(){

 $("heroTagline").textContent=state.tagline;

 renderQuiz();

 renderReminder();

 renderGallery();

 renderMessages();

 initGiftShower();

}

init();