import Navbar from "./components/navbar/navbar";

function App() {
  return (
    <div className="App">
      {/* Navbar stays at the top */}
      <Navbar />

      {/* Page content goes here */}
      <main className="pt-16">
        <h1 className="text-3xl font-bold">Welcome to Foodie 🍔</h1>
        <p className="mt-2 text-gray-600">Order your favorite food now!</p>
      </main>
    </div>
  );
}

export default App;
