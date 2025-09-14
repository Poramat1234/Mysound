    const birdSound = document.getElementById("birdSound");
    let isPlaying = false;

    function birdplay() {
        if (isPlaying) {
            birdSound.pause();
        } else {
            birdSound.play();
        }
        isPlaying = !isPlaying;
    }

    function birdVolume(val) {
        birdSound.volume = val;
    }

    const FireSound = document.getElementById("FireSound");
    function fireplay() {
        if (isPlaying) {
            FireSound.pause();
        } else {
            FireSound.play();
        }
        isPlaying = !isPlaying;
    }
    function fireVolume(val) {
        FireSound.volume = val;
    }

    const NightSound = document.getElementById("NightSound");
    function nightplay() {
        if (isPlaying) {
            NightSound.pause();
        } else {
            NightSound.play();
        }
        isPlaying = !isPlaying;
    }
    function nightVolume(val) {
        NightSound.volume = val;
    }

    const RainSound = document.getElementById("RainSound");
    function rainplay() {
        if (isPlaying) {
            RainSound.pause();
        } else {
            RainSound.play();
        }
        isPlaying = !isPlaying;
    }
    function rainVolume(val) {
        RainSound.volume = val;
    }

    const ThunderSound = document.getElementById("ThunderSound");
    function thunderplay() {
        if (isPlaying) {
            ThunderSound.pause();
        } else {
            ThunderSound.play();
        }
        isPlaying = !isPlaying;
    }
    function thunderVolume(val) {
        ThunderSound.volume = val;
    }
