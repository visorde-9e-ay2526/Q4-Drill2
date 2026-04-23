function determineHeatIndex () {
    let temperature = parseFloat(document.getElementById("temperature").value);
    let humidity = parseFloat(document.getElementById("humidity").value);
    let heatIndex = temperature + (0.33 * humidity) - 4; /*formula for calculating heat index*/

    /*criteria*/
    if (heatIndex <= 27) {
        window.alert("Comfortable/Cool");
    } else if (heatIndex > 27 && heatIndex <= 32) {
        window.alert("Warm");
    } else if (heatIndex > 32 && heatIndex <= 37) {
        window.alert("Hot");
    } else if (heatIndex > 37 && heatIndex <= 41) {
        window.alert("Very Hot/Caution");
    } else {
        window.alert("Extreme Heat/Danger");
    }
}