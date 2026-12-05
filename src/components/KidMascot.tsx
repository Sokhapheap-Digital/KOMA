import React from 'react';
import { Language } from '../types';

export type MascotAction = 'idle' | 'welcome-sign' | 'hello' | 'sparkling-eyes' | 'scared-shot' | 'heart-hands';

interface KidMascotProps {
  className?: string;
  variant?: 'boy' | 'girl' | 'baby';
  number?: number | string;
  action?: MascotAction;
  language?: Language;
  onClick?: () => void;
}

/**
 * Adorable cartoon kid mascot precisely matching the reference images:
 * - Boy (Oliver): Yellow jersey with white numbered badge, coral shorts, black headband with two yellow stripes, sneakers.
 * - Girl (Luna): Mint-green jersey with white numbered badge, coral skirt/shorts, side hair buns with red ties, mint headband, sneakers.
 * Supports interactive actions: idle, welcome-sign, hello, sparkling-eyes, scared-shot, heart-hands.
 */
export const KidMascot: React.FC<KidMascotProps> = ({
  className = 'w-32 h-44',
  variant = 'boy',
  number = 1,
  action = 'idle',
  language,
  onClick,
}) => {
  const badgeNumber = String(number ?? 1).padStart(2, '0');
  const isKh = language === 'kh' || (typeof document !== 'undefined' && document.documentElement.lang === 'kh');

  if (variant === 'girl') {
    return (
      <svg
        viewBox="0 0 160 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${className} select-none ${onClick ? 'cursor-pointer' : ''}`}
        aria-label="Cute Girl Mascot (Luna)"
        onClick={onClick}
      >
        {/* Soft Ground Shadow */}
        <ellipse cx="80" cy="210" rx="38" ry="6" fill="#E2E8F0" />

        {/* Hair Side Buns */}
        <circle cx="34" cy="52" r="16" fill="#262626" stroke="#18181B" strokeWidth="2.8" />
        <circle cx="38" cy="52" r="7" fill="#EE6748" stroke="#18181B" strokeWidth="2" />
        <circle cx="126" cy="52" r="16" fill="#262626" stroke="#18181B" strokeWidth="2.8" />
        <circle cx="122" cy="52" r="7" fill="#EE6748" stroke="#18181B" strokeWidth="2" />

        {/* Head */}
        <circle cx="80" cy="68" r="35" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.8" />

        {/* Ears */}
        <circle cx="47" cy="70" r="7" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.5" />
        <circle cx="113" cy="70" r="7" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.5" />

        {/* Hair Front / Top */}
        <path
          d="M48 68 C44 42, 60 32, 80 32 C100 32, 116 42, 112 68 C104 60, 94 62, 80 63 C66 62, 56 60, 48 68 Z"
          fill="#262626"
          stroke="#18181B"
          strokeWidth="2.8"
        />

        {/* Mint Green Headband */}
        <path
          d="M47 52 C58 45, 102 45, 113 52 L113 61 C102 54, 58 54, 47 61 Z"
          fill="#36B37E"
          stroke="#18181B"
          strokeWidth="2.8"
        />

        {/* Rosy Cheeks */}
        <circle cx="58" cy="76" r={action === 'heart-hands' ? 9 : 7.5} fill="#FFAAA6" opacity="0.9" />
        <circle cx="102" cy="76" r={action === 'heart-hands' ? 9 : 7.5} fill="#FFAAA6" opacity="0.9" />

        {/* Eyebrows */}
        {action === 'scared-shot' ? (
          <>
            <path d="M56 53 Q64 50 71 56" stroke="#18181B" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M89 56 Q96 50 104 53" stroke="#18181B" strokeWidth="2.6" strokeLinecap="round" />
          </>
        ) : (
          <>
            <path d="M58 57 Q65 54 72 58" stroke="#18181B" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M88 58 Q95 54 102 57" stroke="#18181B" strokeWidth="2.5" strokeLinecap="round" />
          </>
        )}

        {/* Eyes based on action */}
        {action === 'scared-shot' ? (
          <>
            <circle cx="66" cy="67" r="7" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.2" />
            <circle cx="66" cy="67" r="2.8" fill="#18181B" />
            <circle cx="94" cy="67" r="7" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.2" />
            <circle cx="94" cy="67" r="2.8" fill="#18181B" />
          </>
        ) : action === 'sparkling-eyes' ? (
          <>
            <ellipse cx="66" cy="67" rx="7.5" ry="8.5" fill="#18181B" />
            <polygon points="66,60 68,66 74,67 68,68 66,74 64,68 58,67 64,66" fill="#FFFFFF" />
            <circle cx="63" cy="71" r="1.4" fill="#FFFFFF" />
            <ellipse cx="94" cy="67" rx="7.5" ry="8.5" fill="#18181B" />
            <polygon points="94,60 96,66 102,67 96,68 94,74 92,68 86,67 92,66" fill="#FFFFFF" />
            <circle cx="91" cy="71" r="1.4" fill="#FFFFFF" />
            {/* Sparkles around head */}
            <polygon points="40,56 42,59 45,60 42,61 40,64 38,61 35,60 38,59" fill="#FABE2C" />
            <polygon points="120,56 122,59 125,60 122,61 120,64 118,61 115,60 118,59" fill="#FABE2C" />
          </>
        ) : action === 'heart-hands' || action === 'hello' ? (
          <>
            {/* Happy curved laughing eyes (⌒ ⌒) */}
            <path d="M60 67 Q67 59 74 67" stroke="#18181B" strokeWidth="3.2" strokeLinecap="round" fill="none" />
            <path d="M86 67 Q93 59 100 67" stroke="#18181B" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          </>
        ) : (
          <>
            {/* Default Big Sparkly Eyes */}
            <ellipse cx="66" cy="67" rx="6.5" ry="7.5" fill="#18181B" />
            <ellipse cx="94" cy="67" rx="6.5" ry="7.5" fill="#18181B" />
            <circle cx="68" cy="64" r="2.8" fill="#FFFFFF" />
            <circle cx="96" cy="64" r="2.8" fill="#FFFFFF" />
            <circle cx="64.5" cy="70" r="1.3" fill="#FFFFFF" />
            <circle cx="92.5" cy="70" r="1.3" fill="#FFFFFF" />
          </>
        )}

        {/* Yellow Dot Nose */}
        <circle cx="80" cy="71" r="2.5" fill="#FABE2C" />

        {/* Smile / Mouth based on action */}
        {action === 'scared-shot' ? (
          <>
            <path d="M73 80 Q76 77 80 80 Q84 83 87 80" stroke="#18181B" strokeWidth="2.6" strokeLinecap="round" fill="none" />
            {/* Sweat drop on forehead */}
            <path d="M112 50 C112 46, 117 41, 117 41 C117 41, 122 46, 122 50 C122 53, 118 56, 112 50 Z" fill="#4AAEE8" stroke="#18181B" strokeWidth="1.8" />
            {/* Comical Syringe */}
            <g transform="translate(14, 85) rotate(-25)">
              <rect x="0" y="0" width="16" height="7" rx="2" fill="#E0F2FE" stroke="#18181B" strokeWidth="1.8" />
              <rect x="2" y="1.5" width="8" height="4" fill="#36B37E" opacity="0.6" />
              <line x1="16" y1="3.5" x2="24" y2="3.5" stroke="#18181B" strokeWidth="1.8" strokeLinecap="round" />
              <line x1="-3" y1="3.5" x2="0" y2="3.5" stroke="#18181B" strokeWidth="1.8" />
              <line x1="-4" y1="1" x2="-4" y2="6" stroke="#18181B" strokeWidth="1.8" strokeLinecap="round" />
            </g>
            <text x="80" y="24" textAnchor="middle" fontSize="16" fontWeight="900" fill="#EE6748">!</text>
          </>
        ) : action === 'hello' ? (
          <g>
            <path d="M73 77 Q80 88 87 77 Z" fill="#EE6748" stroke="#18181B" strokeWidth="2.5" />
            <path d="M76 83 Q80 81 84 83" fill="#FFAAA6" />
          </g>
        ) : (
          <path d="M74 78 Q80 84 86 78" stroke="#18181B" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        )}

        {/* Floating hearts for heart-hands */}
        {action === 'heart-hands' && (
          <g>
            <path d="M38 78 C35 74, 30 76, 32 80 C34 84, 38 87, 38 87 C38 87, 42 84, 44 80 C46 76, 41 74, 38 78 Z" fill="#FF6B8B" />
            <path d="M122 70 C119 66, 114 68, 116 72 C118 76, 122 79, 122 79 C122 79, 126 76, 128 72 C130 68, 125 66, 122 70 Z" fill="#FF85A1" />
          </g>
        )}

        {/* Neck */}
        <rect x="74" y="98" width="12" height="7" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.5" />

        {/* Arms */}
        {action === 'hello' ? (
          <>
            {/* Left Arm at side */}
            <path d="M58 112 C44 116, 38 130, 44 140 C48 136, 52 128, 58 122" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.8" />
            <circle cx="42" cy="142" r="5.5" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.5" />
            {/* Right Arm waving high */}
            <path d="M102 112 C118 100, 130 82, 124 66" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.8" />
            <circle cx="124" cy="66" r="6.5" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.5" />
            <path d="M132 58 Q138 64 135 70" stroke="#FABE2C" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <path d="M137 56 Q144 64 140 72" stroke="#FABE2C" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          </>
        ) : action === 'heart-hands' ? (
          <>
            <path d="M58 112 C64 120, 68 126, 75 125" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.8" />
            <path d="M102 112 C96 120, 92 126, 85 125" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.8" />
            <circle cx="73" cy="127" r="4.5" fill="#FFF3E3" stroke="#18181B" strokeWidth="2" />
            <circle cx="87" cy="127" r="4.5" fill="#FFF3E3" stroke="#18181B" strokeWidth="2" />
            <path d="M80 126 C76 121, 70 123, 72 128 C74 133, 80 137, 80 137 C80 137, 86 133, 88 128 C90 123, 84 121, 80 126 Z" fill="#EE6748" stroke="#18181B" strokeWidth="2.2" />
          </>
        ) : action === 'welcome-sign' ? (
          <>
            <path d="M58 112 C42 116, 26 122, 26 134" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.8" />
            <circle cx="26" cy="134" r="6" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.5" />
            <path d="M102 112 C118 116, 134 122, 134 134" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.8" />
            <circle cx="134" cy="134" r="6" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.5" />
          </>
        ) : (
          <>
            {/* Default arms */}
            <path d="M58 112 C44 116, 38 130, 44 140 C48 136, 52 128, 58 122" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.8" />
            <circle cx="42" cy="142" r="5.5" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.5" />
            <path d="M102 112 C116 116, 122 130, 116 140 C112 136, 108 128, 102 122" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.8" />
            <circle cx="118" cy="142" r="5.5" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.5" />
          </>
        )}

        {/* Jersey Shirt (Mint Green) */}
        <path
          d="M56 104 L104 104 L106 146 L54 146 Z"
          fill="#36B37E"
          stroke="#18181B"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Yellow Shoulder Seams/Trim */}
        <path d="M56 104 L65 118" stroke="#FABE2C" strokeWidth="3" strokeLinecap="round" />
        <path d="M104 104 L95 118" stroke="#FABE2C" strokeWidth="3" strokeLinecap="round" />
        <path d="M72 104 Q80 110 88 104" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />

        {/* Numbered Chest Badge (hidden if holding welcome sign) */}
        {action !== 'welcome-sign' && (
          <>
            <rect x="67" y="115" width="26" height="20" rx="3" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.2" />
            <text
              x="80"
              y="130"
              textAnchor="middle"
              fontSize="12"
              fontWeight="900"
              fill="#18181B"
              fontFamily="system-ui, sans-serif"
            >
              {badgeNumber}
            </text>
          </>
        )}

        {/* Coral Orange Shorts / Skirt */}
        <path
          d="M54 146 L106 146 L104 168 L82 168 L80 154 L78 168 L56 168 Z"
          fill="#EE6748"
          stroke="#18181B"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <line x1="80" y1="146" x2="80" y2="154" stroke="#18181B" strokeWidth="2" strokeDasharray="3 3" />

        {/* Legs */}
        <rect x="60" y="168" width="12" height="22" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.5" />
        <rect x="88" y="168" width="12" height="22" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.5" />

        {/* Mint Sock Bands */}
        <rect x="60" y="182" width="12" height="6" fill="#36B37E" stroke="#18181B" strokeWidth="2" />
        <rect x="88" y="182" width="12" height="6" fill="#36B37E" stroke="#18181B" strokeWidth="2" />

        {/* White Sneakers with Black Outlines & Laces */}
        <path
          d="M52 196 C52 190, 72 190, 74 196 L74 204 L48 204 C46 200, 50 196, 52 196 Z"
          fill="#FFFFFF"
          stroke="#18181B"
          strokeWidth="2.8"
        />
        <path
          d="M86 196 C86 190, 106 190, 108 196 L108 204 L82 204 C80 200, 84 196, 86 196 Z"
          fill="#FFFFFF"
          stroke="#18181B"
          strokeWidth="2.8"
        />
        <rect x="47" y="202" width="28" height="3" fill="#18181B" />
        <rect x="81" y="202" width="28" height="3" fill="#18181B" />
        <line x1="56" y1="194" x2="68" y2="194" stroke="#18181B" strokeWidth="2" />
        <line x1="90" y1="194" x2="102" y2="194" stroke="#18181B" strokeWidth="2" />

        {/* Welcome Signboard overlay (Rendered in front so pants are BEHIND the sign) */}
        {action === 'welcome-sign' && (
          <g>
            <rect x="30" y="116" width="100" height="36" rx="7" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.8" />
            <rect x="34" y="120" width="92" height="28" rx="5" fill="#FEF3D6" />
            {isKh ? (
              <text
                x="80"
                y="138"
                textAnchor="middle"
                fontSize="18" 
                fontWeight="bold"
                className="font-bold"
                fill="#1E7B53"
                stroke="#1E7B53"
                strokeWidth="0.35"
                paintOrder="stroke fill"
                fontFamily="'Kantumruy Pro', sans-serif"
                style={{ fontWeight: 700 }}
              >
                សូមស្វាគមន៍
              </text>
            ) : (
              <text x="80" y="139" textAnchor="middle" fontSize="13" fontWeight="900" fill="#1E7B53" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="0.8">
                WELCOME
              </text>
            )}
            {/* Mascot hands on either side of the sign */}
            <circle cx="28" cy="134" r="6" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.5" />
            <circle cx="132" cy="134" r="6" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.5" />
          </g>
        )}
      </svg>
    );
  }

  // Boy Mascot (Oliver)
  return (
    <svg
      viewBox="0 0 160 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} select-none ${onClick ? 'cursor-pointer' : ''}`}
      aria-label="Cute Boy Mascot (Oliver)"
      onClick={onClick}
    >
      {/* Soft Ground Shadow */}
      <ellipse cx="80" cy="210" rx="38" ry="6" fill="#E2E8F0" />

      {/* Head */}
      <circle cx="80" cy="68" r="35" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.8" />

      {/* Ears */}
      <circle cx="47" cy="70" r="7" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.5" />
      <circle cx="113" cy="70" r="7" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.5" />

      {/* Neat Black Hair on Top */}
      <path
        d="M48 68 C44 42, 60 32, 80 32 C100 32, 116 42, 112 68 C104 60, 94 62, 80 63 C66 62, 56 60, 48 68 Z"
        fill="#262626"
        stroke="#18181B"
        strokeWidth="2.8"
      />

      {/* Dark Headband with Two Yellow Stripes */}
      <path
        d="M47 52 C58 45, 102 45, 113 52 L113 63 C102 56, 58 56, 47 63 Z"
        fill="#18181B"
        stroke="#18181B"
        strokeWidth="2.8"
      />
      <path d="M48 55 C58 49, 102 49, 112 55" stroke="#FABE2C" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M48 59 C58 53, 102 53, 112 59" stroke="#FABE2C" strokeWidth="2.2" strokeLinecap="round" />

      {/* Rosy Cheeks */}
      <circle cx="58" cy="76" r={action === 'heart-hands' ? 9 : 7.5} fill="#FFAAA6" opacity="0.9" />
      <circle cx="102" cy="76" r={action === 'heart-hands' ? 9 : 7.5} fill="#FFAAA6" opacity="0.9" />

      {/* Eyebrows */}
      {action === 'scared-shot' ? (
        <>
          <path d="M56 53 Q64 50 71 56" stroke="#18181B" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M89 56 Q96 50 104 53" stroke="#18181B" strokeWidth="2.6" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M58 57 Q65 54 72 58" stroke="#18181B" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M88 58 Q95 54 102 57" stroke="#18181B" strokeWidth="2.5" strokeLinecap="round" />
        </>
      )}

      {/* Eyes based on action */}
      {action === 'scared-shot' ? (
        <>
          <circle cx="66" cy="67" r="7" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.2" />
          <circle cx="66" cy="67" r="2.8" fill="#18181B" />
          <circle cx="94" cy="67" r="7" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.2" />
          <circle cx="94" cy="67" r="2.8" fill="#18181B" />
        </>
      ) : action === 'sparkling-eyes' ? (
        <>
          <ellipse cx="66" cy="67" rx="7.5" ry="8.5" fill="#18181B" />
          <polygon points="66,60 68,66 74,67 68,68 66,74 64,68 58,67 64,66" fill="#FFFFFF" />
          <circle cx="63" cy="71" r="1.4" fill="#FFFFFF" />
          <ellipse cx="94" cy="67" rx="7.5" ry="8.5" fill="#18181B" />
          <polygon points="94,60 96,66 102,67 96,68 94,74 92,68 86,67 92,66" fill="#FFFFFF" />
          <circle cx="91" cy="71" r="1.4" fill="#FFFFFF" />
          {/* Sparkles around head */}
          <polygon points="40,56 42,59 45,60 42,61 40,64 38,61 35,60 38,59" fill="#FABE2C" />
          <polygon points="120,56 122,59 125,60 122,61 120,64 118,61 115,60 118,59" fill="#FABE2C" />
        </>
      ) : (
        <>
          {/* Closed Smiling Eyes (⌒ shape, matching Image 1 & 2) */}
          <path d="M60 67 Q67 59 74 67" stroke="#18181B" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <path d="M86 67 Q93 59 100 67" stroke="#18181B" strokeWidth="3.2" strokeLinecap="round" fill="none" />
        </>
      )}

      {/* Yellow Dot Nose */}
      <circle cx="80" cy="71" r="2.5" fill="#FABE2C" />

      {/* Cheerful Curved Smile or Mouth based on action */}
      {action === 'scared-shot' ? (
        <>
          <path d="M73 80 Q76 77 80 80 Q84 83 87 80" stroke="#18181B" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          {/* Sweat drop on forehead */}
          <path d="M112 50 C112 46, 117 41, 117 41 C117 41, 122 46, 122 50 C122 53, 118 56, 112 50 Z" fill="#4AAEE8" stroke="#18181B" strokeWidth="1.8" />
          {/* Comical Syringe */}
          <g transform="translate(14, 85) rotate(-25)">
            <rect x="0" y="0" width="16" height="7" rx="2" fill="#E0F2FE" stroke="#18181B" strokeWidth="1.8" />
            <rect x="2" y="1.5" width="8" height="4" fill="#36B37E" opacity="0.6" />
            <line x1="16" y1="3.5" x2="24" y2="3.5" stroke="#18181B" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="-3" y1="3.5" x2="0" y2="3.5" stroke="#18181B" strokeWidth="1.8" />
            <line x1="-4" y1="1" x2="-4" y2="6" stroke="#18181B" strokeWidth="1.8" strokeLinecap="round" />
          </g>
          <text x="80" y="24" textAnchor="middle" fontSize="16" fontWeight="900" fill="#EE6748">!</text>
        </>
      ) : action === 'hello' ? (
        <g>
          <path d="M73 77 Q80 88 87 77 Z" fill="#EE6748" stroke="#18181B" strokeWidth="2.5" />
          <path d="M76 83 Q80 81 84 83" fill="#FFAAA6" />
        </g>
      ) : (
        <path d="M74 78 Q80 84 86 78" stroke="#18181B" strokeWidth="2.8" strokeLinecap="round" fill="none" />
      )}

      {/* Floating hearts for heart-hands */}
      {action === 'heart-hands' && (
        <g>
          <path d="M38 78 C35 74, 30 76, 32 80 C34 84, 38 87, 38 87 C38 87, 42 84, 44 80 C46 76, 41 74, 38 78 Z" fill="#FF6B8B" />
          <path d="M122 70 C119 66, 114 68, 116 72 C118 76, 122 79, 122 79 C122 79, 126 76, 128 72 C130 68, 125 66, 122 70 Z" fill="#FF85A1" />
        </g>
      )}

      {/* Neck */}
      <rect x="74" y="98" width="12" height="7" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.5" />

      {/* Arms based on action */}
      {action === 'hello' ? (
        <>
          {/* Left Arm at side */}
          <path d="M58 112 C44 116, 38 130, 44 140 C48 136, 52 128, 58 122" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.8" />
          <circle cx="42" cy="142" r="5.5" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.5" />
          {/* Right Arm waving high */}
          <path d="M102 112 C118 100, 130 82, 124 66" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.8" />
          <circle cx="124" cy="66" r="6.5" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.5" />
          <path d="M132 58 Q138 64 135 70" stroke="#FABE2C" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M137 56 Q144 64 140 72" stroke="#FABE2C" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </>
      ) : action === 'heart-hands' ? (
        <>
          <path d="M58 112 C64 120, 68 126, 75 125" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.8" />
          <path d="M102 112 C96 120, 92 126, 85 125" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.8" />
          <circle cx="73" cy="127" r="4.5" fill="#FFF3E3" stroke="#18181B" strokeWidth="2" />
          <circle cx="87" cy="127" r="4.5" fill="#FFF3E3" stroke="#18181B" strokeWidth="2" />
          <path d="M80 126 C76 121, 70 123, 72 128 C74 133, 80 137, 80 137 C80 137, 86 133, 88 128 C90 123, 84 121, 80 126 Z" fill="#EE6748" stroke="#18181B" strokeWidth="2.2" />
        </>
      ) : action === 'welcome-sign' ? (
        <>
          <path d="M58 112 C42 116, 26 122, 26 134" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.8" />
          <circle cx="26" cy="134" r="6" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.5" />
          <path d="M102 112 C118 116, 134 122, 134 134" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.8" />
          <circle cx="134" cy="134" r="6" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.5" />
        </>
      ) : (
        <>
          {/* Default Arms */}
          <path d="M58 112 C44 116, 38 130, 44 140 C48 136, 52 128, 58 122" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.8" />
          <circle cx="42" cy="142" r="5.5" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.5" />
          <path d="M102 112 C116 116, 122 130, 116 140 C112 136, 108 128, 102 122" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.8" />
          <circle cx="118" cy="142" r="5.5" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.5" />
        </>
      )}

      {/* Yellow Jersey Shirt (matching Image 1) */}
      <path
        d="M56 104 L104 104 L106 146 L54 146 Z"
        fill="#FABE2C"
        stroke="#18181B"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Shoulder Seams */}
      <path d="M56 104 L65 118" stroke="#18181B" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M104 104 L95 118" stroke="#18181B" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M72 104 Q80 110 88 104" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />

      {/* White Numbered Chest Badge (hidden if holding welcome sign) */}
      {action !== 'welcome-sign' && (
        <>
          <rect x="67" y="115" width="26" height="20" rx="3" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.2" />
          <text
            x="80"
            y="130"
            textAnchor="middle"
            fontSize="12"
            fontWeight="900"
            fill="#18181B"
            fontFamily="system-ui, sans-serif"
          >
            {badgeNumber}
          </text>
        </>
      )}

      {/* Coral Orange Shorts */}
      <path
        d="M54 146 L106 146 L104 168 L82 168 L80 154 L78 168 L56 168 Z"
        fill="#EE6748"
        stroke="#18181B"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <line x1="80" y1="146" x2="80" y2="154" stroke="#18181B" strokeWidth="2" strokeDasharray="3 3" />

      {/* Legs */}
      <rect x="60" y="168" width="12" height="22" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.5" />
      <rect x="88" y="168" width="12" height="22" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.5" />

      {/* White Socks with Mint Green Bands */}
      <rect x="60" y="182" width="12" height="6" fill="#36B37E" stroke="#18181B" strokeWidth="2" />
      <rect x="88" y="182" width="12" height="6" fill="#36B37E" stroke="#18181B" strokeWidth="2" />

      {/* White Sneakers with Black Outlines & Laces */}
      <path
        d="M52 196 C52 190, 72 190, 74 196 L74 204 L48 204 C46 200, 50 196, 52 196 Z"
        fill="#FFFFFF"
        stroke="#18181B"
        strokeWidth="2.8"
      />
      <path
        d="M86 196 C86 190, 106 190, 108 196 L108 204 L82 204 C80 200, 84 196, 86 196 Z"
        fill="#FFFFFF"
        stroke="#18181B"
        strokeWidth="2.8"
      />
      <rect x="47" y="202" width="28" height="3" fill="#18181B" />
      <rect x="81" y="202" width="28" height="3" fill="#18181B" />
      <line x1="56" y1="194" x2="68" y2="194" stroke="#18181B" strokeWidth="2" />
      <line x1="90" y1="194" x2="102" y2="194" stroke="#18181B" strokeWidth="2" />

      {/* Welcome Signboard overlay (Rendered in front so pants are BEHIND the sign) */}
      {action === 'welcome-sign' && (
        <g>
          <rect x="30" y="116" width="100" height="36" rx="7" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.8" />
          <rect x="34" y="120" width="92" height="28" rx="5" fill="#FEF3D6" />
          {isKh ? (
            <text
              x="80"
              y="138"
              textAnchor="middle"
              fontSize="18"
              fontWeight="bold"
              className="font-bold"
              fill="#1E7B53"
              stroke="#1E7B53"
              strokeWidth="0.35"
              paintOrder="stroke fill"
              fontFamily="'Kantumruy Pro', sans-serif"
              style={{ fontWeight: 700 }}
            >
              សូមស្វាគមន៍
            </text>
          ) : (
            <text x="80" y="139" textAnchor="middle" fontSize="13" fontWeight="900" fill="#1E7B53" fontFamily="Plus Jakarta Sans, sans-serif" letterSpacing="0.8">
              WELCOME
            </text>
          )}
          {/* Mascot hands on either side of the sign */}
          <circle cx="28" cy="134" r="6" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.5" />
          <circle cx="132" cy="134" r="6" fill="#FFF3E3" stroke="#18181B" strokeWidth="2.5" />
        </g>
      )}
    </svg>
  );
};

/**
 * Circular Kid Avatar Face (matching Image 1, 2, 3, 5 avatar badges)
 */
export const KidAvatarFace: React.FC<{
  className?: string;
  bg?: string;
  variant?: 'boy' | 'girl' | 'baby';
}> = ({ className = 'w-9 h-9', bg = '#FABE2C', variant = 'boy' }) => {
  if (variant === 'girl') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${className} shrink-0 select-none`}
      >
        {/* Background Circle */}
        <circle cx="32" cy="32" r="30" fill={bg} stroke="#18181B" strokeWidth="2.5" />

        {/* Side Buns */}
        <circle cx="14" cy="24" r="8" fill="#262626" stroke="#18181B" strokeWidth="1.8" />
        <circle cx="16" cy="24" r="3.5" fill="#EE6748" />
        <circle cx="50" cy="24" r="8" fill="#262626" stroke="#18181B" strokeWidth="1.8" />
        <circle cx="48" cy="24" r="3.5" fill="#EE6748" />

        {/* Head */}
        <circle cx="32" cy="36" r="17" fill="#FFF3E3" stroke="#18181B" strokeWidth="2" />

        {/* Hair Top */}
        <path
          d="M17 34 C16 22, 24 16, 32 16 C40 16, 48 22, 47 34 C43 28, 38 29, 32 30 C26 29, 21 28, 17 34 Z"
          fill="#262626"
          stroke="#18181B"
          strokeWidth="1.8"
        />

        {/* Mint Headband */}
        <path
          d="M17 26 C22 22, 42 22, 47 26 L47 30 C42 26, 22 26, 17 30 Z"
          fill="#36B37E"
          stroke="#18181B"
          strokeWidth="1.8"
        />

        {/* Cheeks */}
        <circle cx="23" cy="40" r="3" fill="#FFAAA6" />
        <circle cx="41" cy="40" r="3" fill="#FFAAA6" />

        {/* Eyes */}
        <ellipse cx="26" cy="35" rx="3" ry="3.5" fill="#18181B" />
        <ellipse cx="38" cy="35" rx="3" ry="3.5" fill="#18181B" />
        <circle cx="27" cy="34" r="1.2" fill="#FFFFFF" />
        <circle cx="39" cy="34" r="1.2" fill="#FFFFFF" />

        {/* Nose */}
        <circle cx="32" cy="37" r="1.2" fill="#FABE2C" />

        {/* Smile */}
        <path d="M29 42 Q32 46 35 42" stroke="#18181B" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      </svg>
    );
  }

  if (variant === 'baby') {
    return (
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${className} shrink-0 select-none`}
      >
        {/* Tiny Hair Curl on Top */}
        <path
          d="M32 18 Q32 10 36 12 Q38 14 36 16"
          stroke="#18181B"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Dot Eyes */}
        <circle cx="25" cy="32" r="2.8" fill="#18181B" />
        <circle cx="39" cy="32" r="2.8" fill="#18181B" />

        {/* Cheeks */}
        <circle cx="21" cy="37" r="3.2" fill="#FFAAA6" opacity="0.9" />
        <circle cx="43" cy="37" r="3.2" fill="#FFAAA6" opacity="0.9" />

        {/* Smile */}
        <path
          d="M27 38 Q32 44 37 38"
          stroke="#18181B"
          strokeWidth="2.6"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    );
  }

  // Boy Avatar (Oliver)
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} shrink-0 select-none`}
    >
      {/* Background Circle */}
      <circle cx="32" cy="32" r="30" fill={bg} stroke="#18181B" strokeWidth="2.5" />

      {/* Head */}
      <circle cx="32" cy="35" r="17" fill="#FFF3E3" stroke="#18181B" strokeWidth="2" />

      {/* Black Hair Top */}
      <path
        d="M17 33 C16 21, 24 15, 32 15 C40 15, 48 21, 47 33 C43 27, 38 28, 32 29 C26 28, 21 27, 17 33 Z"
        fill="#262626"
        stroke="#18181B"
        strokeWidth="1.8"
      />

      {/* Black Headband with Yellow Stripes */}
      <path
        d="M17 26 C22 22, 42 22, 47 26 L47 31 C42 27, 22 27, 17 31 Z"
        fill="#18181B"
        stroke="#18181B"
        strokeWidth="1.8"
      />
      <path d="M18 27 C23 24, 41 24, 46 27" stroke="#FABE2C" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M18 29 C23 26, 41 26, 46 29" stroke="#FABE2C" strokeWidth="1.2" strokeLinecap="round" />

      {/* Cheeks */}
      <circle cx="23" cy="39" r="3" fill="#FFAAA6" />
      <circle cx="41" cy="39" r="3" fill="#FFAAA6" />

      {/* Closed Smiling Eyes (⌒ shape) */}
      <path d="M23 35 Q26 31 29 35" stroke="#18181B" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M35 35 Q38 31 41 35" stroke="#18181B" strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Nose */}
      <circle cx="32" cy="37" r="1.2" fill="#FABE2C" />

      {/* Smile */}
      <path d="M29 41 Q32 45 35 41" stroke="#18181B" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </svg>
  );
};
