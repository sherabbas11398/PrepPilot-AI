export default function Navbar() {
    return (
        <header className="flex h-20 items-center justify-between border-b border-gray-200 bg-white px-8">
            {/* Left Side */}
            <div className="w-full max-w-md">
                <input
                    type="text"
                    placeholder="Search anything..."
                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-purple-500"
                />
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-6">
                <button className="rounded-full border p-3 hover:bg-gray-100">
                    🔔
                </button>

                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-600 text-white">
                        A
                    </div>

                    <div>
                        <p className="font-semibold">Ali</p>
                        <p className="text-sm text-gray-500">Software Engineer</p>
                    </div>
                </div>
            </div>
        </header>
    );
}