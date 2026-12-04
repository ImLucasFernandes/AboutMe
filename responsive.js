                                                              
/**
 * Responsive portion of the website depending on user input and events. 
 */
//responsive title with mouse events
let title = document.querySelector("#titleSect");
let body = document.querySelector("#bodySect");
let colorButton = document.querySelector("#colorBlindButton");
let colorSwap = 0; //holds value for color blind mode
title.addEventListener("mouseover", function () {
    if (colorSwap === 0){
      title.style.backgroundColor = "#b1d182";
      title.style.color = "#688f4e";
    }
    else {
      title.style.backgroundColor = "#dee2e6";
      title.style.color = "#adb5bd";
    }
});
title.addEventListener("mouseout", function () {
    if (colorSwap === 0 ){
      title.style.backgroundColor = "#688f4e";
      title.style.color = "#b1d182";
    }
    else {      
      title.style.backgroundColor = "#adb5bd";
      title.style.color = "#dee2e6";
    }
});
//color blind mode function
colorButton.addEventListener("click", function () {
  if (colorSwap === 0) {
     body.style.backgroundColor = "#adb5bd";
     body.style.color = "#dee2e6";
     title.style.backgroundColor = "#adb5bd";
     title.style.color = "#dee2e6";
     for (let i = 0; i < sectionList.length; i++) {
        sectionList[i].style.backgroundColor = "#adb5bd";
        sectionList[i].style.color = "#dee2e6";
     }
     colorSwap = 1;
  }
  else
  {
     body.style.backgroundColor = "#688f4e";
     body.style.color = "#b1d182";
     title.style.backgroundColor = "#688f4e";
     title.style.color = "#b1d182";
     for (let i = 0; i < sectionList.length; i++) {
         sectionList[i].style.backgroundColor = "#688f4e";
         sectionList[i].style.color = "#b1d182";
     }
     colorSwap = 0;
  }
});
//creates a list of key terms and adds a click event to each one
let sectionList = document.querySelectorAll("#webDesign, #JS, #CSS, #JAVA, #cSharp, #python, #SQL, #PHP");
let explanationSection = document.querySelector("#explanationSect");
let moreInfo = document.querySelector("#moreInfo");
for (let i = 0; i < sectionList.length; i++) {
    sectionList[i].addEventListener("mouseover", function () { 
        if (colorSwap === 0){
           sectionList[i].style.backgroundColor = "#b1d182";
           sectionList[i].style.color = "#688f4e";
        }
        else {
          sectionList[i].style.backgroundColor = "#dee2e6";
          sectionList[i].style.color = "#adb5bd";
        }
    })
    sectionList[i].addEventListener("mouseout", function () { 
       if (colorSwap === 0 ){
          sectionList[i].style.backgroundColor = "#688f4e";
          sectionList[i].style.color = "#b1d182";
        }
        else {      
          sectionList[i].style.backgroundColor = "#adb5bd";
          sectionList[i].style.color = "#dee2e6";
        }
    })
    //currently have no experience with database development but convert to get/pull request after
    sectionList[i].addEventListener("click", function () {
        //moreInfo.innerHTML = "More info on: " + sectionList[i].textContent + explanations[sectionList[i].id];
        let params = "choice=" + sectionList[i].textContent;
        fetch("https://csunix.mohawkcollege.ca/~sa000969276/portfolio/explanations.php?"+params).then(resp => resp.text()).then(txt => moreInfo.innerHTML = txt)
    })
}
