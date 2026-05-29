"use client";
import { Star } from "lucide-react";

const reviews = [
  { name: "Mateus R.", rating: 5, text: "Qualidade incrível, entrega rápida. Com certeza compro de novo!", location: "São Paulo, SP" },
  { name: "Camila O.", rating: 5, text: "O moletom chegou perfeito. Material muito bom e o caimento é excelente.", location: "Rio de Janeiro, RJ" },
  { name: "Lucas M.", rating: 4, text: "Os tênis são lindos e super confortáveis. Recomendo 100%.", location: "Belo Horizonte, MG" },
];

export function TestimonialsSection() {
  return (
    <section className="max-w-[1400px] mx-auto px-6 py-16">
      <h2 className="text-3xl font-black text-[#111] tracking-tight mb-8">O que dizem sobre nós</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reviews.map((r) => (
          <div key={r.name} className="bg-[#f5f5f5] rounded-2xl p-6">
            <div className="flex gap-0.5 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className={i < r.rating ? "text-[#111] fill-[#111]" : "text-[#e5e5e5] fill-[#e5e5e5]"} />
              ))}
            </div>
            <p className="text-[#111] text-sm leading-relaxed mb-4">&ldquo;{r.text}&rdquo;</p>
            <div>
              <p className="text-sm font-bold text-[#111]">{r.name}</p>
              <p className="text-xs text-[#757575]">{r.location}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
