
export default function Home() {
  return (
    <main
      style={{
        position: "relative",
        width: "100%",
        height: "100svh",
        overflow: "hidden",
        backgroundImage: "url('/coming-soon.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#ffffff",
        fontFamily: "Georgia, serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(10, 10, 20, 0.18)",
        }}
      />

      <div
        style={{
          position: "relative",
          textAlign: "center",
          padding: "24px",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(20px, 4vw, 32px)",
            fontWeight: 400,
            letterSpacing: "0.04em",
            margin: 0,
          }}
        >
          coming soon, the world is being built
        </h1>

        <p
          style={{
            fontSize: "12px",
            letterSpacing: "0.12em",
            marginTop: "22px",
            opacity: 0.85,
          }}
        >
          by Nadinné R. Abdullah
        </p>
      </div>
    </main>
  );
}
