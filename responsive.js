                                                              
/**
 * Responsive portion of the website depending on user input and events. 
 */
//responsive title with mouse events
let title = document.querySelector("#titleSect");
let body = document.querySelector("#bodySect");
let colorButton = document.querySelector("#colorBlindButton");
let colorSwap = 0; //holds value for color blind mode
let dc1 = "#688f4e"; //default color 1
let dc2 = "#b1d182"; //default color 2
let cb1 = "#dee2e6"; //color blind color 1
let cb2 = "#000000"; //color blind color 2
title.addEventListener("mouseover", function () {
    if (colorSwap === 0){
      title.style.backgroundColor = dc2;
      title.style.color = dc1;
    }
    else {
      title.style.backgroundColor = cb1;
      title.style.color = cb2;
    }
});
title.addEventListener("mouseout", function () {
    if (colorSwap === 0 ){
      title.style.backgroundColor = dc1;
      title.style.color = dc2;
    }
    else {      
      title.style.backgroundColor = cb2;
      title.style.color = cb1;
    }
});
//color blind mode function
colorButton.addEventListener("click", function () {
  if (colorSwap === 0) {
     body.style.backgroundColor = cb2;
     body.style.color = cb1;
     title.style.backgroundColor = cb2;
     title.style.color = cb1;
     for (let i = 0; i < sectionList.length; i++) {
        sectionList[i].style.backgroundColor = cb2;
        sectionList[i].style.color = cb1;
     }
     colorSwap = 1;
  }
  else
  {
     body.style.backgroundColor = dc1;
     body.style.color = dc2;
     title.style.backgroundColor = dc1;
     title.style.color = dc2;
     for (let i = 0; i < sectionList.length; i++) {
         sectionList[i].style.backgroundColor = dc1;
         sectionList[i].style.color = dc2;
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
           sectionList[i].style.backgroundColor = dc2;
           sectionList[i].style.color = dc1;
        }
        else {
          sectionList[i].style.backgroundColor = cb1;
          sectionList[i].style.color = cb2;
        }
    })
    sectionList[i].addEventListener("mouseout", function () { 
       if (colorSwap === 0 ){
          sectionList[i].style.backgroundColor = dc1;
          sectionList[i].style.color = dc2;
        }
        else {      
          sectionList[i].style.backgroundColor = cb2;
          sectionList[i].style.color = cb1;
        }
    })
    //currently have no experience with database development but convert to get/pull request after
    sectionList[i].addEventListener("click", function () {
        //moreInfo.innerHTML = "More info on: " + sectionList[i].textContent + explanations[sectionList[i].id];
        let params = "choice=" + sectionList[i].textContent;
        fetch("https://csunix.mohawkcollege.ca/~sa000969276/portfolio/explanations.php?"+params).then(resp => resp.text()).then(txt => moreInfo.innerHTML = txt)
    })
}
