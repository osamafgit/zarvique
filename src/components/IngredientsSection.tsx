import React, { useState } from 'react';
import { INGREDIENTS_DATA } from '../config/storeConfig';
import { Leaf, Sparkles, CheckCircle2, ChevronRight, Info } from 'lucide-react';
import { IngredientItem } from '../types';

export const IngredientsSection: React.FC = () => {
  const [selectedIngredient, setSelectedIngredient] = useState<IngredientItem | null>(null);

  return (
    <section id="ingredients" className="py-16 lg:py-24 bg-[#151A12] border-t border-b border-[#D4A72C]/20 relative overflow-hidden">
      
      {/* Background Decorative Graphic */}
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-96 h-96 bg-[#536B32]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#D4A72C] tracking-widest uppercase">Pure Cold-Pressed Botanicals</span>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#F5F1E6] mt-2">
            10 Herbal Powerhouse Ingredients
          </h2>
          <p className="text-sm text-[#B9B5A8] mt-3">
            Carefully selected time-tested herbs and plant oils blended in optimal ratios for scalp revival.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-[#D4A72C] to-[#F1D477] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Feature Hero Flatlay + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-center">
          
          {/* Flatlay Image Banner */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-[#D4A72C]/30 gold-glow bg-[#080B08]">
            <img
              src="/src/assets/images/zarvique_herbs_flatlay_1786196358364.jpg"
              alt="Natural Herbal Hair Care Ingredients"
              className="w-full h-80 lg:h-[460px] object-cover object-center"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080B08] via-transparent to-transparent opacity-80"></div>
            <div className="absolute bottom-4 left-4 right-4 p-4 bg-[#080B08]/90 backdrop-blur-md rounded-xl border border-[#D4A72C]/30">
              <span className="text-xs font-bold text-[#F1D477] uppercase block mb-1">Authentic Herbal Essence</span>
              <p className="text-xs text-[#B9B5A8]">
                No synthetic fragrances, mineral oil, silicones or harmful preservatives. 100% natural oil blend.
              </p>
            </div>
          </div>

          {/* 10 Ingredients Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {INGREDIENTS_DATA.map((ingredient) => (
              <div
                key={ingredient.id}
                onClick={() => setSelectedIngredient(ingredient)}
                className="bg-[#080B08] p-4 rounded-xl border border-[#D4A72C]/20 hover:border-[#D4A72C] transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-[#536B32]/20 border border-[#536B32]/40 text-[#D4A72C]">
                        <Leaf className="w-4 h-4" />
                      </div>
                      <h3 className="font-serif font-bold text-base text-[#F1D477] group-hover:text-[#F5F1E6] transition-colors">
                        {ingredient.name}
                      </h3>
                    </div>
                    {ingredient.urduName && (
                      <span className="text-xs text-[#D4A72C] font-semibold bg-[#151A12] px-2 py-0.5 rounded border border-[#D4A72C]/20">
                        {ingredient.urduName}
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-[#B9B5A8] line-clamp-2 leading-relaxed">
                    {ingredient.shortDesc}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-[#151A12] flex items-center justify-between text-[11px] text-[#D4A72C]">
                  <span>{ingredient.benefits[0]}</span>
                  <span className="flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                    Details <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Modal for Ingredient Details */}
        {selectedIngredient && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#080B08]/80 backdrop-blur-sm animate-fadeIn">
            <div className="bg-[#151A12] border border-[#D4A72C] rounded-2xl max-w-lg w-full p-6 relative shadow-2xl space-y-4">
              <button
                onClick={() => setSelectedIngredient(null)}
                className="absolute top-4 right-4 text-[#B9B5A8] hover:text-[#F5F1E6] p-1 text-lg font-bold"
              >
                ✕
              </button>

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#080B08] border border-[#D4A72C] text-[#D4A72C]">
                  <Leaf className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-[#F1D477]">
                    {selectedIngredient.name}
                  </h3>
                  {selectedIngredient.urduName && (
                    <span className="text-xs text-[#D4A72C] font-semibold">
                      {selectedIngredient.urduName} (Traditional Pakistani Botanical)
                    </span>
                  )}
                </div>
              </div>

              <p className="text-sm text-[#F5F1E6] leading-relaxed">
                {selectedIngredient.fullDesc}
              </p>

              <div>
                <h4 className="text-xs font-bold text-[#F1D477] uppercase tracking-wider mb-2">Key Hair Benefits:</h4>
                <div className="space-y-1.5">
                  {selectedIngredient.benefits.map((b, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-[#B9B5A8]">
                      <CheckCircle2 className="w-4 h-4 text-[#536B32] shrink-0" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setSelectedIngredient(null)}
                className="w-full btn-zarvique-gold py-2.5 text-xs font-bold uppercase tracking-wider mt-4"
              >
                Close Ingredient Info
              </button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
