export default function Index() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-5xl font-bold text-gray-900">
            Welcome to React Remix Template
          </h1>
          <p className="text-xl text-gray-600">
            Built with React Router v7, Storybook, HeroUI, and Tailwind CSS
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-xl font-semibold mb-2">Components</h3>
            <p className="text-gray-600 mb-4">Explore the UI component library in Storybook</p>
            <a
              href="http://localhost:6006"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Open Storybook →
            </a>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-xl font-semibold mb-2">Dashboard</h3>
            <p className="text-gray-600 mb-4">View the application dashboard</p>
            <a
              href="/dashboard"
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              Go to Dashboard →
            </a>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h3 className="text-xl font-semibold mb-2">Documentation</h3>
            <p className="text-gray-600 mb-4">Read the setup guide</p>
            <a
              href="/REMIX_SETUP.md"
              target="_blank"
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              View Guide →
            </a>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm">
          <h2 className="text-2xl font-semibold mb-4">Quick Start</h2>
          <ul className="space-y-2 text-gray-700">
            <li>✅ Remix with React Router v7</li>
            <li>✅ Storybook for component development</li>
            <li>✅ HeroUI component library</li>
            <li>✅ Tailwind CSS for styling</li>
            <li>✅ TypeScript for type safety</li>
            <li>✅ Axios HTTP client configured</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
