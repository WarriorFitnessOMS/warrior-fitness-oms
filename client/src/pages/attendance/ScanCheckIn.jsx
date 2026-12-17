// Check in members by scanning the QR code on their card with the webcam.
// A USB QR scanner also works: it types the code into the box and presses Enter.
import { useEffect, useRef, useState } from "react";
import jsQR from "jsqr";
import { api } from "../../api.js";
import { time } from "../../utils/format.js";
import { memberStatus } from "../../utils/status.js";
import { idFromCode } from "../../utils/memberCode.js";
import PageTitle from "../../components/PageTitle.jsx";
import Panel from "../../components/Panel.jsx";
import Table from "../../components/Table.jsx";
import Button from "../../components/Button.jsx";
import SubMenu from "../../components/SubMenu.jsx";
import attendanceLinks from "./attendanceLinks.js";

export default function ScanCheckIn() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const lastScan = useRef({ code: "", at: 0 }); // stops the same card being read again and again
  const busy = useRef(false);
  const [cameraOn, setCameraOn] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const [typed, setTyped] = useState("");
  const [result, setResult] = useState(null); // { ok, title, text }
  const [scans, setScans] = useState([]); // results of this session

  // Check in the member of a scanned code
  async function handleCode(code) {
    const now = Date.now();
    if (busy.current) return;
    if (code === lastScan.current.code && now - lastScan.current.at < 5000) return;
    lastScan.current = { code, at: now };
    busy.current = true;

    let res;
    const id = idFromCode(code);
    if (!id) {
      res = { ok: false, title: "Unknown code", text: code };
    } else {
      try {
        const m = await api("/members/" + id);
        const status = memberStatus(m);
        if (status !== "Active") {
          res = { ok: false, title: m.fullName, text: "Can not check in: membership is " + status };
        } else {
          await api("/attendance", "POST", { memberId: id });
          res = { ok: true, title: m.fullName, text: "Checked in at " + time(new Date()) };
        }
      } catch (err) {
        res = { ok: false, title: code, text: err.message };
      }
    }

    setResult(res);
    setScans((old) => [{ ...res, at: new Date() }, ...old].slice(0, 10));
    busy.current = false;
  }

  // Turn the webcam on and read frames until a QR code is found
  async function startCamera() {
    setCameraError("");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      streamRef.current = stream;
      videoRef.current.srcObject = stream;
      await videoRef.current.play();
      setCameraOn(true);
    } catch {
      setCameraError("Could not open the camera. Allow camera access in the browser and try again.");
    }
  }

  function stopCamera() {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setCameraOn(false);
  }

  // Look for a QR code in the video 5 times a second
  useEffect(() => {
    if (!cameraOn) return;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const timer = setInterval(() => {
      const video = videoRef.current;
      if (!video || video.readyState < 2) return;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      ctx.drawImage(video, 0, 0);
      const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const found = jsQR(image.data, image.width, image.height);
      if (found?.data) handleCode(found.data);
    }, 200);
    return () => clearInterval(timer);
  }, [cameraOn]);

  // Turn the camera off when leaving the page
  useEffect(() => stopCamera, []);

  function handleTyped(e) {
    e.preventDefault();
    if (typed) handleCode(typed);
    setTyped("");
  }

  return (
    <div>
      <PageTitle title="Attendance" />
      <SubMenu links={attendanceLinks} />

      <div className="grid grid-cols-2 gap-6">
        <Panel title="Scan Member Card" inRow>
          <video ref={videoRef} muted playsInline className={"w-full rounded-lg bg-black " + (cameraOn ? "" : "hidden")} />
          {!cameraOn && (
            <div className="flex h-64 items-center justify-center rounded-lg bg-black/40 text-gray-400">Camera is off</div>
          )}
          {cameraError && <p className="mt-2 text-sm text-red-400">{cameraError}</p>}
          <div className="mt-4 flex gap-3">
            {cameraOn
              ? <Button color="grey" onClick={stopCamera}>Stop Camera</Button>
              : <Button onClick={startCamera}>Start Camera</Button>}
          </div>
          <form onSubmit={handleTyped} className="mt-4">
            <input
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              placeholder="Or type / scan code (e.g. WF007) and press Enter"
              className="w-full rounded-lg border border-gray-700 bg-black/30 px-3 py-2"
            />
          </form>
        </Panel>

        <Panel title="Result" inRow>
          {result ? (
            <div className={"rounded-xl p-6 text-center " + (result.ok ? "bg-green-600/20 text-green-300" : "bg-red-600/20 text-red-300")}>
              <p className="text-5xl">{result.ok ? "✔" : "✖"}</p>
              <p className="mt-2 text-2xl font-extrabold text-white">{result.title}</p>
              <p className="mt-1">{result.text}</p>
            </div>
          ) : (
            <p className="text-gray-400">Show a member card to the camera.</p>
          )}

          <h3 className="mt-6 mb-2 font-bold">Recent Scans</h3>
          <Table headers={["Time", "Member", "Result"]}>
            {scans.map((s, i) => (
              <tr key={i}>
                <td>{time(s.at)}</td>
                <td>{s.title}</td>
                <td className={s.ok ? "text-green-400" : "text-red-400"}>{s.text}</td>
              </tr>
            ))}
          </Table>
        </Panel>
      </div>
    </div>
  );
}
