export default function Home() {
  return (
    <main className="min-h-screen">
      <section className="text-center py-20 bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
        <h1 className="text-4xl font-bold mb-4">
          Welcome to Sammunat
        </h1>
        <p className="max-w-xl mx-auto mb-6">
          Empowering innovation through modern digital solutions.
        </p> 
        <button className="bg-white text-blue-600 px-6 py-3 rounded font-semibold">
          Get Started
        </button>
      </section>

      <section className="py-16 px-8 text-center">
        <h2 className="text-3xl font-bold mb-6">Why Sammunat?</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 border rounded shadow">Scalable Solutions</div>
          <div className="p-6 border rounded shadow">Modern Technology</div>
          <div className="p-6 border rounded shadow">User First Design</div>
        </div>
      </section>

      <footer className="py-6 text-center bg-gray-900 text-white">
        © {new Date().getFullYear()} Sammunat
      </footer>
    </main>
  );
}
