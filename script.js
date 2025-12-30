function insert(value) {
    document.getElementById("result").value += value;
}

function clearResult() {
    document.getElementById("result").value = "";
}

function del() {
    let val = document.getElementById("result").value;
    document.getElementById("result").value = val.slice(0, -1);
}

function calculate() {
    let exp = document.getElementById("result").value;
    document.getElementById("result").value = eval(exp);
}

// Scientific functions (Degree based)
function sin() {
    let val = document.getElementById("result").value;
    document.getElementById("result").value = Math.sin(val * Math.PI / 180);
}

function cos() {
    let val = document.getElementById("result").value;
    document.getElementById("result").value = Math.cos(val * Math.PI / 180);
}

function tan() {
    let val = document.getElementById("result").value;
    document.getElementById("result").value = Math.tan(val * Math.PI / 180);
}

function sqrt() {
    let val = document.getElementById("result").value;
    document.getElementById("result").value = Math.sqrt(val);
}

function power() {
    let val = document.getElementById("result").value;
    document.getElementById("result").value = Math.pow(val, 2);
}
