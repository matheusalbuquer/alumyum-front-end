
import { ChevronRight } from "lucide-react";

export default function BreadcrumbProduto({ categoria, nome }) {
    return (
        <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-gray-500">

            <span className="cursor-pointer transition hover:text-[#B51B00]">
                Início
            </span>

            <ChevronRight size={15} />

            <span className="cursor-pointer transition hover:text-[#B51B00]">
                {categoria}
            </span>

            <ChevronRight size={15} />

            <span className="font-semibold text-[#B51B00]">
                {nome}
            </span>

        </div>
    );
}
