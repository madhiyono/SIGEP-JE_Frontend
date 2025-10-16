import { fetchLogs } from "@/lib/query-actions";

import { CircleDot } from "lucide-react";

// Components
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import { Separator } from "@/components/ui/separator";
import { dateOnlyFormat, timeOnlyFormat } from "@/lib/helps";

export default async function UserLogsPage() {
  const { data } = await fetchLogs();

  const groupData = data.logs.reduce((group, log) => {
    if (!group[dateOnlyFormat(log.created_at)]) {
      group[dateOnlyFormat(log.created_at)] = [];
    }
    group[dateOnlyFormat(log.created_at)].push(log);
    return group;
  }, {});

  return (
    <main>
      <header className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Riwayat Akun</h1>
        <div className="">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbPage>Riwayat</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>

      <section className="mt-12">
        {Object.keys(groupData).map((key) => {
          const logsLength = groupData[key].length;
          return (
            <div key={key} className="mb-8">
              <h4 className="font-bold text-2xl mb-4">{key}</h4>
              {groupData[key].map((log, index) => {
                const keyIndex = `${key}-${index}`;
                return (
                  <div key={keyIndex}>
                    <div className="flex items-center space-x-4">
                      <CircleDot strokeWidth={3} className="text-amber-600" />
                      <span>{log.event}</span>
                      <Separator
                        orientation="vertical"
                        className="h-4 bg-gray-600"
                      />
                      <span className="text-gray-500 italic text-sm">
                        {timeOnlyFormat(log.created_at)}
                      </span>
                    </div>
                    {index < logsLength - 1 ? (
                      <Separator className="mx-2.5 my-1 h-8 w-1 bg-amber-600" />
                    ) : (
                      ""
                    )}
                  </div>
                );
              })}
            </div>
          );
        })}
      </section>
    </main>
  );
}
