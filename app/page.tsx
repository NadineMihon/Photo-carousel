import Carousel from "@/components/Carousel";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-12 text-white">
      <div className="mx-auto max-w-6xl">
        <header className="mb-10">
          <h1 className="text-4xl font-bold sm:text-5xl text-center">Фото сеянцев</h1>
        </header>
        <Carousel />
      </div>
    </main>
  );
};
