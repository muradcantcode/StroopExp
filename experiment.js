const jsPsych = initJsPsych({
    display_element: "experiment",

    on_finish: function() {
        console.table(jsPsych.data.get().values());
    }
});

// globally defined (outside of variables)
// in case I want to change later

const colours = ["red", "blue", "green", "yellow"];

const responseKeys = ["d", "f", "j", "k"];

const congruentRepetitions = 3;

const incongruentRepetitions = 1;

// trial counters
let congruentCount = 0;
let incongruentCount = 0;

function createTrial(word, ink) {
    return {
        type: jsPsychHtmlKeyboardResponse,
        stimulus: `<div class="stimulus" style="color: ${ink};">${word.toUpperCase()}</div>`,
        choices: responseKeys,
        response_ends_trial: true
    };
}

const timeline = [];

for (const word of colours) {
    for (const ink of colours) {

        let repetitions;

        if (word === ink) {
            repetitions = congruentRepetitions;
        congruentCount += repetitions;
        } else {
            repetitions = incongruentRepetitions;
            incongruentCount += repetitions;
        }

        for (let i = 0; i < repetitions; i++) {
            timeline.push(createTrial(word, ink));
        }
    }
}

console.table(timeline);
console.log("Total trials:", timeline.length);
console.log("Congruent trials:", congruentCount);
console.log("Incongruent trials:", incongruentCount);
console.log("Total trials:", timeline.length);

const randomizedTimeline = jsPsych.randomization.shuffle(timeline);

console.table(randomizedTimeline);
console.log("Randomized trials:", randomizedTimeline.length);

jsPsych.run(randomizedTimeline);