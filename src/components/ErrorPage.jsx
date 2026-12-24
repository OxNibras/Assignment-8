import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <div className="min-h-[calc(100vh-100px)] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-8xl font-bold text-purple-600">404</h1>

      <h2 className="text-2xl font-bold mt-4">
        Page Not Found
      </h2>

      <p className="text-gray-500 mt-2 max-w-md">
        Sorry, the page you're looking for doesn't exist or has been moved.
      </p>

      <Link
        to="/"
        className="mt-6 bg-purple-600 text-white px-6 py-2 rounded-full hover:bg-purple-700 transition"
      >
        Back to Home
      </Link>
    </div>
  );
};

export default ErrorPage;