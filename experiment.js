
const jsPsych = initJsPsych({
    display_element: "experiment",

    on_finish: function() {
        console.table(jsPsych.data.get().values());
    }
});

const firstTrial = {
    type: jsPsychHtmlKeyboardResponse,
    stimulus: '<div class="stimulus" style="color: red;">RED</div>',
    choices: ["d", "f", "j", "k"],
    response_ends_trial: true
};

const secondTrial = {
    type: jsPsychHtmlKeyboardResponse,
    stimulus: '<div class="stimulus" style="color: blue;">GREEN</div>',
    choices: ["d", "f", "j", "k"],
    response_ends_trial: true
};

const thirdTrial = {
    type: jsPsychHtmlKeyboardResponse,
    stimulus: '<div class="stimulus" style="color: green;">GREEN</div>',
    choices: ["d", "f", "j", "k"],
    response_ends_trial: true
};

const timeline = [firstTrial, secondTrial, thirdTrial];

jsPsych.run(timeline);
