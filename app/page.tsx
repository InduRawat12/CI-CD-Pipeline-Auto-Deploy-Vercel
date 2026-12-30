export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-8 text-center">
      <h1 className="text-4xl font-bold text-green-600">
        CI/CD Pipeline Updated Successfully! 🚀
      </h1>

      <p className="mt-4 text-lg text-gray-700">
        Automatically deployed using Jenkins and Vercel.
      </p>

      <p className="mt-2 text-sm text-gray-500">
        Deployment Version: 2.0
      </p>

      <p className="mt-2 text-sm font-semibold text-blue-600">
        Latest update triggered through GitHub push!
      </p>
    </main>
  );
}