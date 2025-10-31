let demToi = (message) => {
  let count = 0;
  let index = message.indexOf("toi");
  let index1;

  while (index > -1) {
    index1 = message.indexOf("toi", index + 1);
    index = index1;
    count++;
  }
  return count;
};

let message = prompt("nhap chuoi");
console.log(demToi(message));
