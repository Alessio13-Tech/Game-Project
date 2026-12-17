
const videos = document.querySelectorAll("video");

videos.forEach(video => {

    video.addEventListener("play", () => {

        videos.forEach(otherVideo => {

            if (otherVideo !== video) {
                otherVideo.pause();
            }

        });

        video.classList.add("playing");

    });

    video.addEventListener("pause", () => {
        video.classList.remove("playing");
    });

    video.addEventListener("ended", () => {
        video.classList.remove("playing");
    });

});
