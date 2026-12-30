export function HouseVisual() {
  return (
    <svg
      viewBox="0 0 420 560"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Maison rouge minimaliste sur une colline verdoyante"
    >
      <defs>
        <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EFEFEF" />
          <stop offset="65%" stopColor="#F5F5F5" />
          <stop offset="100%" stopColor="#E8EAE6" />
        </linearGradient>
        <linearGradient id="hillGrad" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#5B6933" />
          <stop offset="35%" stopColor="#485426" />
          <stop offset="75%" stopColor="#343D1B" />
          <stop offset="100%" stopColor="#222812" />
        </linearGradient>
        <linearGradient id="redWallSide" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8F2822" />
          <stop offset="100%" stopColor="#A6322B" />
        </linearGradient>
        <linearGradient id="redWallFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C6463D" />
          <stop offset="100%" stopColor="#AD352D" />
        </linearGradient>
        <linearGradient id="roofGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#CE4D44" />
          <stop offset="100%" stopColor="#B0372E" />
        </linearGradient>
      </defs>
      <rect width="420" height="560" fill="url(#skyGrad)" />
      <path d="M-20,305 Q130,285 275,300 T440,312 L440,560 L-20,560 Z" fill="url(#hillGrad)" />
      <path d="M-10,335 Q150,318 310,338 T430,345 L430,560 L-10,560 Z" fill="#3D4720" opacity="0.55" />
      <path d="M-10,390 Q180,368 430,400 L430,560 L-10,560 Z" fill="#2A3215" opacity="0.65" />
      <rect x="115" y="288" width="196" height="9" rx="2" fill="#333827" />
      <g transform="translate(120, 146)">
        <rect x="64" y="8" width="11" height="24" fill="#B53830" />
        <rect x="62" y="6" width="15" height="3" fill="#8C2620" />
        <polygon points="10,72 34,26 58,72 58,144 10,144" fill="url(#redWallSide)" />
        <rect x="28" y="54" width="12" height="16" fill="#F4F4F4" />
        <rect x="30" y="56" width="8" height="12" fill="#2C3236" />
        <line x1="34" y1="56" x2="34" y2="68" stroke="#F4F4F4" strokeWidth="1.2" />
        <rect x="58" y="72" width="126" height="72" fill="url(#redWallFront)" />
        <polygon points="34,24 166,24 188,74 56,74" fill="url(#roofGrad)" />
        <polyline points="8,73 34,24 57,73" fill="none" stroke="#EFEFEF" strokeWidth="2.5" strokeLinejoin="round" />
        <line x1="34" y1="24" x2="166" y2="24" stroke="#DF645B" strokeWidth="1.5" />
        <rect x="74" y="92" width="22" height="32" rx="1" fill="#F7F7F7" />
        <rect x="77" y="95" width="16" height="26" fill="#252B2E" />
        <line x1="85" y1="95" x2="85" y2="121" stroke="#F7F7F7" strokeWidth="1.5" />
        <line x1="77" y1="108" x2="93" y2="108" stroke="#F7F7F7" strokeWidth="1.5" />
        <rect x="110" y="88" width="24" height="56" rx="1" fill="#F5F5F5" />
        <rect x="114" y="93" width="16" height="22" fill="#252B2E" />
        <line x1="122" y1="93" x2="122" y2="115" stroke="#F5F5F5" strokeWidth="1.4" />
        <line x1="114" y1="104" x2="130" y2="104" stroke="#F5F5F5" strokeWidth="1.4" />
        <rect x="114" y="120" width="16" height="19" fill="#E4E4E4" />
        <rect x="148" y="92" width="22" height="32" rx="1" fill="#F7F7F7" />
        <rect x="151" y="95" width="16" height="26" fill="#252B2E" />
        <line x1="159" y1="95" x2="159" y2="121" stroke="#F7F7F7" strokeWidth="1.5" />
        <line x1="151" y1="108" x2="167" y2="108" stroke="#F7F7F7" strokeWidth="1.5" />
      </g>
      <g opacity="0.92">
        <path
          d="M55,560 Q65,495 52,445 M95,560 Q88,485 104,430 M155,560 Q150,500 142,455 M215,560 Q222,490 210,435 M285,560 Q278,498 292,448 M345,560 Q340,505 352,462"
          stroke="#364219"
          strokeWidth="2"
          fill="none"
        />
        <circle cx="52" cy="443" r="9" fill="#F7F7F5" />
        <circle cx="58" cy="449" r="6" fill="#E5E5E0" />
        <circle cx="104" cy="428" r="11" fill="#FFFFFF" />
        <circle cx="96" cy="436" r="7" fill="#ECECE8" />
        <circle cx="142" cy="454" r="10" fill="#F9F9F7" />
        <circle cx="135" cy="462" r="6.5" fill="#E3E3DE" />
        <circle cx="210" cy="433" r="12" fill="#FFFFFF" />
        <circle cx="220" cy="441" r="7.5" fill="#EBEBE6" />
        <circle cx="292" cy="446" r="10" fill="#F7F7F5" />
        <circle cx="283" cy="455" r="7" fill="#E2E2DD" />
        <circle cx="352" cy="461" r="9" fill="#F5F5F2" />
        <circle cx="78" cy="512" r="14" fill="#FFFFFF" opacity="0.75" />
        <circle cx="182" cy="508" r="16" fill="#F4F4F2" opacity="0.7" />
        <circle cx="256" cy="518" r="13" fill="#FFFFFF" opacity="0.65" />
        <circle cx="328" cy="524" r="15" fill="#EFEFED" opacity="0.6" />
      </g>
    </svg>
  );
}
