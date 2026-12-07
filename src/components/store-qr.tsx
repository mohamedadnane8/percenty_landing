import qrcode from "qrcode-generator";
import { site } from "@/lib/site";

// Blank modules around the code. The white card adds the rest of the margin a camera needs.
const quiet = 2;

// Drawn while the page is built, so the library never reaches the browser and no outside service sees the link
function QrCode({ value }: { value: string }) {
  const qr = qrcode(0, "M");
  qr.addData(value);
  qr.make();

  const count = qr.getModuleCount();
  let path = "";
  for (let row = 0; row < count; row++) {
    // One rectangle for each run of dark squares, which halves the markup
    for (let column = 0, run = 0; column <= count; column++) {
      if (column < count && qr.isDark(row, column)) run++;
      else if (run) {
        path += `M${column - run + quiet} ${row + quiet}h${run}v1h-${run}z`;
        run = 0;
      }
    }
  }

  return (
    <svg
      viewBox={`0 0 ${count + quiet * 2} ${count + quiet * 2}`}
      role="img"
      aria-label={`QR code that opens ${site.name} on the App Store`}
      shapeRendering="crispEdges"
      className="size-[7.25rem] shrink-0 fill-pine"
    >
      <path d={path} />
    </svg>
  );
}

// What a computer gets instead of a store button: nothing can be installed from it, but a phone can be pointed at it
export function StoreQr({ href }: { href: string }) {
  return (
    <div className="flex max-w-[32.5rem] items-center gap-5 rounded-3xl bg-white py-4 pr-5 pl-4 text-left shadow-card">
      <QrCode value={href} />
      <div>
        <p className="text-xl font-black text-pine">On a computer?</p>
        <p className="mt-1 leading-snug text-muted">Point your iPhone&apos;s camera here to open {site.name} on the App Store.</p>
        {/* Forced, because the final section's cream focus ring would vanish on this white card */}
        <a href={href} className="mt-2 inline-block text-[0.95rem] font-extrabold text-forest underline-offset-4 hover:underline focus-visible:outline-forest!">
          Or open the App Store page
        </a>
      </div>
    </div>
  );
}
