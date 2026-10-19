import { Skeleton } from "@heroui/react";
import { HeaderSkeleton } from "./HeaderSkeleton";

function ContactSkeleton() {
  return (
     <div className="absolute w-full z-100 bg-[var(--bg-color)]">
      <HeaderSkeleton />

      <div className="lg:w-[80%] mx-auto px-4 py-10 my-6 flex justify-between items-center flex-col">
          <Skeleton className="w-30 h-10 rounded-xl mb-6" />
          <Skeleton className="w-100 h-10 rounded-xl mb-6" />
          <Skeleton className="w-[80%] lg:w-200 my-2 h-5 rounded-xl" />
          <Skeleton className="w-[80%] lg:w-200 my-2 h-5 rounded-xl" />
      </div>
     
      <div className="lg:w-[80%] mx-auto px-4 py-10 my-6 lg:grid grid-cols-3 gap-10">
          <Skeleton className=" h-70 my-4 rounded-xl" />
          <Skeleton className=" h-70 my-4 rounded-xl col-span-2" />
      </div>
    </div>
  )
}

export default ContactSkeleton