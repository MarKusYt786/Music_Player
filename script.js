const audio = document.getElementById('audio');
const playPauseButton = document.getElementById('play-pause-btn');
const rewindButton = document.getElementById('rewind-btn');
const forwardButton = document.getElementById('forward-btn');
const shuffleButton = document.getElementById('shuffle-btn');
const progressBar = document.getElementById('progress-bar');
const currentTimeDisplay = document.getElementById('current-time');
const durationDisplay = document.getElementById('duration');
const volumeBar = document.getElementById('volume-bar');
const searchBar = document.getElementById('search-bar');
const playlist = document.getElementById('playlist');
const musicPlayer = document.querySelector('.music-player');
const currentSongName = document.getElementById('current-song-name');
let currentSongIndex = 0;
let rewindClickCount = 0;

const songs = [

"music/Aasa Kooda_song.mp3",
"music/Adi Penne_song.mp3",
"music/Akh Lad Jaave_song.mp3",
"music/Amma Thodu Nanna Thodu_song.mp3",
"music/Anitha O Anitha_song.mp3",
"music/Anjuna (Radio Edit)_song.mp3",
"music/Anxmus-Music_song.mp3",
"music/Arcade x Milne Hai Mujhse Aayi_song.mp3",
"music/Arcade_song.mp3",
"music/Aruna O Andhala Amani_song.mp3",
"music/August Diaries_song.mp3",
"music/Aura Laila_song.mp3",
"music/Ayudha Pooja_song.mp3",
"music/Azeri Kavkaz_song.mp3",
"music/Baguntundhi Nuvvu Navvithe_song.mp3",
"music/Believer_song.mp3",
"music/Brasil la la la_song.mp3",
"music/Broken Angel_song.mp3",
"music/Bujji Thalli_song.mp3",
"music/Bussekki Vastavo_song.mp3",
"music/Chammak Challo_song.mp3",
"music/Chellakuttiye_song.mp3",
"music/Chitturu Chinnadana_song.mp3",
"music/Choopulatho Deepala_song.mp3",
"music/Chuttamalle_song.mp3",
"music/Da Da Da_song.mp3",
"music/Daavudi_song.mp3",
"music/DARIXACAQSAN_song.mp3",
"music/Darshana_song.mp3",
"music/Dernière Danse_song.mp3",
"music/Dheema_song.mp3",
"music/DŽANUM_song.mp3",
"music/Ee Manase_song.mp3",
"music/Ela Vachenamma_song.mp3",
"music/Emannavoo_song.mp3",
"music/Evaremi Antunna_song.mp3",
"music/Faded_song.mp3",
"music/Fearless_song.mp3",
"music/Fear_song.mp3",
"music/Frozen_song.mp3",
"music/Gajje Ghallumannado_song.mp3",
"music/Gundellonaa_song.mp3",
"music/Gusa Gusale_song.mp3",
"music/Hawa Hawa_song.mp3",
"music/Headlights_song.mp3",
"music/Hey Rangule_song.mp3",
"music/Idemitamma_song.mp3",
"music/Insane Nwantiti_song.mp3",
"music/Isa-andro_song.mp3",
"music/Island_song.mp3",
"music/Jarindamma Jarindamma_song.mp3",
"music/Jhalak Dikhla Ja_song.mp3",
"music/JUG JUG JEEVE_song.mp3",
"music/Kadhale Kadhale_song.mp3",
"music/Kannulo Unnavu_song.mp3",
"music/Khalouni N3ich_song.mp3",
"music/Kissik_song.mp3",
"music/Kosandra_song.mp3",
"music/Kushi Title Song_song.mp3",
"music/Lahore_song.mp3",
"music/Landscape_song.mp3",
"music/LIRANOV-Гюрза_song.mp3",
"music/London View (Radio Edit)_song.mp3",
"music/Lose Control_song.mp3",
"music/Love Me Like You Do_song.mp3",
"music/Love Nwantiti_song.mp3",
"music/Love Story_song.mp3",
"music/Love your voice_song.mp3",
"music/Manasulo madhuve_song.mp3",
"music/Masthana_song.mp3",
"music/Mellaga Karagani_song.mp3",
"music/METAMORPHOSIS 2_song.mp3",
"music/METAMORPHOSIS_song.mp3",
"music/MIDDLE OF THE NIGHT_song.mp3",
"music/Milne Hai Mujhse Aayi_song.mp3",
"music/Mortals_song.mp3",
"music/Na Roja Nuvve_song.mp3",
"music/NaaNaa Hyraanaa_song.mp3",
"music/Nashe si chadh gayi_song.mp3",
"music/Nee En Sarga Soundaryame_song.mp3",
"music/Neekoosam_song.mp3",
"music/Neethoney_song.mp3",
"music/NEON BLADE_song.mp3",
"music/Night Changes_song.mp3",
"music/Nuvve Nuvve_song.mp3",
"music/Nuvvunte_song.mp3",
"music/O Maahi_song.mp3",
"music/Oh Kaliki Rama Chilaka_song.mp3",
"music/On & On_song.mp3",
"music/On The Floor_song.mp3",
"music/Paadukuntu_song.mp3",
"music/Paduchu bangarama_song.mp3",
"music/Peelings_song.mp3",
"music/Pirai Thedum_song.mp3",
"music/Pushpa_song.mp3",
"music/Raa Macha Macha_song.mp3",
"music/Railin Oligal_song.mp3",
"music/RAPTURE_song.mp3",
"music/Road So Far_song.mp3",
"music/Saayon_song.mp3",
"music/Safari_song.mp3",
"music/Satyam Yemito_song.mp3",
"music/She Move It Like_song.mp3",
"music/Siggestundi Ninu Chustunte_song.mp3",
"music/Single Pasanga_song.mp3",
"music/Skechers_song.mp3",
"music/SLAY!_song.mp3",
"music/Somewhere Only We Know_song.mp3",
"music/Summertime Sadness_song.mp3",
"music/Theluse Theluse_song.mp3",
"music/Thu Go Jilla_song.mp3",
"music/Tourner Dans Le Vide_song.mp3",
"music/Tuesday(Radio Edit)_song.mp3",
"music/Tujh Bin(Instrumental)_song.mp3",
"music/Tum Hi Aana_song.mp3",
"music/Tum Hi Ho_ song.mp3",
"music/TUSE MILKE DIL KA HAI JO HAAL_song.mp3",
"music/Unstoppable_song.mp3",
"music/Wahran_song.mp3",
"music/Where Are You_song.mp3",
"music/Yalan_song.mp3",
"music/Yellae lama_song.mp3",
"music/Yeluko Nayaka_song.mp3",
"music/Yunt Music Bells_song.mp3",
"music/Без тебя я не я_song.mp3"

];

const colors = [
    '#ff6f61', '#61ffb8', '#61a7ff', '#d261ff', '#ff61d4'
];

document.addEventListener('DOMContentLoaded', () => {
    displayPlaylist(songs);
});

searchBar.addEventListener('input', (event) => {
    const searchTerm = event.target.value.toLowerCase();
    const filteredSongs = songs.filter(song => song.toLowerCase().includes(searchTerm));
    displayPlaylist(filteredSongs);
});

function displayPlaylist(songs) {
    playlist.innerHTML = '';
    if (songs.length > 0) {
        playlist.style.display = 'block';
        songs.forEach((path, index) => {
            const songItem = document.createElement('div');
            const songName = path.split('/').pop().split('.')[0].replace(/_/g, ' ');
            songItem.textContent = songName;
            songItem.classList.add('playlist-item');
            if (index === currentSongIndex) {
                songItem.classList.add('playing');
            }
            songItem.addEventListener('click', () => {
                currentSongIndex = songs.indexOf(path);
                playSong(path, songName);
            });
            playlist.appendChild(songItem);
        });
    } else {
        playlist.style.display = 'none';
    }
}

function playSong(path, songName) {
    audio.src = path;
    audio.play();
    playPauseButton.textContent = '⏸️';
    updatePlaylistUI();
    updateBackgroundColor();
    displayCurrentSongName(songName);
}

function displayCurrentSongName(songName) {
    currentSongName.textContent = `Playing: ${songName}`;
}

function updateBackgroundColor() {
    const color = colors[currentSongIndex % colors.length];
    musicPlayer.style.backgroundColor = color;
}

function updatePlaylistUI() {
    const playlistItems = document.querySelectorAll('.playlist-item');
    playlistItems.forEach((item, index) => {
        item.classList.toggle('playing', index === currentSongIndex);
    });
}

playPauseButton.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        playPauseButton.textContent = '⏸️';
    } else {
        audio.pause();
        playPauseButton.textContent = '▶️';
    }
});

rewindButton.addEventListener('click', () => {
    rewindClickCount += 1;
    setTimeout(() => {
        if (rewindClickCount === 1) {
            audio.currentTime = 0;
        } else if (rewindClickCount === 2) {
            currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
            const songPath = songs[currentSongIndex];
            const songName = songPath.split('/').pop().split('.')[0].replace(/_/g, ' ');
            playSong(songPath, songName);
        }
        rewindClickCount = 0;
    }, 250);
});

forwardButton.addEventListener('click', () => {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    const songPath = songs[currentSongIndex];
    const songName = songPath.split('/').pop().split('.')[0].replace(/_/g, ' ');
    playSong(songPath, songName);
});

shuffleButton.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * songs.length);
    currentSongIndex = randomIndex;
    const songPath = songs[currentSongIndex];
    const songName = songPath.split('/').pop().split('.')[0].replace(/_/g, ' ');
    playSong(songPath, songName);
});

audio.addEventListener('ended', () => {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    const songPath = songs[currentSongIndex];
    const songName = songPath.split('/').pop().split('.')[0].replace(/_/g, ' ');
    playSong(songPath, songName);
});

audio.addEventListener('timeupdate', () => {
    progressBar.value = (audio.currentTime / audio.duration) * 100;
    currentTimeDisplay.textContent = formatTime(audio.currentTime);
    if (audio.duration) {
        durationDisplay.textContent = formatTime(audio.duration);
    }
});

progressBar.addEventListener('input', () => {
    audio.currentTime = (progressBar.value / 100) * audio.duration;
});

volumeBar.addEventListener('input', () => {
    audio.volume = volumeBar.value;
});

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
}

playlist.style.display = 'none';
playlist.innerHTML = '';
