import Image from "next/image";
import Link from "next/link";
import logo from "../../../public/images/logo.png";
import logoLight from "../../../public/images/logo-light.png";

// light = white wordmark for dark backgrounds (footer)
export default function Logo({ light = false, size = "md" }) {
  const big = size === "lg";
  return (
    <Link href="/#home" className="flex shrink-0 items-center" aria-label="Authy Foods home">
      <Image
        src={light ? logoLight : logo}
        alt="Authy Foods – Zero Sugar, Pure Superfoods"
        sizes={big ? "300px" : "272px"}
        loading={light ? "lazy" : "eager"}
        className={big ? "h-auto w-full max-w-[300px]" : "h-11 w-auto sm:h-14 xl:h-16"}
      />
    </Link>
  );
}
