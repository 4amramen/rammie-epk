import Navigation from "@/components/Navigation";

export default function Contacts() {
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
          Contacts
        </h1>
      </main>
    </>
  );
}
