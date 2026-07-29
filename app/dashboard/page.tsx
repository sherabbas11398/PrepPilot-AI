import Sidebar from "@/components/layout/Sidebar";

export default function DashboardPage() {
    return (
        <main className="flex">
            <Sidebar />

            <div className="flex-1 p-10">
                <h1 className="text-3xl font-bold">
                    Welcome to PrepPilot AI 🚀
                </h1>

                <p className="mt-3 text-gray-600">
                    Dashboard UI is under development.
                </p>
            </div>
        </main>
    );
}
