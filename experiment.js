const jsPsych = initJsPsych({
    display_element: "experiment",

    on_finish: function() {
        console.table(jsPsych.data.get().values());
    }
});

// globally defined (outside of variables)
// in case I want to change later

const colours = ["red", "blue", "green", "yellow"];

const keyboardConfigurations = {
    letters: {
        red: "d",
        blue: "f",
        green: "j",
        yellow: "k"
    },

    arrows: {
        red: "ArrowUp",
        blue: "ArrowLeft",
        green: "ArrowDown",
        yellow: "ArrowRight"
    }
};

let selectedConfiguration = "letters";

const mappingHTML = `
    <div class="response-mapping">
        <span>${keyMapping.red.toUpperCase()} = Red</span>
        <span>${keyMapping.blue.toUpperCase()} = Blue</span>
        <span>${keyMapping.green.toUpperCase()} = Green</span>
        <span>${keyMapping.yellow.toUpperCase()} = Yellow</span>
    </div>
`;

const congruentRepetitions = 3;

const incongruentRepetitions = 1;

// trial counters
let congruentCount = 0;
let incongruentCount = 0;

const instructions = {
    type: jsPsychHtmlKeyboardResponse,

    stimulus: `
        <h1>Stroop Task Duuuude</h1>

        <p>You are gonna see a bunch of words with colours appear fam.</p>

        <p>make sure you select the colour of the word not the word of the colour stupid.</p>

        <div class="stimulus" style="color: blue;">RED</div>

        <p>This example, you should select blue not red, two twos.</p>

        ${mappingHTML}

        <p>Press SPACE to begin.</p>
    `,

    choices: [" "],

    response_ends_trial: true
};

function createTrial(word, ink) {
    return {
        type: jsPsychHtmlKeyboardResponse,
        stimulus: `<div class="stimulus" style="color: ${ink};">${word.toUpperCase()}</div>`,
        choices: responseKeys,
        response_ends_trial: true,
        prompt: mappingHTML,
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

const fullTimeline = [instructions, ...randomizedTimeline];

jsPsych.run(fullTimeline);