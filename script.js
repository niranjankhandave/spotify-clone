console.log("Welcome to spotify")
// Initialize the variables
let songIndex = 0;
let audioElement = new Audio('1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let songsItem = Array.from(document.getElementsByClassName('songItem'));
let songs = [
    {songName:"Starboy", filePath:"1.mp3", coverpath: "starboy.jpg" },
    {songName:"Die_with_a_Smile", filePath:"2.mp3", coverpath: "Die_with_a_Smile.png" },
    {songName:"k_Bagal_me_Chand_hoga", filePath:"3.mp3", coverpath: "Ik_Bagal_me_Chand_hoga.jpg" },
    {songName:"the _NIghts", filePath:"4.mp3", coverpath: "the _NIghts.jpeg" },
    {songName:"Ishq_de_Baajiyaan", filePath:"5.mp3", coverpath: "Ishq_de_Baajiyaan.jpeg" },
    {songName:"perfect", filePath:"6.mp3", coverpath: "perfect.jpg" },
    {songName:"Saazni", filePath:"7.mp3", coverpath: "Saazni.jpg" }

]

songsItem.forEach((element, i) => {
    console.log(element, i);
    element.getElementByTagName("img")[0].src = songs[i].coverpath;
    element.getElementByClassName("songName")[0].innerText = songs[i].songName;
})
// audioElement.play();

 //handle play/pause click
 masterPlay.addEventListener('click', ()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        gif.style.opacity =1;
    }
    else{
        audioElement.pause();
        masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle');
          gif.style.opacity =0;
    }
 })

//listen to Events
audioElement.addEventListener('timeupdate', ()=>{
    console.log('timeupdate');
    // Update Seekbar
    progress = parseInt((audioElement.currentTime/audioElement.duration)*100);
    console.log(progress);
    myProgressBar.value = progress;
})

myProgressBar.addEventListener('change', ()=>{
    audioElement.currentTime = myProgressBar.value * audioElement.duration/100;
})

const makeAllPlays = ()=>{
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
        element.classList.remove('fa-pause-circle');
        element.classList.add('fa-play-circle');
    })
}


Array.from(document.getElementsByClassName('songitemPlay')).forEach((element) => {
    element.addEventListener('click', (e) => {
        console.log(e.target);
        makeAllPlays();
        songIndex = parseInt(e.target.id) -1; 
        e.target.classList.remove('fa-play-circle');
        e.target.classList.add('fa-pause-circle');
        audioElement.src = songs[songIndex].filePath; 

        audioElement.currentTime = 0;
        audioElement.play();

        // Update the master play button
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        gif.style.opacity = 1; // Show the gif
    })
})