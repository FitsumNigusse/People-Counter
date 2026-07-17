let increas= document.getElementById("display")
let savedList = document.getElementById("shower")
let count=0
function increment(){
    count += 1
    increas.textContent = count
}
function decrease(){
    if(count>0){
        count = count -1
        increas.textContent = count

    }
    
}
function save(){
    let savedCount = " "+ increas.textContent + " - " 
    savedList.textContent += savedCount
    count = 0
    increas.textContent = count
    
}
function reset(){
    savedList.textContent = "Number of People Saved previous"
}