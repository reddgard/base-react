import { Spinner } from "@/components/ui/spinner";

export const LoadingPage = () => {
  return (
    <div className="flex items-center justify-center h-screen">
      <Spinner className="size-8" />
    </div>
  );
};
