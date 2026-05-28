import Link from "next/link";

const HomePage = () => {
  return (
    <main className="w-screen min-h-dvh flex items-center justify-center bg-neutral-50 p-6">
      <section className="max-w-5xl w-full text-center space-y-6">
        <h1 className="text-5xl font-extralight tracking-tight text-neutral-900">
          All Products
        </h1>
        <Link 
          href="/dashboard" 
          className="inline-block text-blue-600 hover:underline font-medium"
        >
          View Dashboard
        </Link>
      </section>
    </main>
  );
};

export default HomePage;