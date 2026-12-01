
const jsPsych = initJsPsych({
    display_element: "experiment",

    on_finish: function() {
        console.log(jsPsych.data.get().values());
    }
});
const firstTrial = {
    type: jsPsychHtmlKeyboardResponse,
    stimulus: '<div class="stimulus">RED</div>',
    choices: ["d", "f", "j", "k"],
    response_ends_trial: true
};

const timeline = [firstTrial];

jsPsych.run(timeline);
