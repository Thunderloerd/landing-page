export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-center px-6">
      <h1 className="text-4xl font-bold mb-4">
        My First Landing Page
      </h1>

      <p className="text-gray-600 max-w-xl mb-6">
        This landing page is built using Next.js and deployed on a free hosting platform.
      </p>

      <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800">
        Get Started
      </button>
    </main>
  );
}
