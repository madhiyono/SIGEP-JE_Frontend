"use client";

import { useRouter } from "next/navigation";

// Lucide Icons
import { Undo2 } from "lucide-react";

// Components
import { Button } from "@/components/ui/button";

export default function ReturnButton() {
  const router = useRouter();

  return (
    <Button
      onClick={() => router.back()}
      className="bg-amber-600 hover:bg-amber-700 flex gap-2"
    >
      <Undo2 />
      Kembali
    </Button>
  );
}
