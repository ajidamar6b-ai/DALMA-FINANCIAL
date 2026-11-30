export default function Page() {
  return (
    <div className="page">
      <div className="container" style={{ maxWidth: 900 }}>
        <div className="eyebrow">DALMA</div>

        <h1
          style={{
            fontFamily: "Manrope",
            fontSize: 52,
            letterSpacing: "-.04em",
          }}
        >
          Contact
        </h1>

        <p
          className="muted"
          style={{
            fontSize: 17,
            lineHeight: 1.8,
          }}
        >
          For this frontend phase, contact functionality is represented as a UI
          placeholder. Backend messaging will be added in a later phase.
        </p>
      </div>
    </div>
  );
}
