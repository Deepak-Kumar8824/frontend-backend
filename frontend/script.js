document.getElementById("checkBtn").addEventListener("click", async () => {
    const file = document.getElementById("pdfFile").files[0];
    const rule1 = document.getElementById("rule1").value;
    const rule2 = document.getElementById("rule2").value;
    const rule3 = document.getElementById("rule3").value;

    if (!file || !rule1 || !rule2 || !rule3) {
        alert("Please upload PDF and enter all 3 rules.");
        return;
    }

    const formData = new FormData();
    formData.append("pdf", file);
    formData.append("rules", JSON.stringify([rule1, rule2, rule3]));

    const res = await fetch("http://localhost:5000/check", {
        method: "POST",
        body: formData,
    });

    const data = await res.json();

    const tbody = document.querySelector("#resultTable tbody");
    tbody.innerHTML = "";

    data.forEach(r => {
        const row = `
        <tr>
          <td>${r.rule}</td>
          <td>${r.status}</td>
          <td>${r.evidence}</td>
          <td>${r.reasoning}</td>
          <td>${r.confidence}</td>
        </tr>`;
        tbody.innerHTML += row;
    });
});
