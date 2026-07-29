import { Play, Upload } from "lucide-react";

export default function HeroSection() {
    return (
        <section className="rounded-3xl bg-gradient-to-r from-violet-700 via-purple-600 to-indigo-600 p-10 text-white shadow-xl">

            <div className="flex flex-col lg:flex-row items-center justify-between gap-10">

                {/* Left Content */}

                <div className="max-w-2xl">

                    <p className="text-purple-200 text-lg">
                        👋 Welcome Back, Ali
                    </p>

                    <h1 className="mt-3 text-5xl font-bold leading-tight">
                        Crack Your Dream Job
                        <br />
                        with AI Interviewer
                    </h1>

                    <p className="mt-6 text-lg text-purple-100">
                        Practice technical, HR, and behavioral interviews with AI.
                        Receive personalized feedback, improve communication,
                        and track your interview performance.
                    </p>

                    <div className="mt-8 flex gap-5">

                        <button className="flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-purple-700 transition hover:scale-105">

                            <Play size={20} />

                            Start Interview

                        </button>

                        <button className="flex items-center gap-2 rounded-xl border border-white px-6 py-3 font-semibold transition hover:bg-white hover:text-purple-700">

                            <Upload size={20} />

                            Upload Resume

                        </button>

                    </div>

                </div>

                {/* Right Side */}

                <div className="hidden lg:flex">

                    <div className="flex h-72 w-72 items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-8xl">

                        🤖

                    </div>

                </div>

            </div>

        </section>
    );
}