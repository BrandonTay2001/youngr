"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Step } from "./types";

interface HeaderProps {
    step: Step;
    onBack: () => void;
}

export function Header({ step, onBack }: HeaderProps) {
    return (
        <header className="bg-white border-b border-gray-100 px-6 py-4">
            <div className="max-w-2xl mx-auto flex items-center justify-between">
                <Link href="/">
                    <Image src="/logo.png" alt="Youngr" width={100} height={32} />
                </Link>
                {step !== "complete" && (
                    <button onClick={onBack} className="text-gray-500 hover:text-gray-700 flex items-center gap-2 text-sm">
                        <ArrowLeft className="w-4 h-4" />
                        Back
                    </button>
                )}
            </div>
        </header>
    );
}
