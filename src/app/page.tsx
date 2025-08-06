"use client";
import { HomeIcon } from "lucide-react";

export default function Home() {

  return (
    <div className="bg-green-400 h-screen flex items-center justify-center">
      <h1 className="text-white text-4xl bg-yellow-700 p-4 rounded-2xl flex items-center gap-4"><span><HomeIcon /></span>This is TechOptions frontend template</h1>
    </div>
  );
}
