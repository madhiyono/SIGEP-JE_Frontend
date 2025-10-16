import { fetchAllEvents } from "@/lib/query-actions";

// Components
import EventList from "@/components/event-list";
import PostPagination from "@/components/post-pagination";

export default async function PageAcaraData() {
  const { data } = await fetchAllEvents();

  if (data.events.length === 0) {
    return (
      <div className="text-center mt-12">
        <p className="text-lg font-bold">Belum ada acara.</p>
      </div>
    );
  }

  const totalPages = Math.ceil(data.events.length / 5);

  return (
    <>
      <div className="grid grid-cols-1 gap-8 mt-12 xl:px-8">
        <EventList data={data} />
      </div>
      <PostPagination totalPages={totalPages} />
    </>
  );
}
