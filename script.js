function showTime() {
	document.getElementById('currentTime').innerHTML = new Date().toUTCString();
}
showTime();
setInterval(function () {
	showTime();
}, 1000);function showSimple() {
  document.getElementById("simple").style.display = "block";
  document.getElementById("advanced").style.display = "none";
}

function showAdvanced() {
  document.getElementById("simple").style.display = "none";
  document.getElementById("advanced").style.display = "block";
}

function calcSimple() {
  let sales = Number(document.getElementById("sales").value);
  let expenses = Number(document.getElementById("expenses").value);

  let profit = sales - expenses;
  let annual = profit * 12;
  let margin = sales > 0 ? (profit / sales) * 100 : 0;

  document.getElementById("simpleResult").innerHTML =
    `Monthly Profit: ₹${profit}<br>
     Annual Profit: ₹${annual}<br>
     Profit Margin: ${margin.toFixed(2)}%`;
}

function calcAdvanced() {
  let raw = Number(document.getElementById("raw").value);
  let labour = Number(document.getElementById("labour").value);
  let electricity = Number(document.getElementById("electricity").value);
  let rent = Number(document.getElementById("rent").value);
  let emi = Number(document.getElementById("emi").value);
  let investment = Number(document.getElementById("investment").value);
  let sales = Number(document.getElementById("advSales").value);

  let totalCost = raw + labour + electricity + rent + emi;
  let monthlyProfit = sales - totalCost;
  let annualProfit = monthlyProfit * 12;
  let roi = investment > 0 ? (annualProfit / investment) * 100 : 0;
  let payback = annualProfit > 0 ? (investment / annualProfit) : 0;

  document.getElementById("advancedResult").innerHTML =
    `Monthly Profit: ₹${monthlyProfit}<br>
     Annual Profit: ₹${annualProfit}<br>
     ROI: ${roi.toFixed(2)}%<br>
     Payback Period: ${payback.toFixed(1)} years`;
}