import {Skeleton} from "@heroui/react";
import { HeaderSkeleton } from "./HeaderSkeleton";

export function HomeSkeleton() {
  return (
    <div className="absolute w-full z-100 bg-[var(--bg-color)]">
        <HeaderSkeleton/>

        {/* hero section */}
        <div className="flex lg:flex-row flex-col">
            <div className="lg:mx-30 lg:my-40 my-20 center lg:block flex justify-center flex-col itmes-center">
                <Skeleton className="w-60 h-10 my-5 lg:mx-0 mx-auto rounded-lg" />
                <Skeleton className="w-80 mx-auto h-10 lg:w-120 lg:h-15 my-2 rounded-lg" />
                <Skeleton className="w-80 mx-auto h-10 lg:w-120 lg:h-15 my-2 rounded-lg" />
                <Skeleton className="w-full h-5 my-2 mx-auto rounded-lg" />
                <Skeleton className="w-full h-5 my-2 mx-auto rounded-lg" />
                <Skeleton className="w-full h-5 my-2 mx-auto rounded-lg" />
                <div className="flex lg:flex-row flex-col">
                    <Skeleton className="w-50 h-15 my-2 mx-auto rounded-lg" />
                    <Skeleton className="w-50 h-15 my-2 mx-auto rounded-lg" />
                </div>
            </div>
            <div className="lg:my-50 lg:mx-30">
                <Skeleton className="w-80 h-80 mx-auto lg:w-120 lg:h-120 rounded-lg" />
            </div>
        </div>

        
    </div>
  );
}