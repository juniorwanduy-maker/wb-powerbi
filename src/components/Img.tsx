import { useState } from "react";
import { cn } from "@/lib/utils";

interface ImgProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  alt: string;
  /** Classes do contêiner que recorta a imagem */
  frameClassName?: string;
  /** Aplica dessaturação que ganha cor no hover do grupo */
  editorial?: boolean;
}

/** Imagem com carregamento preguiçoso, fade de entrada e fundo areia enquanto carrega. */
export function Img({ frameClassName, className, editorial = true, loading = "lazy", ...props }: ImgProps) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={cn("relative overflow-hidden bg-surface", frameClassName)}>
      <img
        {...props}
        loading={loading}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={cn(
          editorial ? "img-zoom" : "h-full w-full object-cover",
          "opacity-0 [transition-property:opacity,transform,filter]",
          loaded && "opacity-100",
          className,
        )}
      />
    </div>
  );
}
