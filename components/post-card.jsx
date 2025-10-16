import Link from "next/link";

// Lucide Icons
import { Clock } from "lucide-react";

export default function PostCard({
  href,
  image,
  title,
  update_at,
  author,
  children,
}) {
  return (
    <Link
      href={href}
      className="group hover:scale-105 ease-linear duration-150"
    >
      <div
        style={{ "--image-url": `url(${image})` }}
        className="bg-[image:var(--image-url)] bg-cover bg-center flex items-end rounded-md h-[25rem]"
      >
        <div className="bg-amber-600/30 backdrop-blur w-full rounded-b-md px-6 py-4">
          <h1 className="text-white text-2xl font-bold line-clamp-2 xl:line-clamp-1">
            {title}
          </h1>
          <div className="flex justify-between items-center mt-1">
            <span className="text-gray-400 text-xs flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {update_at}
            </span>
            <span className="text-gray-400 text-xs">{author}</span>
          </div>
          <div className="mt-4 hidden group-hover:block">
            <p className="line-clamp-3 text-white text-sm">{children}</p>
          </div>
        </div>
      </div>
    </Link>
  );
}
