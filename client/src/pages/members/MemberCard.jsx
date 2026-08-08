// Printable member ID card with a QR code for quick check-in
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import QRCode from "qrcode";
import useApi from "../../hooks/useApi.js";
import { date } from "../../utils/format.js";
import { memberCode } from "../../utils/memberCode.js";
import Logo from "../../components/Logo.jsx";
import Button from "../../components/Button.jsx";
import { cardImage } from "../../utils/cardImage.js";
import { download, shareWhatsApp } from "../../utils/share.js";

export default function MemberCard() {
  const { id } = useParams();
  const [m] = useApi("/members/" + id);
  const [qr, setQr] = useState("");

  // Make the QR picture from the member code
  useEffect(() => {
    QRCode.toDataURL(memberCode(id), { width: 300, margin: 1 }).then(setQr);
  }, [id]);

  if (!m) return <p>Loading...</p>;

  const message = `Hi ${m.fullName.split(" ")[0]}, here is your Warrior Fitness member card. Show this QR code at the front desk to check in. See you at the gym!`;

  async function sendWhatsApp() {
    shareWhatsApp(await cardImage(m), m.phone, message);
  }

  return (
    <div>
      {/* Card size is close to a normal bank card (85.6 x 54 mm) */}
      <div className="flex h-[54mm] w-[85.6mm] overflow-hidden rounded-xl border-2 border-orange-500 bg-white text-black">
        <div className="flex flex-1 flex-col justify-between p-3">
          <div className="origin-top-left scale-75">
            <Logo />
          </div>
          <div>
            <p className="text-sm font-extrabold leading-tight">{m.fullName}</p>
            <p className="text-xs text-gray-600">ID: <b>{memberCode(m.id)}</b></p>
            <p className="text-xs text-gray-600">Phone: {m.phone}</p>
            <p className="text-xs text-gray-600">Joined: {date(m.joinDate)}</p>
          </div>
        </div>
        <div className="flex w-[30mm] flex-col items-center justify-center bg-orange-500 p-2">
          {qr && <img src={qr} alt={memberCode(m.id)} className="w-full rounded bg-white p-1" />}
          <p className="mt-1 text-[9px] font-bold text-white">SCAN TO CHECK IN</p>
        </div>
      </div>

      <div className="no-print mt-6 flex gap-3">
        <Button className="text-white" onClick={() => window.print()}>Print</Button>
        <Button color="grey" onClick={async () => download(await cardImage(m))}>Download Image</Button>
        <button onClick={sendWhatsApp} className="rounded-lg bg-green-600 px-4 py-2 font-semibold text-white hover:bg-green-500">
          Send on WhatsApp
        </button>
      </div>
      <p className="no-print mt-2 text-sm text-gray-400">
        If the share menu does not open, the image is downloaded. Attach it in the WhatsApp chat that opens.
      </p>
    </div>
  );
}
