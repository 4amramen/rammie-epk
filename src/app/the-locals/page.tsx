import Navigation from "@/components/Navigation";

export default function TheLocals() {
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
          The Locals
        </h1>
      </main>
    </>
  );
}
