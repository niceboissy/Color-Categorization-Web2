// 너가 만든 모델의 직접 URL 사용!
const modelURL = "https://teachablemachine.withgoogle.com/models/tx6xhvJbs/model.json";
const metadataURL = "https://teachablemachine.withgoogle.com/models/tx6xhvJbs/metadata.json";

let model, webcam, labelContainer;
let maxPredictions;

async function init() {
    model = await tmImage.load(modelURL, metadataURL);
    maxPredictions = model.getTotalClasses();

    webcam = new tmImage.Webcam(200, 200, true); // 200x200 픽셀, 좌우반전
    await webcam.setup();
    await webcam.play();
    document.getElementById("webcam-container").appendChild(webcam.canvas);

    labelContainer = document.getElementById("label-container");
    for (let i = 0; i < maxPredictions; i++) {
        labelContainer.appendChild(document.createElement("div"));
    }
    window.requestAnimationFrame(loop);
}

async function loop() {
    webcam.update();
    await predict();
    window.requestAnimationFrame(loop);
}

async function predict() {
    const prediction = await model.predict(webcam.canvas);
    for (let i = 0; i < maxPredictions; i++) {
        const className = prediction[i].className;
        const probability = prediction[i].probability.toFixed(2);
        labelContainer.childNodes[i].innerHTML = `${className}: ${probability}`;
    }
}

document.getElementById("start-button").addEventListener("click", init);
