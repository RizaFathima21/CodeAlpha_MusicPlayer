// Get HTML Elements

const audio = document.getElementById("audio");

const title = document.getElementById("song-title");

const artist = document.getElementById("artist");

const playBtn = document.getElementById("play-btn");

const previousBtn = document.getElementById("previous-btn");

const nextBtn = document.getElementById("next-btn");

const progress = document.getElementById("progress");

const currentTime = document.getElementById("current-time");

const duration = document.getElementById("duration");

const volume = document.getElementById("volume");

const fileInput = document.getElementById("file-input");

const playlist = document.getElementById("playlist");


// Variables

let songs = [];

let songIndex = 0;

let currentURL = null;


// Choose Songs From Device

fileInput.addEventListener("change", function () {

    const selectedFiles = Array.from(fileInput.files);

    if (selectedFiles.length === 0) {
        return;
    }

    // Release previous audio URLs

    if (currentURL) {
        URL.revokeObjectURL(currentURL);
        currentURL = null;
    }

    audio.pause();

    // Store selected audio files

    songs = selectedFiles;

    songIndex = 0;

    loadSong(songIndex);

    playMusic();

});


// Load Song

function loadSong(index) {

    const song = songs[index];

    if (!song) return;

    if (currentURL) {

        URL.revokeObjectURL(currentURL);

    }

    currentURL = URL.createObjectURL(song);

    audio.src = currentURL;

    title.innerText = song.name.replace(/\.[^/.]+$/, "");

    artist.innerText = "Playing from your device";

    progress.value = 0;

    currentTime.innerText = "0:00";

    duration.innerText = "0:00";

    updatePlaylist();

}


// Play Music

function playMusic() {

    if (songs.length === 0) {

        alert("Please choose a song first!");

        return;

    }

    audio.play().catch(function () {

        alert("Unable to play this audio file. Please try another song.");

    });

}


// Pause Music

function pauseMusic() {

    audio.pause();

}


// Play and Pause

function playPause() {

    if (audio.paused) {

        playMusic();

    } else {

        pauseMusic();

    }

}


// Next Song

function nextSong() {

    if (songs.length === 0) return;

    songIndex++;

    if (songIndex >= songs.length) {

        songIndex = 0;

    }

    loadSong(songIndex);

    playMusic();

}


// Previous Song

function previousSong() {

    if (songs.length === 0) return;

    songIndex--;

    if (songIndex < 0) {

        songIndex = songs.length - 1;

    }

    loadSong(songIndex);

    playMusic();

}


// Format Time

function formatTime(time) {

    if (!Number.isFinite(time)) return "0:00";

    let minutes = Math.floor(time / 60);

    let seconds = Math.floor(time % 60);

    return minutes + ":" + String(seconds).padStart(2, "0");

}


// Update Progress Bar

audio.addEventListener("timeupdate", function () {

    if (Number.isFinite(audio.duration)) {

        progress.max = audio.duration;

        progress.value = audio.currentTime;

        currentTime.innerText =
            formatTime(audio.currentTime);

        duration.innerText =
            formatTime(audio.duration);

    }

});


// Update Duration When Song Loads

audio.addEventListener("loadedmetadata", function () {

    duration.innerText = formatTime(audio.duration);

});


// Seek Music

progress.addEventListener("input", function () {

    if (Number.isFinite(audio.duration)) {

        audio.currentTime = Number(progress.value);

    }

});


// Volume Control

volume.addEventListener("input", function () {

    audio.volume = Number(volume.value);

});


// Automatically Play Next Song

audio.addEventListener("ended", function () {

    nextSong();

});


// Update Play Button

audio.addEventListener("play", function () {

    playBtn.innerText = "⏸";

});

audio.addEventListener("pause", function () {

    playBtn.innerText = "▶";

});


// Display Playlist

function updatePlaylist() {

    playlist.innerHTML = "";

    songs.forEach(function (song, index) {

        const li = document.createElement("li");

        li.innerText = song.name;

        if (index === songIndex) {

            li.classList.add("active");

        }

        li.addEventListener("click", function () {

            songIndex = index;

            loadSong(songIndex);

            playMusic();

        });

        playlist.appendChild(li);

    });

}


// Button Events

playBtn.addEventListener("click", playPause);

nextBtn.addEventListener("click", nextSong);

previousBtn.addEventListener("click", previousSong);


// Set Initial Volume

audio.volume = 1;

