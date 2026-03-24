const TOTAL = 3500;

let data = JSON.parse(localStorage.getItem("finance")) || {
  balance: TOTAL,
  expenses: []
};

function save(){
  localStorage.setItem("finance", JSON.stringify(data));
}

function update(){
  document.getElementById("balance").innerText = "R$ " + data.balance.toFixed(2);

  const dailyLimit = TOTAL / 30;
  const today = new Date().getDate();
  const spent = TOTAL - data.balance;
  const dailyAvg = spent / today;

  document.getElementById("daily").innerText =
    "Limite diário: R$ " + dailyLimit.toFixed(2);

  const status = document.getElementById("status");

  if(dailyAvg > dailyLimit){
    status.innerHTML = "<span class='red'>⚠️ Gastando acima do ideal</span>";
  } else {
    status.innerHTML = "<span class='green'>✅ Dentro do controle</span>";
  }

  const list = document.getElementById("list");
  list.innerHTML = "";

  data.expenses.forEach(e => {
    const li = document.createElement("li");
    li.innerText = `${e.date} - ${e.desc} (${e.category}) - R$ ${e.value}`;
    list.appendChild(li);
  });
}

function add(){
  const desc = document.getElementById("desc").value;
  const value = parseFloat(document.getElementById("value").value);
  const category = document.getElementById("category").value;

  if(!value) return;

  data.balance -= value;

  data.expenses.unshift({
    desc,
    value,
    category,
    date: new Date().toLocaleDateString()
  });

  save();
  update();
}

update();