import Image from "next/image";

export default function Home() {
  return (
    <div className="text-center space-y-6">
      <h1 className="text-4xl font-bold text-blue-700">Welcome to 2547101_Ex10</h1>
      <p className="text-lg">This is a demo Next.js app with Tailwind CSS styling.</p>
      <Image
        src="/nextjs.png"
        alt="Next.js Logo"
        width={300}
        height={200}
        className="mx-auto rounded-lg shadow-md"
      />
    </div>
  );
}
