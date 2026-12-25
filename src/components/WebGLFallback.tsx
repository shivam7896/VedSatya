'use client';

import React from 'react';
import Image from 'next/image';
import { ASSET_PATHS } from '@/config/assets';
import { SITE_CONFIG } from '@/config/site';

/**
 * Premium static visual fallback displayed when WebGL is unavailable or encounters a context error.
 */
export function WebGLFallback() {
  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at 68% 44%, #0E3466 0%, #071A38 48%, #040E20 100%)',
      }}
      aria-hidden="true"
    >
      {ASSET_PATHS.textures.productFallbackImage ? (
        <Image
          src={ASSET_PATHS.textures.productFallbackImage}
          alt={SITE_CONFIG.product.name}
          width={560}
          height={760}
          className="absolute right-[10%] top-1/2 -translate-y-1/2 h-[65vh] w-auto object-contain opacity-90"
        />
      ) : (
        <div className="hidden md:flex absolute right-[14%] top-1/2 -translate-y-1/2 flex-col items-center opacity-90">
          {/* Refined CSS silhouette of the white S.P.R Capsule bottle */}
          <div className="w-28 h-10 rounded-t-md bg-gradient-to-r from-[#DCE5F0] via-[#FFFFFF] to-[#D4E0ED] border border-[#0A2F6E]/10 shadow-md" />
          <div className="w-24 h-2 bg-[#E3ECF5]" />
          <div className="w-40 h-56 rounded-t-[1.7rem] rounded-b-xl bg-gradient-to-br from-[#FFFFFF] via-[#F2F6FA] to-[#DCE7F2] shadow-2xl flex items-center justify-center overflow-hidden">
            <div className="w-full h-36 bg-white flex flex-col items-center justify-between text-center pt-3">
              <span className="editorial-serif text-sm font-semibold">
                <span className="text-[#1F7D34]">Ved</span>
                <span className="text-[#0A2F6E]">Satya</span>
              </span>
              <div>
                <span className="block text-2xl font-bold text-[#0A2F6E] leading-none">
                  S.P.R
                </span>
                <span className="block text-[9px] tracking-[0.22em] text-[#1F7D34] uppercase mt-1">
                  Capsule
                </span>
              </div>
              <div className="w-full py-1.5 bg-gradient-to-r from-[#0A2F6E] via-[#1C7CD6] to-[#0A2F6E] text-white text-[9px] font-medium">
                30 Veg Capsules
              </div>
            </div>
          </div>
          <div className="w-44 h-[1px] bg-[#248CE0]/45 mt-6" />
        </div>
      )}
    </div>
  );
}
