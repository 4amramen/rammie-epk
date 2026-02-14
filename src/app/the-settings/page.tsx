import Navigation from "@/components/Navigation";

export default function TheSettings() {
  return (
    <>
      <Navigation />
      <main style={{ paddingTop: 80, minHeight: "100vh" }}>
        <h1
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: 64,
            padding: "0 40px",
          }}
        >
          The Settings
        </h1>
      </main>
    </>
  );
}
