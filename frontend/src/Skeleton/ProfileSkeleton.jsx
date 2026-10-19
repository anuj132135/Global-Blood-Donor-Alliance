import { Skeleton } from "@heroui/react";
import { HeaderSkeleton } from "./HeaderSkeleton";

function ProfileSkeleton() {
  return (
    <div className="absolute w-full z-100 bg-[var(--bg-color)]">
      <HeaderSkeleton />

      <div className="lg:grid grid-cols-12 gap-10 m-5">
          <Skeleton className="w-15 h-[80vh] hidden lg:block" />
        <div className=" lg:float-right col-span-11">
          <Skeleton className="w-[95%] h-20 hidden lg:block" />
          <Skeleton className="w-[95%] h-50 my-5" />
          <Skeleton className="w-[95%] h-100 my-5" />
        </div>
      </div>
    </div>
  );
}

export default ProfileSkeleton;
