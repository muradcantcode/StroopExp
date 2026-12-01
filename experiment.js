const stimulus = document.querySelector(".stimulus");

function showStimulus(word, ink) {
    stimulus.textContent = word;
    stimulus.style.color = ink;
}

showStimulus("RED", "red");

document.addEventListener("keydown", function(event) {

    if (event.key === "d") {
        showStimulus("RED", "red");
    }

    else if (event.key === "f") {
        showStimulus("GREEN", "blue");
    }

    else if (event.key === "j") {
        showStimulus("BLUE", "green");
    }

    else if (event.key === "k") {
        showStimulus("RED", "yellow");
    }

});