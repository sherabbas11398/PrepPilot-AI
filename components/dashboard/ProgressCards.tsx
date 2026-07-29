import {
    FileText,
    Mic,
    Trophy,
    Brain,
} from "lucide-react";

const stats = [
    {
        title: "Resume Score",
        value: "92%",
        change: "+8%",
        icon: FileText,
        color: "text-blue-600",
    },
    {
        title: "Mock Interviews",
        value: "18",
        change: "+4",
        icon: Mic,
        color: "text-purple-600",
    },
    {
        title: "Questions Solved",
        value: "356",
        change: "+42",
        icon: Brain,
        color: "text-pink-600",
    },
    {
        title: "Performance",
        value: "Top 12%",
        change: "+6%",
        icon: Trophy,
        color: "text-yellow-500",
    },
];

export default function ProgressCards() {
    return (
        <section className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

            {stats.map((item) => {

                const Icon = item.icon;

                return (

                    <div
                        key={item.title}
                        className="rounded-2xl bg-white p-6 shadow-md transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
                    >

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-gray-500 text-sm">
                                    {item.title}
                                </p>

                                <h2 className="mt-2 text-3xl font-bold">
                                    {item.value}
                                </h2>

                                <p className="mt-2 text-green-500 font-medium">
                                    {item.change} this week
                                </p>

                            </div>

                            <div
                                className={`rounded-xl bg-gray-100 p-4 ${item.color}`}
                            >
                                <Icon size={30} />
                            </div>

                        </div>

                    </div>

                );

            })}

        </section>
    );
}