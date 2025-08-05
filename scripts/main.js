const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/unnamed_01.png") {
    myImage.setAttribute("src", "images/galaxy.jpg");
  } else {
    myImage.setAttribute("src", "images/unnamed_01.png")
  }
});

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setUserName() {
  const myName = prompt("Please enter your name.");
  if (!myName) {
    setUserName();
  } else {
    localStorage.setItem("name", myName);
    myHeading.textContent = `get it, ${myName}`;
  }
}

if (!localStorage.getItem("name")) {
  setUserName()
} else {
  const storedName = localStorage.getItem("name");
  myHeading.textContent = `get it, ${storedName}`;
}

myButton.addEventListener("click", () => {
  setUserName();
})
