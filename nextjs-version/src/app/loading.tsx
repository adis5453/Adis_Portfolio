import CubeLoader from "@/components/ui/cube-loader";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] bg-background flex items-center justify-center">
      <CubeLoader />
    </div>
  );
}
