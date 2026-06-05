let total = 0;

function f1() {
    document.getElementById("res").innerHTML = "<b>1)15+15=</b>";

    let value = document.getElementById("inp1").value;
    let res1 = document.getElementById("res1");

    if (value == 30) {
        res1.innerHTML = "+10";
        total += 10;
    } else {
        res1.innerHTML = "0";
    }

    document.getElementById("total").innerHTML = total;
}
function f2() {
    document.getElementById("res").innerHTML = "<b>2)10+2=</b>";

    let value = document.getElementById("inp1").value;
    let res1 = document.getElementById("res1");

    if (value == 12) {
        res1.innerHTML = "+10";
    }
    if (value == 12) {
        res1.innerHTML = "+10";
        total += 10;
    } else {
        res1.innerHTML = "0";
    }

    document.getElementById("total").innerHTML = total;
}
function f3() {
    document.getElementById("res").innerHTML = "<b>3)90+30=</b>";

    let value = document.getElementById("inp1").value;
    let res1 = document.getElementById("res1");

    if (value == 120) {
        res1.innerHTML = "+10";
        total += 10;
    }
    else {
        res1.innerHTML = "0";
    }
    document.getElementById("total").innerHTML = total;
}
function f4() {
    document.getElementById("res").innerHTML = "<b>4)20+40=</b>";

    let value = document.getElementById("inp1").value;
    let res1 = document.getElementById("res1");

    if (value == 60) {
        res1.innerHTML = "+10";
        total += 10;
    }
    else {
        res1.innerHTML = "0";
    }
    document.getElementById("total").innerHTML = total;
}
function f5() {
    document.getElementById("res").innerHTML = "<b>5)5*5=</b>";

    let value = document.getElementById("inp1").value;
    let res1 = document.getElementById("res1");

    if (value == 25) {
        res1.innerHTML = "+10";
        total += 10;
    }
    else {
        res1.innerHTML = "0";
    }
    document.getElementById("total").innerHTML = total;
}
function f6() {
    document.getElementById("res").innerHTML = "<b>6)16+14=</b>";

    let value = document.getElementById("inp1").value;
    let res1 = document.getElementById("res1");

    if (value == 30) {
        res1.innerHTML = "+10";
        total += 10;
    }
    else {
        res1.innerHTML = "0";
    }
    document.getElementById("total").innerHTML = total;
}
function f7() {
    document.getElementById("res").innerHTML = "<b>7)32+4=</b>";

    let value = document.getElementById("inp1").value;
    let res1 = document.getElementById("res1");

    if (value == 36) {
        res1.innerHTML = "+10";
        total += 10;
    }
    else {
        res1.innerHTML = "0";
    }
    document.getElementById("total").innerHTML = total;
}
function f8() {
    document.getElementById("res").innerHTML = "<b>8)73+2=</b>";

    let value = document.getElementById("inp1").value;
    let res1 = document.getElementById("res1");

    if (value == 75) {
        res1.innerHTML = "+10";
        total += 10;
    }
    else {
        res1.innerHTML = "0";
    }
    document.getElementById("total").innerHTML = total;
}
function f9() {
    document.getElementById("res").innerHTML = "<b>9)900+400=</b>";

    let value = document.getElementById("inp1").value;
    let res1 = document.getElementById("res1");

    if (value == 1300) {
        res1.innerHTML = "+10";
        total += 10;
    }
    else {
        res1.innerHTML = "0";
    }
    document.getElementById("total").innerHTML = total;
}
function f10() {
    document.getElementById("res").innerHTML = "<b>10)30+30=</b>";

    let value = document.getElementById("inp1").value;
    let res1 = document.getElementById("res1");

    if (value == 60) {
        res1.innerHTML = "+10";
        total += 10;
    }
    else {
        res1.innerHTML = "0";
    }
    document.getElementById("total").innerHTML = total;

}

function f11() {
    document.getElementById('res').innerHTML = total;
    if (total > 10) {
        res1.innerHTML = "Прошли";
    }
    else if (total < 70) {
        res1.innerHTML = "Не прошли";
    }
}



















//getElementsByClassName("res")[0] обращение чере class а не id