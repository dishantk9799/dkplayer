// Song Details
let song = [
    {
        name: 'MUTT',
        singer: 'Chris Brown',
        img: './assets/img/mutt.jpeg',
        music: './assets/music/mutt.mp3'
    },
    {
        name: 'Miss Independent',
        singer: 'Ne-Yo',
        img: './assets/img/miss.jpeg',
        music: './assets/music/miss.mp3'
    },
    {
        name: 'HVN ON EARTH',
        singer: 'Lil Tecca',
        img: './assets/img/earth.jpeg',
        music: './assets/music/earth.mp3'
    },
    {
        name: 'Something New',
        singer: 'Chris Brown, Zendaya',
        img: './assets/img/something.jpeg',
        music: './assets/music/something.mp3'
    },
    {
        name: 'One Wish',
        singer: 'Ray J',
        img: './assets/img/wish.jpeg',
        music: './assets/music/wish.mp3'
    }
];


// Setup
let audio = new Audio();
let index = 0;
let isPlaying = false;

// Select Elements
let coverImg = document.querySelector('.card');
let songName = document.querySelector('#songName');
let songSinger = document.querySelector('#songSinger');
let playPause = document.querySelector('#play');
let backward = document.querySelector('#left');
let forward = document.querySelector('#right');
let bar = document.querySelector('.progress');
let songRemaining = document.querySelector('#remaining');
let songTime = document.querySelector('#songTime');
let loopText = document.querySelector('.scroll');
let playImg = document.querySelector('#play img');


// Load song 
function loadSong(i) {
    audio.src = song[i].music;
    songName.innerText = song[i].name;
    songSinger.innerText = song[i].singer;
    coverImg.style.backgroundImage = `url(${song[i].img})`;
    loopText.innerHTML = `<h2>${song[i].name}</h2>`;
}

// Default
loadSong(index);


// Play/Pause
playPause.addEventListener('click', function () {

    if (isPlaying === false) {
        audio.play();
        isPlaying = true;
        playImg.src = "./assets/svg/pause.svg";
        playImg.style.transform = 'translateX(0px)';
    } else {
        audio.pause();
        isPlaying = false;
        playImg.src = "./assets/svg/play.svg";
        playImg.style.transform = 'translateX(3px)';
    }

});


// Forward(next song)
forward.addEventListener('click', function () {
    index++;
    if (index >= song.length) {
        index = 0;
    }
    loadSong(index);
    audio.play();
    isPlaying = true;
    playImg.src = "./assets/svg/pause.svg";
    playImg.style.transform = 'translateX(0px)';

});


// Backward(prevous song)
backward.addEventListener('click', function () {
    index--;
    if (index < 0) {
        index = song.length - 1;
    }
    loadSong(index);
    audio.play();
    isPlaying = true;
});


// Time and Progress Bar
audio.addEventListener('timeupdate', function () {
    // update progress bar
    let progress = (audio.currentTime / audio.duration) * 100;
    bar.style.width = `${progress}%`;
    // format time
    let currentMin = Math.floor(audio.currentTime / 60);
    let currentSec = Math.floor(audio.currentTime % 60);
    if (currentSec < 10) {
        currentSec = "0" + currentSec;
    }
    songRemaining.innerText = currentMin + ":" + currentSec;
    let totalMin = Math.floor(audio.duration / 60);
    let totalSec = Math.floor(audio.duration % 60);

    if (totalSec < 10) {
        totalSec = "0" + totalSec;
    }
    songTime.innerText = totalMin + ":" + totalSec;
});


// Autoplay song
audio.addEventListener('ended', function () {
    index++;
    if (index >= song.length) {
        index = 0;
    }
    loadSong(index);
    audio.play();
});