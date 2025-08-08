function playBeep(type) {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    // Set frequency and duration based on result type
    let freq = 440, duration = 0.3;
    if (type === "win") {
        freq = 880; // High beep
    } else if (type === "lose") {
        freq = 220; // Low beep
    } else if (type === "tie") {
        freq = 440; // Middle beep
    }

    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.value = 0.2;

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);

    osc.onended = () => ctx.close();
}

function playSound(result) {
    const res = result.toLowerCase();
    if (res.includes("win")) {
        playBeep("win");
    } else if (res.includes("loose")) {
        playBeep("lose");
    } else if (res.includes("tie")) {
        playBeep("tie");
    }
}
