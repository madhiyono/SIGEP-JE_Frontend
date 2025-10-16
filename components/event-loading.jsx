// Components
import { Skeleton } from "@/components/ui/skeleton";

export default function EventLoading({ times }) {
  return (
    <div className="grid grid-cols-1 gap-8 mt-12 px-8">
      {[...Array(times)].map((x, i) => (
        <Skeleton key={i} className="rounded-md h-32" />
      ))}
    </div>
  );
}
