// src/main.js
fetch('/test.json')
  .then(res => res.json())
  .then(data => {
    const tbody = document.getElementById('data-body');
    data.forEach(item => {
      const row = document.createElement('tr');
      row.innerHTML = `<td>${item.nev}</td><td>${item.vernyomas}</td>`;
      tbody.appendChild(row);
    });
  })
  .catch(err => console.error("Hiba a JSON betöltésénél:", err));
