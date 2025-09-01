const list = document.querySelector("ul");

let customerData = [];

function appendData(data) {
  const li = document.createElement("li");
  list.appendChild(li);
  li.style.setProperty("--height", `${data}`);
}

function dataConstruct(arrayLength) {
  customerData.push(Math.floor(Math.random() * 100));
  arrayLength = customerData.length;
  console.log(arrayLength);
  appendData(customerData[arrayLength - 1]);
}

function dataInsert() {
  let arrayLength = customerData.length;
  if (arrayLength == 20) {
    customerData.shift();
    document.querySelector("li").remove();
    arrayLength = customerData.length;
    dataConstruct(arrayLength);
  } else {
    dataConstruct(arrayLength);
  }
}

setInterval(dataInsert, 1000);
