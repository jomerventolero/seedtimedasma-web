"use client";

import React from "react";
import { WobbleCard } from "./ui/wobble-card";
import { Clock } from "lucide-react";
import Image from "next/image";

export function ServicesWobbleCardDemo() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 max-w-7xl mx-auto w-full">
      {/* Sunday Service Card */}
      <WobbleCard
        containerClassName="col-span-1 lg:col-span-2 h-full bg-orange-500/90 min-h-[400px] lg:min-h-[300px]"
        className=""
      >
        <div className="max-w-xs">
          <div className="bg-white/20 w-12 h-12 rounded-full flex items-center justify-center mb-4">
            <Clock className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-left text-balance text-2xl lg:text-4xl font-bold tracking-[-0.015em] text-white">
            Sunday Service
          </h2>
          <p className="mt-4 text-left text-lg text-white/90">
            Join us for our main worship service every Sunday at 10:00 AM
          </p>
        </div>
        <Image
          src="/images/sunday-service.png"
          width={500}
          height={500}
          alt="Sunday Service"
          className="absolute -right-4 lg:-right-[10%] -bottom-10 object-cover h-[120%] rounded-2xl opacity-50 hidden sm:block"
        />
      </WobbleCard>
      
      {/* Mid-Week Service Card */}
      <WobbleCard containerClassName="col-span-1 min-h-[300px] bg-violet-600/90">
        <div className="bg-white/20 w-12 h-12 rounded-full flex items-center justify-center mb-4">
          <Clock className="w-6 h-6 text-white" />
        </div>
        <h2 className="max-w-80 text-left text-balance text-2xl lg:text-3xl font-bold tracking-[-0.015em] text-white">
          Mid-Week Service
        </h2>
        <p className="mt-4 text-left text-lg text-white/90">
        Join us for Prayer & Training every Wednesday at 7:00 PM
        </p>
        <Image
          src="/images/midweek.png"
          width={500}
          height={500}
          alt="Sunday Service"
          className="absolute -right-4 lg:-right-[20%] -bottom-10 object-cover h-[120%] rounded-2xl opacity-30 hidden sm:block"
        />
      </WobbleCard>

      {/* Youth LAUD Card */}
      <WobbleCard containerClassName="col-span-1 lg:col-span-3 bg-blue-600/90 min-h-[500px] lg:min-h-[600px] xl:min-h-[300px]">
        <div className="max-w-sm">
          <div className="bg-white/20 w-12 h-12 rounded-full flex items-center justify-center mb-4">
            <Clock className="w-6 h-6 text-white" />
          </div>
          <h2 className="max-w-sm md:max-w-lg text-left text-balance text-2xl lg:text-4xl font-bold tracking-[-0.015em] text-white">
            Youth LAUD
          </h2>
          <p className="mt-4 text-left text-lg text-white/90">
          Youth Gathering every Friday at 6:00 PM
          </p>
        </div>  
        <Image
          src="/images/youthservice.png"
          width={500}
          height={500}
          alt="Mid-Week Service"
          className="absolute -right-10 md:-right-[10%] lg:-right-[10%] -bottom-10 object-cover h-[120%] rounded-2xl opacity-50 hidden sm:block"
        />
      </WobbleCard>
    </div>
  );
}
