function checkPassword() {
    const password = document.getElementById("passwordInput").value;
    const correctPassword = "150723";

    const wrongGif = document.getElementById("wrongGif");
    const correctGif = document.getElementById("correctGif");
    const errorMsg = document.getElementById("error");
    const fadeOverlay = document.getElementById("fade");

    // Hide GIFs first
    wrongGif.style.display = "none";
    correctGif.style.display = "none";

    if (password === correctPassword) {
        errorMsg.innerText = "";
        correctGif.style.display = "block"; // Show happy GIF

        // Start floating hearts
        createHearts();

        // Fade to black after 2.5 seconds
        setTimeout(() => {
            fadeOverlay.classList.add("show");
        }, 2500);

        // Redirect after fade
        setTimeout(() => {
            window.location.href = "home.html";
        }, 3500);
    } else {
        errorMsg.innerText = "❌ Incorrect password dummy, try again!";
        wrongGif.style.display = "block"; // Show sad GIF
        document.getElementById("passwordInput").value = "";
    }
}

function createHearts() {
    const heartInterval = setInterval(() => {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerText = "❤";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (Math.random() * 2 + 3) + "s";
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }, 200);

    // Stop hearts after 3 seconds
    setTimeout(() => clearInterval(heartInterval), 3000);
}