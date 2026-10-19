import { Skeleton } from "@heroui/react";
import { HeaderSkeleton } from "./HeaderSkeleton";

function FindDonorSkeleton() {
  return (
    <div className="absolute w-full z-100 bg-[var(--bg-color)]">
      <HeaderSkeleton />

      <div className="lg:w-[80%] mx-auto px-4 py-10 my-6 lg:flex justify-between items-center">
        <div className="flex items-center flex-col lg:block">
          <Skeleton className="w-100 h-10 rounded-xl mb-6" />
          <Skeleton className="w-[80%] lg:w-200 my-2 h-5 rounded-xl" />
          <Skeleton className="w-[80%] lg:w-200 my-2 h-5 rounded-xl lg:hidden" />
          <Skeleton className="w-[80%] lg:w-200 my-2 h-5 rounded-xl lg:hidden" />
        </div>
        <div className="flex items-center justify-center my-10">
          <Skeleton className="w-40 mx-4 h-10 rounded-xl" />
          <Skeleton className="w-40 mx-4 h-10 rounded-xl" />
        </div>
      </div>
      <div className="lg:w-[80%] mx-auto px-4 py-10 my-6 lg:flex justify-center items-center">
        <div className="lg:flex justify-between">
          <Skeleton className=" my-10 lg:w-60 lg:my-0 mx-5 h-25 rounded-xl" />
          <Skeleton className=" my-10 lg:w-60 lg:my-0 mx-5 h-25 rounded-xl" />
          <Skeleton className=" my-10 lg:w-60 lg:my-0 mx-5 h-25 rounded-xl" />
          <Skeleton className=" my-10 lg:w-60 lg:my-0 mx-5 h-25 rounded-xl" />
        </div>
      </div>
      <div className="lg:w-[80%] mx-auto px-4 py-10 my-6 lg:flex justify-center items-center">
          <Skeleton className=" h-50 lg:w-300 rounded-xl" />
      </div>
    </div>
  );
}

export default FindDonorSkeleton;
