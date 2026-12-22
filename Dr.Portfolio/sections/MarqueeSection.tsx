import { useEffect, useRef } from "react";

const IMAGES = [
  "248bfc5d-56db-4239-9b8b-55d078c89c70",
  "42da50f7-535b-49bc-a72a-0138b2f15755",
  "7ada20e6-bbc6-453e-b6a4-680482f45f83",
  "3bf83841-dc08-4ce8-8854-b34e6bbe7dd9",
  "f5d2e3bf-2320-43f8-94ec-8b451f0537d8",
  "2a92fa81-1507-4698-b82e-641a8e1ebd54",
  "12228a3b-6b4d-4054-87b2-0b7b2e21a464",
  "55e16004-e636-4340-8194-9719ea9f0033",
  "1185e3d2-9101-42b5-bee0-54c53c1e2c66",
  "7e8cae29-2041-43ae-ae70-4aa1ca292eba",
  "18674b94-060b-4a3b-9fd4-5d25a0951ace",
  "ef3346bf-f2a4-4657-8941-0b7dbf781c0e",
  "f43de64a-7d88-4b0b-b9cb-d93ae4378f7d",
  "02e9b7cc-3194-4206-b4d5-6280cce7170f",
  "8dd2ab4a-166c-4c64-a6c4-57ef2c9618e3",
  "0fcce704-0219-4d80-876f-fe1effbef7b5",
  "78f09194-6f98-4b51-8bf2-555b3d613e5a",
  "ec416072-5508-4057-81b3-db72b42c510c",
  "c95010ee-ded7-45ac-82ca-b76f4e742dd7",
  "c77626df-fc94-46d4-a032-069923d39ef0",
  "5f31a038-b188-4d05-81e9-1427fc36609b",
].map(
  (id) =>
    `https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/${id}.webp`
);

const row1 = IMAGES.slice(0, 11);
const row2 = IMAGES.slice(11);

const TILE_W = 420;
const GAP = 12; // gap-3

const tripled = (arr: string[]) => [...arr, ...arr, ...arr];

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Each row is shifted back by one full set so the strip never shows an empty edge.
    const set1 = row1.length * (TILE_W + GAP);
    const set2 = row2.length * (TILE_W + GAP);

    const update = () => {
      const section = sectionRef.current;
      if (!section) return;
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      if (row1Ref.current)
        row1Ref.current.style.transform = `translateX(${offset - 200 - set1}px)`;
      if (row2Ref.current)
        row2Ref.current.style.transform = `translateX(${-(offset - 200) - set2}px)`;
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const renderRow = (items: string[], ref: React.RefObject<HTMLDivElement | null>) => (
    <div ref={ref} className="flex w-max gap-3" style={{ willChange: "transform" }}>
      {tripled(items).map((src, i) => (
        <img
          key={i}
          src={src}
          alt=""
          loading="lazy"
          className="h-[270px] w-[420px] shrink-0 rounded-2xl object-cover"
          style={{ width: TILE_W }}
        />
      ))}
    </div>
  );

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-[#0C0C0C] pb-10 pt-24 sm:pt-32 md:pt-40"
    >
      <div className="flex flex-col gap-3">
        {renderRow(row1, row1Ref)}
        {renderRow(row2, row2Ref)}
      </div>
    </section>
  );
}
