document.addEventListener("DOMContentLoaded", () => {
    updateSpotify();

    const iframes = document.querySelectorAll(".mp3Player iframe");
    console.log("found", iframes.length, "iframes");

    let loadedCount = 0;

    iframes.forEach((iframe) => {
        iframe.removeAttribute("loading"); // turns off lazy loading

        iframe.addEventListener("load", () => {
            loadedCount++;
            console.log("loaded", loadedCount, "of", iframes.length);
        }, { once: true });
    });
});


function openAlbum(num){
    document.querySelectorAll('.albumShowcase ol').forEach((ol, i) => {
        const isOpen = ol.style.display === 'flex';
        const isClicked = i + 1 === num;

        if(isOpen){
            ol.animate([{height: ol.getBoundingClientRect().height + 'px'}, {height: '0px'}], 300)
                .onfinish = () => ol.style.display = 'none';
        }
        else if(isClicked){
            ol.style.display = 'flex';
            const anim = ol.animate([{height: '0px'}, {height: ol.getBoundingClientRect().height + 'px'}], 500);

            function follow(){
                const overflow = ol.getBoundingClientRect().bottom - window.innerHeight + 20;
                if(overflow > 0) window.scrollBy(0, overflow);
                if(anim.playState === 'running') requestAnimationFrame(follow);
            }
            requestAnimationFrame(follow);
        }
    });
}

const mp3Cont = document.querySelector(".mp3Img");
let circleX = 0;

function updateSpotify(){
    const angle = (((circleX + 135) % 360) + 360) % 360 - 135;

    const GTA6 = document.querySelector(".embed.active")?.classList.remove("active");
    const Deadbeat = document.querySelector(`.embed.${Album[angle]}`)?.classList.add("active");
};

const Album = {
    "-135": "GTA6",
    "-90": "Deadbeat",
    "-45": "TheSlowRush",
    "0": "Currents",
    "45": "Lonerism",
    "90": "InnerSpeaker",
    "135": "SundownSyndrom",
    "180": "TameImpala"
};

window.addEventListener("keydown", (e) => {
    switch(e.key){
        case "ArrowLeft":
            rotateLeft();
            break;
        case "ArrowRight":
            rotateRight();
            break;
    };
});

function rotateRight(){
    console.log("right");
    circleX -= 45;
    rotate();
};

function rotateLeft(){
    console.log("left");
    circleX += 45;
    rotate();
};

function rotate(){
    mp3Cont.style.transform = `perspective(calc(var(--CircleSize) * 7)) rotateY(${circleX}deg)`;
    updateSpotify();
};


let circleXGal = 0;

const spinningImgs = document.querySelectorAll(".spinningImg1, .spinningImg2, .spinningImg3");

function rotateGal(){
    spinningImgs.forEach(img => {
        img.style.transform = `perspective(calc(var(--CircleSizeGal) * 7)) rotateY(${circleXGal}deg)`;
    });
    circleXGal += 0.15;
    requestAnimationFrame(rotateGal);
}

if(spinningImgs.length) rotateGal();



document.addEventListener("DOMContentLoaded", async () => {
    try {
        const response = await fetch('tour-dates.json');
        const toursData = await response.json();

        const tourRows = document.querySelectorAll('.tourGeneral');

        tourRows.forEach((row, index) => {
            const tourId = index + 1;
            row.dataset.tourId = tourId;

            const matchingTour = toursData.find(tour => tour.id == tourId);

            if(matchingTour) {
                row.querySelector('.tourDateP').textContent = matchingTour.date;

                row.querySelector('.tourPlaceP').textContent = `${matchingTour.venue}, ${matchingTour.city}`
            };
        });
    } catch(error) {
        console.error("Error loading tour data:", error);
    };
});