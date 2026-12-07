
const songs = [
    {
        id: 1,
        title: "Balkan Girl",
        artist: "Dhanda Nyoliwala",
        album: "Your Music",
        url: `./Music/${encodeURIComponent("Balkan Girl - Dhanda Nyoliwala 320 Kbps.mp3")}`,
        emoji: "🎵",
        colors: ["#173b65", "#6b3e83"]
    },
    {
        id: 2,
        title: "Do Numbari",
        artist: "Mirzapur The Movie",
        album: "Your Music",
        url: `./Music/${encodeURIComponent("Do Numbari  - Mirzapur The Movie 320 Kbps.mp3")}`,
        emoji: "🎵",
        colors: ["#b66b32", "#e8c46b"]
    },
    {
        id: 3,
        title: "Forever",
        artist: "Dhanda Nyoliwala",
        album: "Your Music",
        url: `./Music/${encodeURIComponent("Forever - Dhanda Nyoliwala 320 Kbps.mp3")}`,
        emoji: "🎵",
        colors: ["#27665b", "#8dba8a"]
    },
    {
        id: 4,
        title: "Ishq Bawla",
        artist: "Dhanda Nyoliwala",
        album: "Your Music",
        url: `./Music/${encodeURIComponent("Ishq Bawla - Dhanda Nyoliwala 320 Kbps.mp3")}`,
        emoji: "🎵",
        colors: ["#642c55", "#b65e83"]
    },
    {
        id: 5,
        title: "Maruti",
        artist: "Dhanda Nyoliwala",
        album: "Your Music",
        url: `./Music/${encodeURIComponent("Maruti - Dhanda Nyoliwala 320 Kbps.mp3")}`,
        emoji: "🎵",
        colors: ["#286c86", "#89c5c9"]
    },
    {
        id: 6,
        title: "Nobody Came",
        artist: "Dhanda Nyoliwala",
        album: "Your Music",
        url: `./Music/${encodeURIComponent("Nobody Came - Dhanda Nyoliwala 320 Kbps.mp3")}`,
        emoji: "🎵",
        colors: ["#664d38", "#c6a477"]
    },
    {
        id: 7,
        title: "Not Guilty",
        artist: "Unknown Artist",
        album: "Your Music",
        url: `./Music/${encodeURIComponent("Not Guilty 320 Kbps.mp3")}`,
        emoji: "🎵",
        colors: ["#a43e43", "#e18c62"]
    },
    {
        id: 8,
        title: "Shree Hanuman Chalisa",
        artist: "Hariharan",
        album: "Your Music",
        url: `./Music/${encodeURIComponent("Shree_Hanuman_Chalisa.mp3")}`,
        emoji: "🎵",
        colors: ["#234b85", "#6b9acb"]
    },
    {
        id: 9,
        title: "Surrey BC",
        artist: "Dhanda Nyoliwala",
        album: "Your Music",
        url: `./Music/${encodeURIComponent("Surrey BC - Dhanda Nyoliwala 320 Kbps.mp3")}`,
        emoji: "🎵",
        colors: ["#493a83", "#ce7195"]
    },
    {
        id: 10,
        title: "Tension",
        artist: "Dhanda Nyoliwala",
        album: "Your Music",
        url: `./Music/${encodeURIComponent("Tension - Dhanda Nyoliwala 320 Kbps.mp3")}`,
        emoji: "🎵",
        colors: ["#234b85", "#6b9acb"]
    },
    {
        id: 11,
        title: "Vomit On Paper",
        artist: "Dhanda Nyoliwala",
        album: "Your Music",
        url: `./Music/${encodeURIComponent("Vomit On Paper - Dhanda Nyoliwala 320 Kbps.mp3")}`,
        emoji: "🎵",
        colors: ["#286c86", "#89c5c9"]
    }
];

let playlists = [
    { name: "Daily Mix", ids: [1, 2, 4], emoji: "☀️" },
    { name: "Chill Vibes", ids: [3, 5, 6], emoji: "🌿" },
    { name: "Late Night", ids: [1, 4, 8], emoji: "🌙" }
];

let currentSong = null;
let likedSongs = [];
let isPlaying = false;
let shuffle = false;
let repeat = false;
let activePlaylist = null;

const audio = document.getElementById("audioPlayer");

const $ = id => document.getElementById(id);

function artStyle(song) {
    return `background:linear-gradient(135deg,${song.colors[0]},${song.colors[1]})`;
}

function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    return `${mins}:${String(secs).padStart(2, "0")}`;
}

function renderSong(song, index) {
    return `
        <div class="song-row">
            <span>${index + 1}</span>

            <div class="song-art" style="${artStyle(song)}">
                ${song.emoji}
            </div>

            <div class="song-info">
                <h4>${song.title}</h4>
                <p>${song.artist}</p>
            </div>

            <span>${song.album}</span>

            <button class="like-btn ${likedSongs.includes(song.id) ? "liked" : ""}"
                onclick="toggleLike(${song.id})">
                ${likedSongs.includes(song.id) ? "♥" : "♡"}
            </button>

            <button class="add-playlist-btn"
                aria-label="Add ${song.title} to a playlist"
                title="Add to playlist"
                onclick="addToPlaylist(${song.id})">＋</button>

            <button onclick="playSong(${song.id})">▶</button>
        </div>
    `;
}

function renderCard(song) {
    return `
        <button class="album-card" onclick="playSong(${song.id})">
            <div class="album-art" style="${artStyle(song)}">
                ${song.emoji}
            </div>

            <h3>${song.title}</h3>
            <p>${song.artist}</p>
        </button>
    `;
}

function renderHome() {
    $("quickPicks").innerHTML = playlists.map((p, index) => `
        <button class="quick-card"
            onclick="openPlaylist(${index})">
            <span>${p.emoji} ${p.name}</span>
            <span>▶</span>
        </button>
    `).join("");

    $("albumGrid").innerHTML = songs.map(renderCard).join("");

    $("popularSongs").innerHTML = songs
        .map(renderSong)
        .join("");

    renderPlaylistSidebar();
}

function renderPlaylistSidebar() {
    $("playlistList").innerHTML = playlists.map((p, index) => `
        <button onclick="openPlaylist(${index})">
            ${p.emoji} ${p.name}
        </button>
    `).join("");
}

function playSong(id) {
    const song = songs.find(s => s.id === id);

    if (!song) return;

    currentSong = song;
    audio.src = song.url;
    audio.load();

    audio.play()
        .then(() => {
            isPlaying = true;
            updatePlayer();
        })
        .catch(() => {
            alert("Unable to play audio. Check your internet connection.");
        });

    updatePlayer();
}

function updatePlayer() {
    if (!currentSong) return;

    $("currentTitle").textContent = currentSong.title;
    $("currentArtist").textContent = currentSong.artist;
    $("currentArt").textContent = currentSong.emoji;
    $("currentArt").style = artStyle(currentSong);

    $("playBtn").textContent = isPlaying ? "Ⅱ" : "▶";

    $("likeCurrent").textContent =
        likedSongs.includes(currentSong.id) ? "♥" : "♡";

    $("likeCurrent").classList.toggle(
        "liked",
        likedSongs.includes(currentSong.id)
    );
}

function togglePlayback() {
    if (!currentSong) {
        playSong(songs[0].id);
        return;
    }

    if (audio.paused) {
        audio.play();
        isPlaying = true;
    } else {
        audio.pause();
        isPlaying = false;
    }

    updatePlayer();
}

function nextSong() {
    if (!currentSong) return;

    let index = songs.findIndex(s => s.id === currentSong.id);

    index = shuffle
        ? Math.floor(Math.random() * songs.length)
        : (index + 1) % songs.length;

    playSong(songs[index].id);
}

function previousSong() {
    if (!currentSong) return;

    if (audio.currentTime > 3) {
        audio.currentTime = 0;
        return;
    }

    let index = songs.findIndex(s => s.id === currentSong.id);

    index = (index - 1 + songs.length) % songs.length;

    playSong(songs[index].id);
}

function toggleLike(id) {
    if (likedSongs.includes(id)) {
        likedSongs = likedSongs.filter(songId => songId !== id);
    } else {
        likedSongs.push(id);
    }

    updatePlayer();
    renderHome();
    renderSearch($("searchInput").value);
    renderLibrary();
}

function addToPlaylist(songId) {
    if (playlists.length === 0) {
        alert("Create a playlist first using the ＋ button.");
        return;
    }

    const options = playlists
        .map((playlist, index) => `${index + 1}. ${playlist.name}`)
        .join("\n");
    const choice = prompt(`Add this song to which playlist?\n\n${options}\n\nEnter a number:`);

    if (choice === null) return;

    const playlistIndex = Number(choice.trim()) - 1;
    if (!Number.isInteger(playlistIndex) || playlistIndex < 0 || playlistIndex >= playlists.length) {
        alert("Enter a valid playlist number.");
        return;
    }

    const playlist = playlists[playlistIndex];
    if (playlist.ids.includes(songId)) {
        alert(`This song is already in "${playlist.name}".`);
        return;
    }

    playlist.ids.push(songId);
    renderLibrary();

    if (activePlaylist === playlistIndex && !$("playlistPage").classList.contains("hidden")) {
        openPlaylist(playlistIndex);
    }

    alert(`Added to "${playlist.name}".`);
}

function renderSearch(query = "") {
    const results = songs.filter(song =>
        `${song.title} ${song.artist} ${song.album}`
            .toLowerCase()
            .includes(query.toLowerCase())
    );

    $("searchResults").innerHTML = results.length
        ? results.map(renderSong).join("")
        : "<p class='muted'>No songs found.</p>";
}

function renderLibrary(filter = "all") {
    let content = "";

    if (filter === "all" || filter === "playlists") {
        content += playlists.map((p, index) => `
            <button class="album-card" onclick="openPlaylist(${index})">
                <div class="album-art" style="background:#285d42">
                    ${p.emoji}
                </div>
                <h3>${p.name}</h3>
                <p>Playlist · ${p.ids.length} songs</p>
            </button>
        `).join("");
    }

    if (filter === "all" || filter === "liked") {
        content += `
            <button class="album-card" onclick="showLiked()">
                <div class="album-art"
                    style="background:linear-gradient(135deg,#5635a2,#1b2856)">
                    ♥
                </div>
                <h3>Liked Songs</h3>
                <p>${likedSongs.length} songs</p>
            </button>
        `;
    }

    $("libraryContent").innerHTML = content;
}

function showLiked() {
    showPage("playlist");

    const liked = songs.filter(song => likedSongs.includes(song.id));

    $("playlistDetails").innerHTML = `
        <h2 class="section-title">♥ Liked Songs</h2>
        <p class="muted">${liked.length} songs</p>

        <div class="song-list">
            ${liked.map(renderSong).join("")}
        </div>
    `;
}

function openPlaylist(index) {
    activePlaylist = index;

    const playlist = playlists[index];

    const tracks = playlist.ids
        .map(id => songs.find(song => song.id === id))
        .filter(Boolean);

    showPage("playlist");

    $("playlistDetails").innerHTML = `
        <h2 class="section-title">
            ${playlist.emoji} ${playlist.name}
        </h2>

        <p class="muted">${tracks.length} songs</p>

        <div class="song-list">
            ${tracks.map(renderSong).join("")}
        </div>
    `;
}

function showPage(page) {
    document.querySelectorAll(".page").forEach(section => {
        section.classList.add("hidden");
    });

    const target = {
        home: "homePage",
        search: "searchPage",
        library: "libraryPage",
        playlist: "playlistPage"
    }[page];

    $(target).classList.remove("hidden");

    document.querySelectorAll(".nav-btn").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === page
        );
    });
}

// Navigation

document.querySelectorAll(".nav-btn").forEach(button => {
    button.addEventListener("click", () => {
        showPage(button.dataset.page);
    });
});

$("searchInput").addEventListener("focus", () => {
    showPage("search");
});

$("searchInput").addEventListener("input", event => {
    showPage("search");
    renderSearch(event.target.value);
});

// Player controls

$("playBtn").addEventListener("click", togglePlayback);
$("nextBtn").addEventListener("click", nextSong);
$("previousBtn").addEventListener("click", previousSong);

$("shuffleBtn").addEventListener("click", () => {
    shuffle = !shuffle;
    $("shuffleBtn").classList.toggle("liked", shuffle);
});

$("repeatBtn").addEventListener("click", () => {
    repeat = !repeat;
    audio.loop = repeat;
    $("repeatBtn").classList.toggle("liked", repeat);
});

$("likeCurrent").addEventListener("click", () => {
    if (currentSong) toggleLike(currentSong.id);
});

$("exploreBtn").addEventListener("click", () => {
    showPage("search");
    renderSearch();
});

// Audio progress

audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;

    $("progressBar").value =
        (audio.currentTime / audio.duration) * 100;

    $("currentTime").textContent = formatTime(audio.currentTime);
    $("duration").textContent = formatTime(audio.duration);
});

$("progressBar").addEventListener("input", event => {
    if (!audio.duration) return;

    audio.currentTime =
        (event.target.value / 100) * audio.duration;
});

$("volume").addEventListener("input", event => {
    audio.volume = Number(event.target.value);
});

audio.addEventListener("ended", () => {
    if (!repeat) nextSong();
});

audio.addEventListener("play", () => {
    isPlaying = true;
    updatePlayer();
});

audio.addEventListener("pause", () => {
    isPlaying = false;
    updatePlayer();
});

// Playlist management

$("newPlaylist").addEventListener("click", () => {
    const name = prompt("Enter your playlist name:");

    if (!name || !name.trim()) return;

    playlists.push({
        name: name.trim(),
        ids: [],
        emoji: "🎵"
    });

    renderPlaylistSidebar();
    renderHome();
    renderLibrary();

    alert("Playlist created!");
});

$("back").addEventListener("click", () => showPage("home"));
$("forward").addEventListener("click", () => showPage("search"));
$("playlistBack").addEventListener("click", () => showPage("library"));

document.querySelectorAll(".filter").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".filter").forEach(b => {
            b.classList.remove("active");
        });

        button.classList.add("active");
        renderLibrary(button.dataset.filter);
    });
});

// Initialisation

audio.volume = 0.8;

renderHome();
renderSearch();
renderLibrary();
