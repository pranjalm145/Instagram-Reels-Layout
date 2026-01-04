const reels = [
  {
    ismuted: true,
    ispaused:false,
    username: "pranjal_coder",
    likeCount: 1200,
    isLiked: true,
    commentCount: 150,
    caption: "Code. Debug. Repeat. 💻",
    video: "./video/video1.mp4",
    userprofile: "https://plus.unsplash.com/premium_photo-1671656349322-41de944d259b?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    shareCount: 25,
    isFollowed: true
  },
  {
    ismuted: true,
    ispaused:false,
    username: "travel_with_raj",
    likeCount: 8760,
    isLiked: false,
    commentCount: 310,
    caption: "Sunsets hit different 🌅",
    video: "./video/video2.mp4",
    userprofile: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    shareCount: 110,
    isFollowed: false
  },
  {
    ismuted: true,
    ispaused:false,
    username: "fitness.fit",
    likeCount: 4550,
    isLiked: true,
    commentCount: 200,
    caption: "No pain, no gain 💪",
    video: "./video/video3.mp4",
    userprofile: "https://images.unsplash.com/photo-1663550910447-e87c1d55d0ca?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    shareCount: 65,
    isFollowed: false
  },
  {
    ismuted: true,
    ispaused:false,
    username: "tech_updates",
    likeCount: 2230,
    isLiked: false,
    commentCount: 90,
    caption: "Latest AI breakthrough! 🤖",
    video: "./video/video4.mp4",
    userprofile: "https://images.unsplash.com/photo-1639149888905-fb39731f2e6c?q=80&w=1064&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    shareCount: 35,
    isFollowed: true
  },
  {
    ismuted: true,
    ispaused:false,
    username: "funnyvineclips",
    likeCount: 9999,
    isLiked: true,
    commentCount: 780,
    caption: "Try not to laugh challenge 😂",
    video: "./video/video5.mp4",
    userprofile: "https://images.unsplash.com/photo-1701615004837-40d8573b6652?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    shareCount: 200,
    isFollowed: true
  },
  {
    ismuted: true,
    ispaused:false,
    username: "foodielover",
    likeCount: 5420,
    isLiked: false,
    commentCount: 420,
    caption: "Best pasta in town 🍝",
    video: "./video/video1.mp4",
    userprofile: "https://images.unsplash.com/photo-1549473448-b11beaee2986?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    shareCount: 88,
    isFollowed: false
  },
  {
    ismuted: true,
    ispaused:false,
    username: "dance_vibes",
    likeCount: 7430,
    isLiked: true,
    commentCount: 330,
    caption: "Groove with me 🕺🔥",
    video: "./video/video2.mp4",
    userprofile: "https://images.unsplash.com/photo-1678286742832-26543bb49959?q=80&w=988&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    shareCount: 140,
    isFollowed: true
  },
  {
    ismuted: true,
    ispaused:false,
    username: "learn_uiux",
    likeCount: 1880,
    isLiked: false,
    commentCount: 70,
    caption: "UI is the silent ambassador of your brand 🎨",
    video: "./video/video3.mp4",
    userprofile: "https://images.unsplash.com/photo-1605993439219-9d09d2020fa5?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    shareCount: 12,
    isFollowed: false
  },
  {
    ismuted: true,
    ispaused:false,
    username: "gamerzone",
    likeCount: 6500,
    isLiked: true,
    commentCount: 500,
    caption: "Clutch moment 🎮🔥",
    video: "./video/video4.mp4",
    userprofile: "https://plus.unsplash.com/premium_photo-1670972316977-1eeaafa2fac8?q=80&w=1035&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    shareCount: 77,
    isFollowed: true
  },
  {
    ismuted: true,
    ispaused:false,
    username: "motivational_daily",
    likeCount: 4320,
    isLiked: false,
    commentCount: 155,
    caption: "Start where you are, use what you have, do what you can.",
    video: "./video/video5.mp4",
    userprofile: "https://images.unsplash.com/photo-1522556189639-b150ed9c4330?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    shareCount: 29,
    isFollowed: true
  }
];
const allReels = document.querySelector('.all-reels');

function addData() {
  let sum = '';
  reels.forEach(function (elem, idx) {
    sum += `<div class="reel">
                    <video id="${idx}" autoplay loop ${elem.ismuted ? 'muted' : ''} src="${elem.video}"></video>
                    <button id="${idx}" class="mute">
                      ${elem.ismuted ? '<i class="ri-volume-mute-fill"></i>' : '<i class="ri-volume-up-line"></i>'}
                    </button>
                    <button class="play-btn"><i class="ri-play-large-fill"></i></button>
                    <div class="bottom">
                        <div class="user">
                            <img src="${elem.userprofile}" alt="">
                            <h4>${elem.username}</h4>
                            <button id="${idx}" class="follow-btn">${elem.isFollowed ? 'Unfollow' : 'Follow'}</button>
                        </div>
                        <h3>${elem.caption}</h3>
                    </div>
                    <div class="right">
                        <div id="${idx}" class="like">
                            <h4 class="like-icon">${elem.isLiked ? '<i class=" love ri-heart-3-fill"></i>' : '<i class="ri-heart-3-line"></i>'}</h4>
                            <h6>${elem.likeCount}</h6>
                        </div>
                        <div class="comment">
                            <h4 class="comment-icon"><i class="ri-chat-3-line"></i></h4>
                            <h6>${elem.commentCount}</h6>
                        </div>
                        <div class="share">
                            <h4 class="share-icon"><i class="ri-share-forward-line"></i></h4>
                            <h6>${elem.shareCount}</h6>
                        </div>
                        <div class="menu">
                            <h4 class="menu-icon"><i class="ri-more-2-fill"></i></h4>
                        </div>
                    </div>
                </div>`;
  });
  allReels.innerHTML = sum;
}
addData();

allReels.addEventListener('click', function (dets) {
  if(dets.target.tagName === 'VIDEO'){
    const playBtn = dets.target.parentElement.querySelector('.play-btn');
    if(reels[dets.target.id].ispaused){
      playBtn.style.display = 'none';
      reels[dets.target.id].ispaused = false;
      dets.target.play();
    }
    else{
      playBtn.style.display = 'block';
      reels[dets.target.id].ispaused = true;
      dets.target.pause();
    }
  }
  if (dets.target.className === 'like') {
    if (!reels[dets.target.id].isLiked) {
      reels[dets.target.id].likeCount++;
      reels[dets.target.id].isLiked = true;
    }
    else {
      reels[dets.target.id].likeCount--;
      reels[dets.target.id].isLiked = false;
    }
    addData();
  }
  if (dets.target.className === 'follow-btn') {
    if (reels[dets.target.id].isFollowed) {
      reels[dets.target.id].isFollowed = false;
    }
    else {
      reels[dets.target.id].isFollowed = true;
    }
    addData();
  }
  if(dets.target.className === 'mute') {
    if (reels[dets.target.id].ismuted) {
      reels[dets.target.id].ismuted = false;
    }
    else {
      reels[dets.target.id].ismuted = true;
    }
    addData();
  }
})

allReels.addEventListener('scroll',function(dets){
  const videos = document.querySelectorAll('video');
  videos.forEach(function(video,idx){
    reels[idx].ismuted = true;
    video.muted = true;
  })
  addData();
})