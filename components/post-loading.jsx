// Components
import { Skeleton } from "@/components/ui/skeleton";

export default function PostLoading({ times }) {
  return (
    <div className="grid grid-cols-3 gap-16 mt-12">
      {[...Array(times)].map((x, i) => (
        <Skeleton key={i} className="rounded-md h-[25rem]" />
      ))}
    </div>
  );
}
