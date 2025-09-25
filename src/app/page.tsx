import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen font-sans">
      {/* Header with Login Action */}
      <header className="w-full border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Image
              className="dark:invert"
              src="/next.svg"
              alt="A1 App logo"
              width={120}
              height={25}
              priority
            />
            <span className="text-xl font-bold">A1 App</span>
          </div>
          <Link
            href="/auth/signin"
            className="rounded-full border border-solid border-blue-600 bg-blue-600 text-white transition-colors flex items-center justify-center hover:bg-blue-700 font-medium text-sm h-10 px-6"
          >
            Login
          </Link>
        </div>
      </header>

      {/* Main Content with Welcome Message */}
      <main className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] p-8">
        <div className="text-center max-w-2xl">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Welcome to A1 App
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
            Your gateway to seamless authentication and secure access.
            Experience the power of modern web applications with NextAuth.js integration.
          </p>
          <div className="flex gap-4 items-center justify-center flex-col sm:flex-row">
            <Link
              href="/auth/signin"
              className="rounded-full border border-solid border-blue-600 bg-blue-600 text-white transition-colors flex items-center justify-center hover:bg-blue-700 font-medium text-base h-12 px-8"
            >
              Get Started
            </Link>
            <Link
              href="#features"
              className="rounded-full border border-solid border-gray-300 dark:border-gray-700 transition-colors flex items-center justify-center hover:bg-gray-50 dark:hover:bg-gray-800 font-medium text-base h-12 px-8"
            >
              Learn More
            </Link>
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section id="features" className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">
            Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-4">
                <span className="text-blue-600 dark:text-blue-400 text-xl">🔐</span>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
                Secure Authentication
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                NextAuth.js integration with GitHub and Google providers
              </p>
            </div>
            <div className="p-6 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-4">
                <span className="text-green-600 dark:text-green-400 text-xl">🛡️</span>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
                Session Management
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Secure and reliable session handling
              </p>
            </div>
            <div className="p-6 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-4">
                <span className="text-purple-600 dark:text-purple-400 text-xl">🚪</span>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
                Protected Routes
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Middleware-based route protection
              </p>
            </div>
            <div className="p-6 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center mb-4">
                <span className="text-orange-600 dark:text-orange-400 text-xl">📱</span>
              </div>
              <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">
                Responsive UI
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Modern, responsive authentication interface
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
