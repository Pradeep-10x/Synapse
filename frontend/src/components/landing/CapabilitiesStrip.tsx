const items = [
  "Real-time WebSockets",
  "Peer-to-peer WebRTC",
  "Communities & roles",
  "24-hour stories",
  "Presence & typing",
];

export default function CapabilitiesStrip() {
  return (
    <div className="border-y border-black/[0.08] bg-white/40">
      <div className="max-w-6xl mx-auto px-6">
        <ul className="flex flex-wrap items-center justify-center md:justify-between gap-x-8 gap-y-3 py-5">
          {items.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 text-sm font-medium text-neutral-600"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
