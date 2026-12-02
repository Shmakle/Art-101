let count = 0

let InfoButton = {
    Code_name: "MAD",
    Name:"Hermin",
    Species: "Human?",
    FavoriteFood: "Synthisized meats",
    Home: "The Lab",
    Moods: ["Intrigued", "static", "hungry", "confused"],
    Goal: "Sucsesfully make a doppleganger"
};
//dunno how to make this loop, after a bit its just undifined
$("#crazyG").click(function () {

    count = count + 1;

    let arrayPosition = count - 1;
    let currentMood = InfoButton.Moods[arrayPosition];
    let message = "Im feeling " + currentMood + ".";
    
    message = message + "<p>Oh... name's " + InfoButton.Code_name + "... what?.</p>";
    message = message + "<p>What am I? I look " + InfoButton.Species + ". Is that what i look like to you?.</p>";
    message = message + "<p>I usually eat " + InfoButton.FavoriteFood + ". Its quck and easy.</p>";
    message = message + "<p>Im aiming to " + InfoButton.Goal + ". Its a difficult task, but I think im close!<p>";
    message = message + "<p>I live here in " + InfoButton.Home + ", Its a relly good spot. </p>";
    $("#output").html(message);

    console.log(count);
    console.log(arrayPosition);
    console.log(currentMood);

   
});

//this keeps the list possition while getting rid of the text when i click off (found this on google)
$("#crazyG").closest("button").on("click", function (event) {
    event.stopPropagation();

});

$(document).on("click", function () {
    $("#output").empty();
});