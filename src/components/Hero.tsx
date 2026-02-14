function Hero() {
  return (
    <div
      className="text-center text-light d-flex align-items-center justify-content-center"
      style={{
        background: "linear-gradient(rgba(26,26,64,0.7), rgba(128,0,128,0.6))",
        height: "60vh",
        animation: "fadeIn 2s ease-in-out"
      }}
    >
      <div>
        <h1 style={{ fontSize: "50px", fontWeight: "bold", color: "#ffb6f9" }}>
          Love Delivered in Petals
        </h1>
        <p style={{ fontSize: "20px" }}>
          Brighten someone's day with beautiful blooms
        </p>
      </div>
    </div>
  );
}

export default Hero;