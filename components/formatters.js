export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-CA", {
    style: "currency",
    currency: "CAD",
    maximumFractionDigits: 0
  }).format(amount);
}

export function priceLabel(service) {
  const suffix = service.priceUnit === "month" ? "/mo" : "";
  return `${formatCurrency(service.launchPrice)}${suffix}`;
}

export function bundleMath(bundle, services) {
  const included = bundle.serviceIds
    .map((id) => services.find((service) => service.id === id))
    .filter(Boolean);
  const individualTotal = included.reduce(
    (total, service) => total + service.launchPrice,
    0
  );
  const savings = individualTotal - bundle.bundlePrice;

  return { included, individualTotal, savings };
}
