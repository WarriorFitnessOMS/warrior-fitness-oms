// Dropdown to pick a member (used on many pages)
import useApi from "../hooks/useApi.js";
import Select from "./Select.jsx";

export default function MemberSelect({ value, onChange, label = "Member", search = "" }) {
  const [members] = useApi("/members");

  // Only keep members whose name or phone matches the search text
  const text = search.toLowerCase();
  const list = members?.filter(
    (m) => m.fullName.toLowerCase().includes(text) || m.phone.includes(text)
  );

  return (
    <Select label={label} value={value} onChange={(e) => onChange(e.target.value)} required>
      <option value="">Select a member</option>
      {list?.map((m) => (
        <option key={m.id} value={m.id}>
          {m.fullName} ({m.phone})
        </option>
      ))}
    </Select>
  );
}
