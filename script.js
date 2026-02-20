const btn = document.querySelector("#search");
const searchInput = document.querySelector("#searchInput");
const resIp = document.querySelector("#resIp");
const resLoc = document.querySelector("#resLoc");
const resTime = document.querySelector("#resTime");
const resIsp = document.querySelector("#resIsp");
btn.addEventListener("click", async function () {
  const searchValue = searchInput.value.trim();
  const promise = await fetch("./data.json");
  const data = await promise.json();
  const found = data.find((item) => item.location.city === searchValue);
  if (found) {
    resIp.innerText = found.ip;
    resLoc.innerText = `${found.location.city}, ${found.location.country}`;
    resTime.innerText = `UTC ${found.location.timezone}`;
    resIsp.innerText = found.isp;
  }
});
