const jsPsych = initJsPsych({
    display_element: "experiment",

    on_finish: function() {

        const stroopData = jsPsych.data.get()
            .filter({task: "stroop"});

        console.table(stroopData.values());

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

function getKeyMapping() {
    return keyboardConfigurations[selectedConfiguration];
}

function getResponseKeys() {
    return Object.values(getKeyMapping());
}

const keyLabels = {
    d: "D",
    f: "F",
    j: "J",
    k: "K",

    ArrowUp: "↑",
    ArrowDown: "↓",
    ArrowLeft: "←",
    ArrowRight: "→"
};


function getMappingHTML() {

    const keyMapping = getKeyMapping();

    let html = `<div class="response-mapping ${selectedConfiguration}">`;

    for (const colour of colours) {

        const key = keyMapping[colour];

        const label = keyLabels[key];

        html += `
            <div class="response-option ${colour}">
                <div class="colour-circle"
                     style="background-color: ${colour};">
                </div>

                <div class="key-label">
                    ${label}
                </div>
            </div>
        `;
    }

    html += `</div>`;

    return html;
}


const congruentRepetitions = 12;

const incongruentRepetitions = 4;

// trial counters
let congruentCount = 0;
let incongruentCount = 0;

const configurationSelection = {
    type: jsPsychHtmlButtonResponse,

    stimulus: `
        <h1>Select your keyboard configuration duuuude</h1>

        <p>Choose the response layout you find most comfortable or nah.</p>
    `,

    choices: [
        "Letter keys (D, F, J, K)",
        "Arrow keys (↑, ↓, ←, →)"
    ],

    on_finish: function(data) {

        if (data.response === 0) {
            selectedConfiguration = "letters";
        } else if (data.response === 1) {
            selectedConfiguration = "arrows";
        }

        console.log("Selected configuration:", selectedConfiguration);
    }
};



const instructions = {
    type: jsPsychHtmlKeyboardResponse,

    stimulus: function() {
        return `
            <h1>Stroop Task Duuuude</h1>

            <p>You are gonna see a bunch of words with colours appear fam.</p>

            <p>make sure you select the colour of the word not the word of the colour stupid.</p>

            <div class="stimulus" style="color: blue;">RED</div>

            <p>This example, you should select blue not red, two twos.</p>

            ${getMappingHTML()}

            <p>Press SPACE to begin.</p>
        `;
    },

    choices: [" "],

    response_ends_trial: true
};

let trialNumber = 0;

function createTrial(word, ink) {
    return {
        type: jsPsychHtmlKeyboardResponse,
        stimulus: `<div class="stimulus" style="color: ${ink};">${word.toUpperCase()}</div>`,
        choices: getResponseKeys,
        response_ends_trial: true,
        prompt: getMappingHTML,
        on_finish: function(data) {

            trialNumber++;

            data.trial_number = trialNumber;

            data.key_pressed = data.response;

            data.keyboard_configuration = selectedConfiguration;

            data.correct = jsPsych.pluginAPI.compareKeys(
                data.response,
                getKeyMapping()[ink]
            );
        },
        data: {
            task: "stroop",
            word: word.toUpperCase(),
            ink_colour: ink,
            condition: word === ink ? "congruent" : "incongruent"
},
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

function getStroopData() {

    const rows = jsPsych.data.get()
        .filter({task: "stroop"})
        .values();

    return rows.map(function(row) {
        return {
            trial_number: row.trial_number,
            word: row.word,
            ink_colour: row.ink_colour,
            condition: row.condition,
            key_pressed: row.key_pressed,
            correct: row.correct,
            rt: row.rt,
            keyboard_configuration: row.keyboard_configuration
        };
    });
}

function convertToCSV(rows) {

    const headers = Object.keys(rows[0]);

    const csvRows = [headers.join(",")];

    for (const row of rows) {

        const values = headers.map(function(header) {
            return row[header];
        });

        csvRows.push(values.join(","));
    }

    return csvRows.join("\n");
}

function downloadCSV() {

    const rows = getStroopData();

    const csv = convertToCSV(rows);

    const blob = new Blob([csv], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "stroop_results.csv";

    document.body.appendChild(link);

    link.click();

    link.remove();

    setTimeout(function() {
        URL.revokeObjectURL(url);
    }, 1000);
}

const completionScreen = {
    type: jsPsychHtmlButtonResponse,

    stimulus: `
        <h1>You are done duuuude</h1>

        <p>Click the button below to download your results. If you feel like it I guess....</p>
    `,

    choices: ["Download CSV"],

    on_finish: function() {
        downloadCSV();
    }
};

const fullTimeline = [
    configurationSelection,
    instructions,
    ...randomizedTimeline,
    completionScreen
];

jsPsych.run(fullTimeline);