"use client";

import FileSaver from "file-saver";
import { Button } from "./ui/button";

export default function UserSertifikatDownload({ data, fileName }) {
  function downloadHandle() {
    const file = data.sertifikat?.file;
    const fileArray = file.split(".");
    FileSaver.saveAs(file, `${fileName}.${fileArray[1]}`);
  }

  return (
    <Button onClick={downloadHandle} disabled={!data.sertifikat?.file}>
      Download
    </Button>
  );
}
