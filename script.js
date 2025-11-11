// script.js
document.getElementById("connectButton").addEventListener("click", async () => {
    try {
      if (window.ethereum) {
        const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
        document.getElementById("status").innerText = "✅ Wallet conectada: " + accounts[0];
      } else {
        document.getElementById("status").innerText = "⚠️ MetaMask no está instalada.";
      }
    } catch (err) {
      document.getElementById("status").innerText = "❌ Error al conectar la wallet.";
    }
  });
  