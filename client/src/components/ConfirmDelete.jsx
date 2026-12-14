// Pop-up box that asks "are you sure?" before deleting something
// It is put straight into <body> so it always shows in the middle of the screen,
// right where the admin is working (no scrolling needed)
import { createPortal } from "react-dom";
import Button from "./Button.jsx";

export default function ConfirmDelete({ text, onYes, onNo }) {
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={onNo}>
      <div className="fade-in w-96 rounded-2xl border border-line bg-panel p-6" onClick={(e) => e.stopPropagation()}>
        <h2 className="mb-2 text-xl font-bold">Are you sure?</h2>
        <p className="mb-6 text-gray-300">{text}</p>
        <div className="flex justify-end gap-3">
          <Button color="grey" onClick={onNo}>Cancel</Button>
          <Button color="red" onClick={onYes}>Yes, Delete</Button>
        </div>
      </div>
    </div>,
    document.body
  );
}
