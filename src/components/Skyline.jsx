/** Nairobi on the left, Seoul on the right, in one silhouette. */
export function Skyline({ className = "" }) {
  return (
    <svg viewBox="0 0 1440 560" preserveAspectRatio="xMidYMax slice" className={className} fill="currentColor" aria-hidden="true">
      <g opacity="0.55">
        <path d="M0 560V330h70v-40h60v70h50v-50h80v60h60v-90h56v70h60v-40h74v60h60v-80h50v60h70v-34h64v64h60v-90h70v60h66v-30h60v60h70v-80h60v50h74v-40h66v70h60v-50h70v230Z" />
      </g>
      {/* Times Tower */}
      <path d="M18 560V176h14v-26h30v-54h5v54h29v26h14v384Z" />
      {/* UAP Old Mutual Tower */}
      <path d="M150 560 162 150l34-34 22 20 14 424Z" />
      {/* KICC */}
      <path d="M600 560V214h-15l-5-15h12l23-31h18V120h4v48h18l23 31h12l-5 15h-15v346Z" />
      <path d="M556 560c2-46 34-78 52-88 18 10 48 42 50 88Z" />
      {/* Teleposta Towers */}
      <path d="M716 560V262h40v-20h34v318Z" />
      {/* 63 Building */}
      <path d="M930 560c8-120 12-200 14-286h58c2 86 6 166 14 286Z" />
      {/* Lotte World Tower */}
      <path d="M1118 560c2-200 14-370 34-486l10-14 4 26 4-26 10 14c20 116 32 286 34 486Z" />
      {/* Namsan and N Seoul Tower */}
      <path d="M1220 560c40-70 90-128 134-134s70 20 86 40v94Z" />
      <path d="M1347 430V262h-16l-5-14 6-16h16v-20h3v-92h4v92h3v20h16l6 16-5 14h-16v168Z" />
    </svg>
  );
}
