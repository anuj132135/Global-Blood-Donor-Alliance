import {Skeleton} from "@heroui/react";
import { HeaderSkeleton } from "./HeaderSkeleton";

export function AboutSkeleton() {
  return (
    <div className="absolute w-full z-100 bg-[var(--bg-color)]">
        <HeaderSkeleton/>

        <div className="w-full px-4 lg:px-16 py-12 lg:py-20">

            {/* Section Header */}
            <div className="flex flex-col items-center text-center">

                {/* Badge */}
                <Skeleton className="w-80 lg:w-105 h-10 rounded-full mb-8" />

                {/* Heading */}
                <div className="flex flex-col items-center gap-2">
                    <Skeleton className="w-80 lg:w-180 h-12 lg:h-14 rounded-lg" />
                    <Skeleton className="w-72 lg:w-160 h-12 lg:h-14 rounded-lg" />
                </div>

                {/* Description */}
                <div className="flex flex-col items-center gap-2 mt-8">
                    <Skeleton className="w-80 lg:w-230 h-5 rounded-md" />
                    <Skeleton className="w-72 lg:w-180 h-5 rounded-md" />
                </div>

            </div>


            {/* 6 Cards */}
            <div className="
                grid
                grid-cols-1
                lg:grid-cols-3
                gap-6
                lg:gap-14
                mt-10
                lg:mt-12
            ">

                {Array.from({ length: 6 }).map((_, index) => (
                    <div
                        key={index}
                        className="
                            bg-[var(--bg-box-color)]
                            rounded-2xl
                            min-h-[290px]
                            lg:min-h-[295px]
                            px-8
                            lg:px-8
                            py-10
                            lg:py-12
                            flex
                            flex-col
                        "
                    >

                        {/* Icon */}
                        <Skeleton className="w-10 h-10 rounded-lg mb-14 lg:mb-16" />

                        {/* Card Title */}
                        <Skeleton
                            className={`
                                h-7
                                rounded-md
                                mb-7
                                ${
                                    index === 3
                                        ? "w-64"
                                        : index === 5
                                        ? "w-48"
                                        : "w-60"
                                }
                            `}
                        />

                        {/* Card Description */}
                        <div className="space-y-2">
                            <Skeleton className="w-full h-5 rounded-md" />
                            <Skeleton className="w-4/5 h-5 rounded-md" />
                        </div>

                    </div>
                ))}

            </div>

        </div>

    </div>
  );
}