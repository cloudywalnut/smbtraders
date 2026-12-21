import Image from "next/image";
import { clients } from "@/lib/site";

export function ClientWall() {
  return (
    <ul className="grid grid-cols-2 gap-px border border-ink/10 bg-ink/10 sm:grid-cols-4">
      {clients.map((client, i) => (
        <li key={client.name} className="group relative flex aspect-[4/3] items-center justify-center bg-paper p-6">
          <Image
            src={client.logo}
            alt={client.name}
            width={150}
            height={150}
            className="max-h-24 w-auto object-contain opacity-70 grayscale transition duration-500 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
          />
          <span className="label absolute bottom-3 left-4 text-[0.6rem] text-char/40">
            {String(i + 1).padStart(2, "0")}
          </span>
        </li>
      ))}
    </ul>
  );
}
