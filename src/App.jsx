import CardPreview from "./components/CardPreview";
import CardForm from "./components/CardForm";

function App() {
  return (
    <div className="relative min-h-screen font-sans overflow-hidden">
      {/* Purple background covering left 40% */}
      <div className="absolute inset-0 md:w-[40%] bg-[#21092f] z-0" />

      {/* Main layout */}
      <div className="relative grid grid-cols-1 md:grid-cols-2 min-h-screen z-10">
        {/* Card Preview section */}
        <div className="relative flex justify-end items-center">
          <CardPreview />
        </div>

        {/* Card Form section */}
        <div className="flex items-center justify-center bg-white">
          <CardForm />
        </div>
      </div>
    </div>
  );
}

export default App;
