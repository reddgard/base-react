import { cn } from "@/lib/utils";
import { motion } from "motion/react";

interface Props {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
  gradientClass?: string;
}

export const CustomJumbotron = ({
  title,
  subtitle = "",
  gradientClass = "",
  children = undefined,
}: Props) => {
  return (
    <section>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={cn("overflow-hidden rounded-3xl text-white", gradientClass)}
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold">{title}</h2>
            {subtitle && (
              <p className="max-w-[600px] text-white/80">{subtitle}</p>
            )}

            {children}
          </div>
          <div className="hidden lg:block">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 50,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
              className="relative h-40 w-40"
            >
              <div className="absolute inset-0 rounded-full bg-white/10 backdrop-blur-md" />
              <div className="absolute inset-4 rounded-full bg-white/20" />
              <div className="absolute inset-8 rounded-full bg-white/30" />
              <div className="absolute inset-12 rounded-full bg-white/40" />
              <div className="absolute inset-16 rounded-full bg-white/50" />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
