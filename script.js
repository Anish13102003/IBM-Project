function addRecommendation() {

    let message =
        document.getElementById("new_recommendation").value;

    if(message.trim() !== "") {

        let div = document.createElement("div");

        div.className = "recommendation";

        div.innerHTML = '"' + message + '"';

        document
        .getElementById("all_recommendations")
        .appendChild(div);

        document.getElementById("popup").style.display =
        "block";

        document.getElementById("new_recommendation")
        .value = "";
    }
}

function closePopup() {

    document.getElementById("popup").style.display =
    "none";
}