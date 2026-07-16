// ===============================
// SONG LIST
// ===============================

const songs = [

{

title: "SoundHelix Song 1",

artist: "SoundHelix",

audio:
"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",

cover:
"https://picsum.photos/id/237/500/500"

},

{

title: "SoundHelix Song 2",

artist: "SoundHelix",

audio:
"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",

cover:
"https://picsum.photos/id/238/500/500"

},

{

title: "SoundHelix Song 3",

artist: "SoundHelix",

audio:
"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",

cover:
"https://picsum.photos/id/239/500/500"

},

{

title: "SoundHelix Song 4",

artist: "SoundHelix",

audio:
"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",

cover:
"https://picsum.photos/id/240/500/500"

},

{

title: "SoundHelix Song 5",

artist: "SoundHelix",

audio:
"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",

cover:
"https://picsum.photos/id/241/500/500"

}

];

// ===============================
// HTML ELEMENTS
// ===============================

const audio = document.getElementById("audio");

const cover = document.getElementById("cover");

const title = document.getElementById("title");

const artist = document.getElementById("artist");

const playBtn = document.getElementById("play");

const prevBtn = document.getElementById("prev");

const nextBtn = document.getElementById("next");

const progress = document.getElementById("progress");

const current = document.getElementById("current");

const duration = document.getElementById("duration");

const volume = document.getElementById("volume");

const favorite = document.getElementById("favorite");

const shuffle = document.getElementById("shuffle");

const repeat = document.getElementById("repeat");

// ===============================
// VARIABLES
// ===============================

let songIndex = 0;

let playing = false;

let repeatMode = false;

let shuffleMode = false;



// ===============================
// LOAD SONG
// ===============================

function loadSong(index){

title.innerHTML = songs[index].title;

artist.innerHTML = songs[index].artist;

cover.src = songs[index].cover;

audio.src = songs[index].audio;

}

loadSong(songIndex);











// ===============================
// PLAY SONG
// ===============================

function playSong(){

playing = true;

audio.play();

cover.classList.add("rotate");

playBtn.innerHTML =
'<i class="fas fa-pause"></i>';

}






// ===============================
// PAUSE SONG
// ===============================

function pauseSong(){

playing = false;

audio.pause();

cover.classList.remove("rotate");

playBtn.innerHTML =
'<i class="fas fa-play"></i>';

}











// ===============================
// PLAY BUTTON
// ===============================

playBtn.onclick = () =>{

if(playing){

pauseSong();

}else{

playSong();

}

};









// ===============================
// PREVIOUS SONG
// ===============================

function previousSong(){

songIndex--;

if(songIndex < 0){

songIndex = songs.length - 1;

}

loadSong(songIndex);

playSong();

}

// ===============================
// NEXT SONG
// ===============================

function nextSong(){

if(shuffleMode){

songIndex = Math.floor(Math.random()*songs.length);

}else{

songIndex++;

if(songIndex >= songs.length){

songIndex = 0;

}

}

loadSong(songIndex);

playSong();

}

// Buttons

prevBtn.onclick = previousSong;

nextBtn.onclick = nextSong;








// ===============================
// UPDATE PROGRESS
// ===============================

audio.addEventListener("timeupdate",()=>{

const progressPercent =
(audio.currentTime / audio.duration) * 100;

progress.value = progressPercent;

current.innerHTML = formatTime(audio.currentTime);

duration.innerHTML = formatTime(audio.duration);

});













// ===============================
// FORMAT TIME
// ===============================

function formatTime(time){

if(isNaN(time)) return "0:00";

let minutes = Math.floor(time / 60);

let seconds = Math.floor(time % 60);

if(seconds < 10){

seconds = "0"+seconds;

}

return minutes + ":" + seconds;

}











// ===============================
// SEEK
// ===============================

progress.addEventListener("input",()=>{

audio.currentTime =
(progress.value / 100) * audio.duration;

});






// ===============================
// VOLUME
// ===============================

volume.addEventListener("input",()=>{

audio.volume = volume.value / 100;

});










// ===============================
// AUTO NEXT
// ===============================

audio.addEventListener("ended",()=>{

if(repeatMode){

playSong();

}else{

nextSong();

}

});









// ===============================
// FAVORITE
// ===============================

favorite.addEventListener("click", () => {

    favorite.classList.toggle("active");

    if (favorite.classList.contains("active")) {

        favorite.innerHTML =
        '<i class="fas fa-heart"></i>';

    } else {

        favorite.innerHTML =
        '<i class="far fa-heart"></i>';

    }

});









// ===============================
// SHUFFLE
// ===============================

shuffle.addEventListener("click", () => {

    shuffleMode = !shuffleMode;

    shuffle.classList.toggle("active");

});








// ===============================
// REPEAT
// ===============================

repeat.addEventListener("click", () => {

    repeatMode = !repeatMode;

    repeat.classList.toggle("active");

});










// ===============================
// SAVE LAST SONG
// ===============================

function saveSong(){

localStorage.setItem("songIndex",songIndex);

}

function loadLastSong(){

const saved = localStorage.getItem("songIndex");

if(saved != null){

songIndex = Number(saved);

loadSong(songIndex);

}

}

loadLastSong();

audio.addEventListener("play",saveSong);


























// ===============================
// KEYBOARD SHORTCUTS
// ===============================

document.addEventListener("keydown",(e)=>{

if(e.code==="Space"){

e.preventDefault();

if(playing){

pauseSong();

}else{

playSong();

}

}

if(e.code==="ArrowRight"){

nextSong();

}

if(e.code==="ArrowLeft"){

previousSong();

}

});










// ===============================
// SIMPLE EQUALIZER EFFECT
// ===============================

setInterval(()=>{

if(playing){

document.body.style.backgroundPosition =
Math.random()*100+"% "+Math.random()*100+"%";

}

},700);




// ===============================
// DARK MODE
// ===============================

const themeBtn = document.getElementById("theme");

let dark = true;

themeBtn.addEventListener("click",()=>{

dark = !dark;

if(dark){

document.body.style.background =
"linear-gradient(135deg,#1DB954,#191414,#121212)";

themeBtn.innerHTML =
'<i class="fas fa-moon"></i>';

}else{

document.body.style.background =
"linear-gradient(135deg,#ffffff,#dddddd,#bbbbbb)";

themeBtn.innerHTML =
'<i class="fas fa-sun"></i>';

}

});










// ===============================
// PLAYLIST
// ===============================

songs.forEach((song,index)=>{

console.log(index+1+". "+song.title);

});















// ===============================
// SEARCH SONG
// ===============================

function searchSong(name){

const result = songs.find(song=>

song.title.toLowerCase().includes(name.toLowerCase())

);

if(result){

songIndex = songs.indexOf(result);

loadSong(songIndex);

playSong();

}else{

alert("Song Not Found");

}

}



// ===============================
// LYRICS
// ===============================

const lyrics = {

"SoundHelix Song 1":"Lyrics Coming Soon...",

"SoundHelix Song 2":"Lyrics Coming Soon...",

"SoundHelix Song 3":"Lyrics Coming Soon...",

"SoundHelix Song 4":"Lyrics Coming Soon...",

"SoundHelix Song 5":"Lyrics Coming Soon..."

};

function showLyrics(){

console.log(

lyrics[songs[songIndex].title]

);

}















audio.onplay=()=>{

cover.classList.add("rotate");

};

audio.onpause=()=>{

cover.classList.remove("rotate");

};



setInterval(()=>{

document.title=

playing

? "🎵 "+songs[songIndex].title

: "Spotify Style Music Player";

},500);








volume.addEventListener("change",()=>{

localStorage.setItem(

"volume",

volume.value

);

});

const savedVolume=

localStorage.getItem("volume");

if(savedVolume){

volume.value=savedVolume;

audio.volume=savedVolume/100;

}



console.log("Spotify Style Music Player Loaded Successfully 🚀");