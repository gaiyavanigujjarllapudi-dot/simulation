let historyStack = [];

function visitPage() {
    let url = document.getElementById("urlInput").value;

    if (url === "") {
        document.getElementById("output").innerHTML = "Please enter a URL.";
        return;
    }

    historyStack.push(url);
    document.getElementById("output").innerHTML = "Visited: " + url;
    document.getElementById("urlInput").value = "";
}

function goBack() {
    if (historyStack.length === 0) {
        document.getElementById("output").innerHTML = "No pages to go back!";
        return;
    }

    let lastPage = historyStack.pop();
    document.getElementById("output").innerHTML = "Back from: " + lastPage;
}

function showCurrent() {
    if (historyStack.length === 0) {
        document.getElementById("output").innerHTML = "No current page!";
        return;
    }

    document.getElementById("output").innerHTML = 
        "Current Page: " + historyStack[historyStack.length - 1];
}

function showHistory() {
    if (historyStack.length === 0) {
        document.getElementById("output").innerHTML = "History is empty!";
        return;
    }

    let text = "<b>Full History:</b><br>";
    for (let i = historyStack.length - 1; i >= 0; i--) {
        text += (historyStack.length - i) + ". " + historyStack[i] + "<br>";
    }

    document.getElementById("output").innerHTML = text;
}
