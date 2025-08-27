// invoice.js
document.addEventListener("DOMContentLoaded", () => {
    const addBtn = document.querySelectorAll(".btn button")[0]; // Add Product
    const saveBtn = document.querySelectorAll(".btn button")[1]; // Save PDF
    const table = document.querySelector("table");
    const gstInput = document.querySelector("input[placeholder='18%']");

    // Calculate row total
    function calculateRow(row) {
        let qty = parseFloat(row.cells[1].querySelector("input").value) || 0;
        let price = parseFloat(row.cells[2].querySelector("input").value) || 0;
        let totalField = row.cells[3].querySelector("input");

        let total = qty * price;
        totalField.value = total.toFixed(2);

        calculateGrandTotal();
    }

    // Calculate grand total with GST (only console/log or keep for PDF)
    function calculateGrandTotal() {
        let rows = table.rows;
        let sum = 0;
        for (let i = 1; i < rows.length; i++) {
            let total = parseFloat(rows[i].cells[3].querySelector("input").value) || 0;
            sum += total;
        }

        let gstPercent = parseFloat(gstInput.value) || 0;
        let gstAmount = (sum * gstPercent) / 100;
        let finalAmount = sum + gstAmount;

        console.log("Final Amount (with GST):", finalAmount.toFixed(2));
    }

    // Auto-calculate when typing
    table.addEventListener("input", (e) => {
        if (e.target.tagName === "INPUT") {
            let row = e.target.closest("tr");
            if (row && row.rowIndex > 0) calculateRow(row);
        }
    });

    // Add new product row
    addBtn.addEventListener("click", () => {
        let newRow = table.insertRow(-1);
        newRow.innerHTML = `
            <td><input type="text" placeholder="Product"></td>
            <td><input type="number" value="0"></td>
            <td><input type="number" value="0"></td>
            <td><input type="number" value="0" readonly></td>
        `;
    });

    // ✅ Save styled invoice as PDF
    saveBtn.addEventListener("click", () => {
        const element = document.querySelector(".box");
        const opt = {
            margin:       0.5,
            filename:     "invoice.pdf",
            image:        { type: "jpeg", quality: 0.98 },
            html2canvas:  { scale: 2 },
            jsPDF:        { unit: "in", format: "a4", orientation: "portrait" }
        };
        html2pdf().set(opt).from(element).save();
    });
});
