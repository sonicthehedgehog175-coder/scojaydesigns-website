(function () {
  var shop = window.SCOJAY_SHOP;
  if (!shop || !Array.isArray(shop.products)) return;

  shop.products.forEach(function (product) {
    if (!product.listingUrl) return;
    var cards = document.querySelectorAll('[data-product-id="' + product.id + '"]');
    cards.forEach(function (card) {
      card.href = product.listingUrl;
      card.setAttribute("data-listing-url", product.listingUrl);
      card.setAttribute("target", "_blank");
      card.setAttribute("rel", "noopener noreferrer");
      var label = card.querySelector(".product-link");
      if (label) label.textContent = "Shop Now";
    });
  });
})();
