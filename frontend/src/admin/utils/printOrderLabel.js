// Opens a small popup window containing a print-ready shipping label for an
// order, then triggers the browser print dialog. Kept isolated from the
// app's own stylesheet (a self-contained HTML document) so the printed page
// only ever contains the label — nothing from the admin dashboard's chrome.

const escapeHtml = (value) =>
  String(value ?? '').replace(/[&<>"']/g, (ch) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
  ));

const formatAddress = (address) => {
  if (!address) return '';
  const lines = [
    address.line1,
    address.line2,
    `${address.city}, ${address.state} ${address.zip}`,
    address.country,
  ].filter(Boolean);
  return lines.map((line) => `<div>${escapeHtml(line)}</div>`).join('');
};

// A simple repeating-bar pattern to stand in for a scannable barcode on the
// printed label — purely visual, this is a demo storefront with no real
// carrier integration to generate an actual barcode from.
const buildBarcode = (seedText) => {
  let seed = 0;
  for (let i = 0; i < seedText.length; i += 1) seed += seedText.charCodeAt(i);
  const bars = Array.from({ length: 40 }, (_, i) => {
    const w = ((seed * (i + 1)) % 3) + 1;
    return `<span style="width:${w}px;background:${i % 2 === 0 ? '#0b0c0e' : 'transparent'}"></span>`;
  }).join('');
  return `<div class="barcode">${bars}</div>`;
};

export function printOrderLabel(order, customer) {
  const win = window.open('', '_blank', 'width=460,height=680');
  if (!win) return false; // popup blocked

  const itemsHtml = (order.products || [])
    .map((p) => `<li>${escapeHtml(p)}</li>`)
    .join('');

  const shipToName = customer?.name || order.customer;
  const shipToAddress = customer?.address
    ? formatAddress(customer.address)
    : '<div>Address on file with customer account</div>';

  const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<title>Shipping Label — ${escapeHtml(order.id)}</title>
<style>
  * { box-sizing: border-box; }
  body {
    font-family: 'Helvetica Neue', Arial, sans-serif;
    margin: 0;
    padding: 24px;
    color: #0b0c0e;
    background: #fff;
  }
  .label {
    max-width: 380px;
    margin: 0 auto;
    border: 2px solid #0b0c0e;
    border-radius: 10px;
    padding: 20px;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 16px;
  }
  .brand .mark {
    width: 28px;
    height: 28px;
    border-radius: 7px;
    background: #0b0c0e;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 15px;
  }
  .brand .name {
    font-weight: 700;
    font-size: 16px;
    letter-spacing: 0.01em;
  }
  hr {
    border: none;
    border-top: 1px dashed #b8bcc4;
    margin: 14px 0;
  }
  .section-label {
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #6b7280;
    margin-bottom: 4px;
  }
  .from-block {
    font-size: 11px;
    color: #6b7280;
    line-height: 1.5;
  }
  .ship-to {
    font-size: 16px;
    font-weight: 700;
    margin: 2px 0 4px;
  }
  .ship-to-address {
    font-size: 13px;
    line-height: 1.6;
  }
  .order-meta {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    margin-top: 4px;
  }
  .order-meta .id {
    font-family: 'Courier New', monospace;
    font-weight: 700;
    font-size: 14px;
  }
  .items {
    margin: 0;
    padding-left: 18px;
    font-size: 12.5px;
    line-height: 1.7;
  }
  .barcode {
    display: flex;
    align-items: center;
    height: 46px;
    margin-top: 10px;
  }
  .barcode span {
    display: inline-block;
    height: 100%;
  }
  .barcode-caption {
    text-align: center;
    font-family: 'Courier New', monospace;
    font-size: 11px;
    letter-spacing: 0.12em;
    margin-top: 2px;
  }
  .print-bar {
    max-width: 380px;
    margin: 16px auto 0;
    display: flex;
    justify-content: center;
    gap: 10px;
  }
  .print-bar button {
    font-family: inherit;
    font-size: 13px;
    font-weight: 600;
    padding: 9px 18px;
    border-radius: 999px;
    cursor: pointer;
  }
  .print-bar .primary {
    background: #0b0c0e;
    color: #fff;
    border: none;
  }
  .print-bar .secondary {
    background: #fff;
    border: 1px solid #b8bcc4;
    color: #0b0c0e;
  }
  @media print {
    .print-bar { display: none; }
    body { padding: 0; }
    .label { border-width: 1.5px; }
  }
</style>
</head>
<body>
  <div class="label">
    <div class="brand">
      <span class="mark">F</span>
      <span class="name">Fernwood Furniture</span>
    </div>

    <div class="from-block">
      <div class="section-label">Ship From</div>
      <div>Fernwood Fulfillment Center</div>
      <div>500 Distribution Way</div>
      <div>Oakland, CA 94607</div>
    </div>

    <hr />

    <div class="section-label">Ship To</div>
    <div class="ship-to">${escapeHtml(shipToName)}</div>
    <div class="ship-to-address">${shipToAddress}</div>

    <hr />

    <div class="order-meta">
      <span>Order Date: ${escapeHtml(order.date)}</span>
      <span class="id">${escapeHtml(order.id)}</span>
    </div>

    <div class="section-label" style="margin-top:12px;">Items in this order</div>
    <ul class="items">${itemsHtml}</ul>

    ${buildBarcode(order.id)}
    <div class="barcode-caption">${escapeHtml(order.id)}</div>
  </div>

  <div class="print-bar">
    <button class="secondary" onclick="window.close()">Close</button>
    <button class="primary" onclick="window.print()">Print</button>
  </div>

  <script>window.onload = () => window.print();</script>
</body>
</html>`;

  win.document.open();
  win.document.write(html);
  win.document.close();
  return true;
}
