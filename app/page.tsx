import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">

      <h1 className="text-4xl font-bold mb-6">
        HappyRobot Carrier Sales Automation
      </h1>

      <Link
        href="/dashboard"
        className="px-6 py-3 bg-black text-white rounded-lg"
      >
        Open Dashboard
      </Link>

    </div>
  );
}