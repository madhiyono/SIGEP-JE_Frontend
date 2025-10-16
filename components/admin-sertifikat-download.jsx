import FileSaver from "file-saver";
import { Button } from "./ui/button";

export default function AdminSertifikatDownload({ selectedRow, fileName }) {
  const data = selectedRow.rows[0].original;

  function downloadHandle() {
    const file = data.sertifikat?.file;
    const fileArray = file.split(".");
    FileSaver.saveAs(file, `${fileName}.${fileArray[1]}`);
  }

  return (
    <Button
      onClick={downloadHandle}
      variant="ghost"
      className="relative font-normal flex justify-start cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors w-full hover:bg-muted"
      disabled={!data.sertifikat?.file}
    >
      Download Sertifikat
    </Button>
  );
}
