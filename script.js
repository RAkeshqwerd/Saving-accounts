let accounts = [];
let currentIndex = 0;

// Load data (Fetch + Fallback for IE)
function loadData() {
  if (window.fetch) {
    fetch('data.json')
      .then(response => response.json())
      .then(data => {
        accounts = data;
        loadDesktopTable(accounts);
        showMobileCard();
      })
      .catch(err => console.error(err));
  } else {
    // IE Fallback
    let xhr = new XMLHttpRequest();
    xhr.open("GET", "data.json", true);
    xhr.onreadystatechange = function () {
      if (xhr.readyState === 4 && xhr.status === 200) {
        accounts = JSON.parse(xhr.responseText);
        loadDesktopTable(accounts);
        showMobileCard();
      }
    };
    xhr.send();
  }
}

// Desktop Table
function loadDesktopTable(data) {
  let table = document.getElementById("accountsTable");
  table.innerHTML = `
    <tr>
      <th>Product</th>
      <th>Interest rate</th>
      <th>Minimum Deposit</th>
      <th>Interest type</th>
    </tr>
  `;
  data.forEach(acc => {
    table.innerHTML += `
      <tr>
        <td>${acc.product}</td>
        <td>${acc.rate}</td>
        <td>${acc.deposit}</td>
        <td>${acc.type}</td>
      </tr>
    `;
  });
}

// Mobile Single Card View
function showMobileCard() {
  let cardDiv = document.getElementById("mobileCard");
  let acc = accounts[currentIndex];
  cardDiv.innerHTML = `
    <div class="card">
      <h3>${acc.product}</h3>
      <p><strong>${acc.rate}</strong></p>
      <p>Minimum deposit: ${acc.deposit}</p>
      <p>Interest type: ${acc.type}</p>
    </div>
  `;
}

function nextProduct() {
  currentIndex = (currentIndex + 1) % accounts.length;
  showMobileCard();
}
function prevProduct() {
  currentIndex = (currentIndex - 1 + accounts.length) % accounts.length;
  showMobileCard();
}

// Search filter
function filterProducts() {
  let query = document.getElementById("search").value.toLowerCase();
  let filtered = accounts.filter(acc => acc.product.toLowerCase().includes(query));
  loadDesktopTable(filtered);
  accounts = filtered.length ? filtered : accounts;
  currentIndex = 0;
  showMobileCard();
}

// Initial load
loadData();
