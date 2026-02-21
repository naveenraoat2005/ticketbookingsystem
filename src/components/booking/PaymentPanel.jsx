export default function PaymentPanel({
  booking,
  formattedDate,
  total,
  paymentMethod,
  isProcessing,
  onPaymentMethodChange,
  onComplete,
  onCancel,
}) {
  const { movie, theater, showTime, selectedSeats } = booking;

  const summaryRows = [
    ["Date",       formattedDate],
    ["Movie",      movie?.title],
    ["Theater",    theater?.name],
    ["Show Time",  showTime],
    ["Seats",      selectedSeats.join(", ")],
  ];

  return (
    <div>
      {/* Summary box */}
      <div style={{ background: "var(--muted-bg)", borderRadius: "var(--radius)", padding: "1.25rem", marginBottom: "1.5rem" }}>
        {summaryRows.map(([label, value]) => (
          <div
            key={label}
            style={{
              display: "flex", justifyContent: "space-between",
              padding: "0.75rem 0",
              borderBottom: "1px solid var(--border)",
              fontSize: "0.875rem",
            }}
          >
            <span>{label}</span>
            <span style={{ fontWeight: 600 }}>{value}</span>
          </div>
        ))}
        <div
          style={{
            display: "flex", justifyContent: "space-between",
            padding: "1rem 0 0.75rem",
            fontSize: "1.125rem", fontWeight: 700,
            color: "var(--primary)",
            borderTop: "2px solid var(--border)",
            marginTop: "0.5rem",
          }}
        >
          <span>Total Amount</span>
          <span>₹{total}</span>
        </div>
      </div>

      {/* Payment methods */}
      <h3 style={{ fontWeight: 600, marginBottom: "1rem" }}>Payment Method</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "1.5rem" }}>
        {[["card","💳 Credit/Debit Card"],["upi","📱 UPI"]].map(([val, label]) => (
          <label
            key={val}
            style={{
              display: "flex", alignItems: "center", gap: "0.75rem",
              padding: "0.75rem 1rem",
              border: `1px solid ${paymentMethod === val ? "var(--primary)" : "var(--border)"}`,
              borderRadius: "var(--radius)",
              cursor: "pointer", transition: "border-color 0.2s",
            }}
          >
            <input
              type="radio"
              name="paymentMethod"
              value={val}
              checked={paymentMethod === val}
              onChange={() => onPaymentMethodChange(val)}
            />
            {label}
          </label>
        ))}
      </div>

      {/* Action buttons */}
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        <button
          onClick={onComplete}
          disabled={isProcessing}
          style={{
            width: "100%", height: 56,
            borderRadius: "var(--radius)",
            background: "linear-gradient(135deg, var(--primary), var(--primary-dark))",
            color: "white", border: "none",
            fontWeight: 600, fontSize: "1rem",
            cursor: isProcessing ? "wait" : "pointer",
            opacity: isProcessing ? 0.7 : 1,
            boxShadow: "0 4px 14px hsl(24 95% 53% / 0.35)",
            transition: "all 0.2s",
          }}
        >
          {isProcessing ? "⏳ Processing..." : "✓ Complete Booking"}
        </button>

        <button
          onClick={onCancel}
          style={{
            width: "100%", padding: "0.75rem",
            borderRadius: "var(--radius)",
            background: "var(--muted-bg)",
            border: "none", fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
