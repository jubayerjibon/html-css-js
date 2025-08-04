const scrollAmount = 200; // adjust scroll step

let ul = document.getElementsByClassName('song_list_cards_ul');
ul = Array.from(ul);
// console.log(ul);
ul.map((element, index) => {
    // console.log(element.id);
    let elem = document.getElementById(element.id);
    // console.log(index+ " "+ elem);
    const leftBtn = document.getElementById(`left_scroll_btn_${index+1}`);
    const rightBtn = document.getElementById(`right_scroll_btn_${index+1}`);
    // console.log(leftBtn);
    
    slideFun(elem, leftBtn, rightBtn)
    
});


function slideFun (elem, left, right) {
    left.addEventListener('click', () => {
        elem.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    right.addEventListener('click', () => {
        elem.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });
}


/* ---------- mobile menu js--------------- */
let hemBtn = document.querySelector('.mobile_menu_icon_div');
let closeBtn = document.querySelector('#mobile_menu_close');
// console.log(hemBtn);
let leftMenuDiv = document.getElementById('left');
hemBtn.addEventListener('click', () => {
    // alert("im");
    leftMenuDiv.classList.add('on');
});
closeBtn.addEventListener('click', () => {
    leftMenuDiv.classList.remove('on');
});



/* left library toggle */
let localLibShowBtn = document.querySelector('.song_list_open');
let songListPlate = document.querySelector('.song_list_div');
let isToggle = false;
localLibShowBtn.addEventListener('click', () => {
    isToggle = !isToggle;
    if(isToggle){
        localLibShowBtn.classList.add('on');
        songListPlate.classList.add('on');
    }else{
        localLibShowBtn.classList.remove('on');
        songListPlate.classList.remove('on');
    }
});


/* getting sog from local storage */
/* api call */
let currentSong = new Audio();
let allSongs = [];
let currFolder;
let basePath;

// assential function
function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(remainingSeconds).padStart(2, '0');

    return `${formattedMinutes}:${formattedSeconds}`;
}

function findAudioDuration(src) {
    return new Promise((resolve, reject) => {
        const audio = new Audio(src);

        audio.addEventListener("loadedmetadata", () => {
            resolve(audio.duration); // duration in seconds
        });

        audio.addEventListener("error", (e) => {
            reject("Failed to load audio: " + src);
        });
    });
}

async function getSongs(folder) {
    currFolder = folder;
    let a = await fetch(`/${folder}/`);
    let response = await a.text();
    
    let div = document.createElement("div");
    div.innerHTML = response;
    allSongs = []; // clear previous data
    let as = div.getElementsByTagName('a');
    for(const elem of as){        
        if(elem.href.endsWith(".weba")){
            // console.log(elem.href.split(`/${folder}/`));
            basePath = elem.href.split(`/${folder}/`)[0];
            allSongs.push(elem.href.split(`/${folder}/`)[1]);
        }
    }
    showSongeList(allSongs);

}

getSongs('songs');

// show songs in the list
function showSongeList(allSongs) {
    let songUrl = document.querySelector('.song_list');
    songUrl.innerHTML = "";  
    for(const song of allSongs){        
        let src = basePath+`/songs/`+song;
        let duration;
        findAudioDuration(src).then(dur => {
            duration = secondsToMinutesSeconds(dur);
            songUrl.innerHTML = songUrl.innerHTML +
                                `<li>
                                    <div class="song_list_left_div">
                                        <h5>${song.replaceAll("%20", " ")}</h5>
                                        <p>Description</p>
                                    </div>
                                    <div class="song_list_right_div">
                                        <span class="song_time">${duration}</span>
                                    </div>
                                </li>`;
        });
    }

}

// play music
const playMusic = (track, pause=false) => {
    let playerDiv = document.getElementsByClassName('song_player_botton_div')[0];
    playerDiv.classList.add("on");
    currentSong.src = `/${currFolder}/` + track;
    // console.log(currentSong.src);
    if(!pause){
        currentSong.play();
        let playBtn = document.getElementById("puse_song");
        playBtn.src = '/image/pause.svg';
    }
}

// pause music
const musicControl = ()=>{
    // add event listener to play/pause button
    let playBtn = document.getElementById("puse_song");
    playBtn.addEventListener('click', () => {
        if(currentSong.paused){
            currentSong.play();
            playBtn.src = '/image/pause.svg';
        }else{
            currentSong.pause();
            playBtn.src = '/image/play.svg';
        }
    });

    // next button event
    let nextBtn = document.getElementById("next_song");
    nextBtn.addEventListener('click', ()=>{
        currentSong.pause();
        // console.log(allSongs);
        // console.log(currentSong.src.split('/').slice(-1)[0]);
        
        let index = allSongs.indexOf(currentSong.src.split('/').slice(-1)[0]);
        // console.log(index);
        if((index+1) < allSongs.length){
            playMusic(allSongs[index+1]);
        }else{
            alert("There is no song in the next.");
        }

    });

    // previous button event
    let prevBtn = document.getElementById("prev_song");
    prevBtn.addEventListener('click', ()=>{
        currentSong.pause();
        let index = allSongs.indexOf(currentSong.src.split('/').slice(-1)[0]);
        
        if((index-1) >= 0){
            playMusic(allSongs[index-1]);
        }else{ 
            alert("There is no song in the pervious.");
        }
    });

    // listin to seekbar
    document.querySelector("#song_range").addEventListener("click", e => {
        let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
        document.querySelector(".circle").style.left = percent + "%";
        currentSong.currentTime = ((currentSong.duration) * percent) / 100
    });
    // time stamp update
    currentSong.addEventListener("timeupdate", () => {
        document.querySelector(".sitart_time").innerHTML = `${secondsToMinutesSeconds(currentSong.currentTime)}`
        document.querySelector(".end_time"). innerHTML = `${secondsToMinutesSeconds(currentSong.duration)}`;
    });
}


window.onload = () => {
    const songListArr = Array.from(document.querySelector(".song_list").getElementsByTagName("li"));
    // console.log(songListArr);
    
    songListArr.forEach(e => {
        e.addEventListener('click', elem => {
           playMusic(e.querySelector('.song_list_left_div').firstElementChild.innerHTML.trim());
        })
    });
    musicControl();
}




 