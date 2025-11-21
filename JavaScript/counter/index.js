let count = 0;
let str = "";
function increment(){
    count = count+1;
    document.getElementById("count-el").innerText = count;
}
function reset(){
    count = 0;
    document.getElementById('count-el').innerText = count;
    str = "";
    document.getElementById("previous-entries").textContent = str;
}
function save(){
    if(count == 0) return;
    if(str == ""){
        str += "Previous entries: ";
        str += count;
    }
    else{
        str += " + ";
        str += count;
    }
    document.getElementById("previous-entries").innerText = str;
    count = 0;
    document.getElementById('count-el').innerText = count;

}