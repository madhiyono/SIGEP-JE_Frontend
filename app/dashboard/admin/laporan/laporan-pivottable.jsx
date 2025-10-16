"use client";

import React, { useState } from "react";

import PivotTableUI from "react-pivottable/PivotTableUI";
import "react-pivottable/pivottable.css";

import { derivers } from "react-pivottable/Utilities";

export default function LaporanPivottable({ data }) {
  const [state, setState] = useState();

  return (
    <PivotTableUI
      data={data}
      unusedOrientationCutoff={Infinity}
      onChange={(s) => setState(s)}
      {...state}
      derivedAttributes={{
        "Bulan Lahir": derivers.dateFormat("Tanggal Lahir", "%n"),
        "Tahun Lahir": derivers.dateFormat("Tanggal Lahir", "%y"),
      }}
    />
  );
}
