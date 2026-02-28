import { HeartPulse } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { buildImageUrl } from "@/utils/buildImageUrl";

interface LogoProps {
  className?: string;
  logoData?: {
    image?: string;
    alt?: string;
    link?: string;
  };
  companyName?: string;
}

export const Logo = ({ className, logoData, companyName }: LogoProps) => {
  const href = logoData?.link || "/";
  
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-2 font-headline text-lg font-bold text-foreground",
        className
      )}
    >
      {logoData?.image ? (
        <Image
          src={buildImageUrl(logoData.image)}
          alt={logoData.alt || "Company Logo"}
          width={60}
          height={60}
          className="object-contain"
        />
      ) : (
        <div className="bg-primary p-2 rounded-md">
          <HeartPulse className="h-6 w-6 text-primary-foreground" />
        </div>
      )}
      {companyName && companyName.trim() && <span>{companyName}</span>}
    </Link>
  );
};
