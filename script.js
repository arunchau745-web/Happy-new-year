const newYear = new Date("January 1, 2027 00:00:00").getTime();

function updateCountdown() {

    const now = new Date().getTime();
    const distance = newYear - now;

    if(distance <= 0){

        document.getElementById("countdown").innerHTML = "";
        document.getElementById("message").innerHTML =
        "🎉 Happy New Year 2027! 🎉";

        clearInterval(timer);
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;
}

const timer = setInterval(updateCountdown, 1000);
updateCountdown();