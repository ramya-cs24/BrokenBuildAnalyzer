function analyzeError() {
    let input = document.getElementById("errorInput").value;
    let result = document.getElementById("result");
function runPipeline() {
    let result = document.getElementById("result");

    result.innerText = "Pipeline Running...\nChecking Build...\nError Detected: NoSuchMethodError\nCause: Transitive Dependency Conflict";
}
    input = input.toLowerCase();

    if(input.includes("nosuchmethoderror")) {
        result.innerText = "Cause: Transitive dependency conflict";
    } else {
        result.innerText = "Check dependencies";
    }
}