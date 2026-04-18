import Image from "next/image";
import { clients } from "@/lib/content";

export function ClientGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {clients.map((client) => (
        <div
          key={client.name}
          className="flex min-h-32 items-center justify-center rounded-lg border border-zinc-200 bg-white p-6 shadow-sm"
        >
          <Image
            src={client.logo}
            alt={client.name}
            width={170}
            height={90}
            className="max-h-20 w-auto object-contain"
            unoptimized
          />
        </div>
      ))}
    </div>
  );
}
