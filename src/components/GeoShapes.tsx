import { GeoShape } from "@/data/tools";

const radiusMap = { square: "rounded-md", circle: "rounded-full", rect: "rounded" };

export default function GeoShapes({ shapes }: { shapes: GeoShape[] }) {
  return (
    <>
      {shapes.map((s, i) => (
        <div
          key={i}
          className={`absolute opacity-92 pointer-events-none z-0 ${radiusMap[s.type]} ${s.size} ${s.color} ${s.position} ${s.rotation ?? ""}`}
        />
      ))}
    </>
  );
}
