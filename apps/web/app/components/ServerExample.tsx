export default async function ServerExample() {
  console.log("ServerExample: executing on server");

  const currentTime = new Date().toLocaleTimeString();

  return (
    <section>
      <h2>Server Component</h2>
      <p>Rendered at: {currentTime}</p>
    </section>
  );
}