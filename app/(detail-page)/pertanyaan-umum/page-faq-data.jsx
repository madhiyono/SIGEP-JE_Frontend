import { fetchAllGroupFaqInclude } from "@/lib/query-actions";

import { cn } from "@/lib/utils";

// Components
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default async function PageFAQData() {
  const { data } = await fetchAllGroupFaqInclude();

  const dataGroupFaqInclude = data.groupFaq;
  const groupLength =
    dataGroupFaqInclude.length <= 4 ? dataGroupFaqInclude.length : 4;
  return (
    <>
      <Tabs
        defaultValue={dataGroupFaqInclude[0].nama_group}
        className="xl:px-24 mt-12"
      >
        <TabsList className={cn(`grid w-full grid-cols-${groupLength}`)}>
          {dataGroupFaqInclude.map((g) => (
            <TabsTrigger key={g.id_group_faq} value={g.nama_group}>
              {g.nama_group}
            </TabsTrigger>
          ))}
        </TabsList>
        {dataGroupFaqInclude.map((g) => (
          <TabsContent key={g.id_group_faq} value={g.nama_group}>
            <Accordion type="single" collapsible className="w-full">
              {g.faq.length !== 0 ? (
                g.faq.map((f) => (
                  <AccordionItem key={f.id_faq} value={f.id_faq}>
                    <AccordionTrigger className="text-base text-left xl:text-center">
                      {f.pertanyaan}
                    </AccordionTrigger>
                    <AccordionContent>
                      <p className="text-base">{f.Jawaban}</p>
                      <span className="text-xs text-gray-600 italic">
                        Oleh: {f.user.nama_lengkap}
                      </span>
                    </AccordionContent>
                  </AccordionItem>
                ))
              ) : (
                <div className="w-full flex justify-center items-center mt-16">
                  Tidak Ada Data
                </div>
              )}
            </Accordion>
          </TabsContent>
        ))}
      </Tabs>
    </>
  );
}
