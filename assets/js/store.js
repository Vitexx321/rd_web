/* ===============================
   LUNAR STYLE STORE
   =============================== */

/*
  Lunar Scripts nepoužíva cart.
  Každý produkt ide priamo cez Tebex.
*/

function buyPackage(packageId) {
  if (typeof Tebex === "undefined") {
    alert("Tebex is not loaded.");
    return;
  }

  Tebex.checkout.open({
    package: packageId
  });
}
