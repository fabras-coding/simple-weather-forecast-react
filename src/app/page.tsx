import Image from "next/image";
import WeatherForm from "./components/WeatherForm";

export default function Home() {
  return (
    
    <main className="min-h-screen bg-gray-50 flex items-center justify-center">
      <WeatherForm />
    </main>

  );
}
