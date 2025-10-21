function generateQR() {
    const container = document.getElementById("qrcode");
    const text = document.getElementById("text").value.trim();
  
    container.innerHTML = ""; // Limpiar QR anterior
  
    if (!text) {
      alert("Por favor ingresa un texto o URL.");
      return;
    }
  
    QRCode.toCanvas(text, { width: 256 }, function (err, canvas) {
      if (err) {
        console.error(err);
        alert("Error al generar el código QR.");
        return;
      }
      container.appendChild(canvas);
    });
  }