import localFont from "next/font/local";

export const noto_sans = localFont({
  src: [
    {
      path: "../fonts/NotoSans.ttf",
      style: "normal",
    },
    {
      path: "../fonts/NotoSans-Italic.ttf",
      style: "italic",
    },
  ],
});

export const roboto_slab = localFont({
  src: "../fonts/RobotoSlab.ttf",
});
