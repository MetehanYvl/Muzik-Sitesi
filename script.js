    const searchInput = document.getElementById("albumSearch");

    searchInput.addEventListener("input", () => {
        const value = searchInput.value.toLowerCase();

        document.querySelectorAll(".muzik-kart").forEach(kart => {
            const albumName = kart.querySelector("p").textContent.toLowerCase();

            if (albumName.includes(value)) {
                kart.style.display = "block";
            } else {
                kart.style.display = "none";
            }
        });
    });

    document.getElementById("randomBtn").addEventListener("click", () => {
        const albums = document.querySelectorAll('.muzik-kart');
        const random = albums[Math.floor(Math.random() * albums.length)];

        const albumName = random.querySelector("p").textContent;

        alert("🎵 Rastgele Albüm Önerisi:\n\n" + albumName);
    });

    document.querySelectorAll(".preview-btn").forEach(btn => {
    const audio = new Audio(btn.dataset.audio);
    let isPlaying = false;

    btn.addEventListener("click", () => {
        if (!isPlaying) {
            audio.currentTime = 0;
            audio.play();
            btn.textContent = "⏸ Durdur";
            isPlaying = true;
        } else {
            audio.pause();
            btn.textContent = "▶ Önizleme";
            isPlaying = false;
        }

        audio.onended = () => {
            btn.textContent = "▶ Önizleme";
            isPlaying = false;
        };
        });
    });
    
    