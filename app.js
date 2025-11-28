const happyBtn = document.querySelector("#happy-btn");

happyBtn.addEventListener("click", () => {const countEl = happyBtn.querySelector(".count");
  const currentCount= +countEl.textcontent.split('/')[0];
console.log("Current count:", currentCount);})