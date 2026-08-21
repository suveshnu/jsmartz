import React, { useState } from 'react';
import { X, Ruler, CheckCircle } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const SizeGuideModal: React.FC = () => {
  const { isSizeGuideOpen, closeSizeGuide } = useShop();
  const [unit, setUnit] = useState<'in' | 'cm'>('in');
  const [activeTab, setActiveTab] = useState<'shirts' | 'suits' | 'trousers'>('shirts');

  if (!isSizeGuideOpen) return null;

  const sizeData = {
    shirts: [
      { size: 'S', chest: unit === 'in' ? '38' : '96', shoulder: unit === 'in' ? '17.5' : '44.5', length: unit === 'in' ? '29' : '73.5', collar: unit === 'in' ? '15.0' : '38' },
      { size: 'M', chest: unit === 'in' ? '40' : '101.5', shoulder: unit === 'in' ? '18.0' : '45.7', length: unit === 'in' ? '29.5' : '75', collar: unit === 'in' ? '15.5' : '39.5' },
      { size: 'L', chest: unit === 'in' ? '42' : '106.5', shoulder: unit === 'in' ? '18.5' : '47.0', length: unit === 'in' ? '30' : '76', collar: unit === 'in' ? '16.0' : '41' },
      { size: 'XL', chest: unit === 'in' ? '44' : '112', shoulder: unit === 'in' ? '19.0' : '48.3', length: unit === 'in' ? '30.5' : '77.5', collar: unit === 'in' ? '16.5' : '42' },
      { size: 'XXL', chest: unit === 'in' ? '46' : '117', shoulder: unit === 'in' ? '19.5' : '49.5', length: unit === 'in' ? '31' : '79', collar: unit === 'in' ? '17.0' : '43' },
      { size: 'XXXL', chest: unit === 'in' ? '48' : '122', shoulder: unit === 'in' ? '20.0' : '50.8', length: unit === 'in' ? '31.5' : '80', collar: unit === 'in' ? '17.5' : '44.5' },
    ],
    suits: [
      { size: 'S (38)', chest: unit === 'in' ? '38-39' : '96-99', shoulder: unit === 'in' ? '17.8' : '45.2', jacketLength: unit === 'in' ? '29.5' : '75', waist: unit === 'in' ? '32' : '81' },
      { size: 'M (40)', chest: unit === 'in' ? '40-41' : '101-104', shoulder: unit === 'in' ? '18.3' : '46.5', jacketLength: unit === 'in' ? '30.0' : '76', waist: unit === 'in' ? '34' : '86' },
      { size: 'L (42)', chest: unit === 'in' ? '42-43' : '106-109', shoulder: unit === 'in' ? '18.8' : '47.8', jacketLength: unit === 'in' ? '30.5' : '77.5', waist: unit === 'in' ? '36' : '91.5' },
      { size: 'XL (44)', chest: unit === 'in' ? '44-45' : '112-115', shoulder: unit === 'in' ? '19.3' : '49.0', jacketLength: unit === 'in' ? '31.0' : '78.5', waist: unit === 'in' ? '38' : '96.5' },
      { size: 'XXL (46)', chest: unit === 'in' ? '46-47' : '117-120', shoulder: unit === 'in' ? '19.8' : '50.3', jacketLength: unit === 'in' ? '31.5' : '80', waist: unit === 'in' ? '40' : '101.5' },
      { size: 'XXXL (48)', chest: unit === 'in' ? '48-50' : '122-127', shoulder: unit === 'in' ? '20.3' : '51.5', jacketLength: unit === 'in' ? '32.0' : '81.5', waist: unit === 'in' ? '42' : '106.5' },
    ],
    trousers: [
      { size: 'S (30)', waist: unit === 'in' ? '30-31' : '76-79', hips: unit === 'in' ? '38' : '96.5', length: unit === 'in' ? '40' : '101.5', thigh: unit === 'in' ? '24' : '61' },
      { size: 'M (32)', waist: unit === 'in' ? '32-33' : '81-84', hips: unit === 'in' ? '40' : '101.5', length: unit === 'in' ? '40.5' : '103', thigh: unit === 'in' ? '25' : '63.5' },
      { size: 'L (34)', waist: unit === 'in' ? '34-35' : '86-89', hips: unit === 'in' ? '42' : '106.5', length: unit === 'in' ? '41' : '104', thigh: unit === 'in' ? '26' : '66' },
      { size: 'XL (36)', waist: unit === 'in' ? '36-37' : '91-94', hips: unit === 'in' ? '44' : '112', length: unit === 'in' ? '41.5' : '105.5', thigh: unit === 'in' ? '27' : '68.5' },
      { size: 'XXL (38)', waist: unit === 'in' ? '38-39' : '96-99', hips: unit === 'in' ? '46' : '117', length: unit === 'in' ? '42' : '106.5', thigh: unit === 'in' ? '28' : '71' },
      { size: 'XXXL (40)', waist: unit === 'in' ? '40-42' : '101-106', hips: unit === 'in' ? '48' : '122', length: unit === 'in' ? '42.5' : '108', thigh: unit === 'in' ? '29' : '73.5' },
    ],
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/60 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-3xl bg-white border border-stone-200 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 text-stone-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-stone-200 bg-stone-50">
          <div className="flex items-center gap-2.5">
            <Ruler className="w-5 h-5 text-[#B89324]" />
            <h3 className="font-serif text-lg text-stone-950 uppercase tracking-widest font-bold">
              J SMARTZ Sartorial Size Guide
            </h3>
          </div>
          <button
            onClick={closeSizeGuide}
            className="text-stone-500 hover:text-stone-950 p-1.5 rounded-lg hover:bg-stone-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[75vh] overflow-y-auto space-y-6">
          {/* Controls: Category tabs + Unit switcher */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 bg-stone-100 p-1 rounded-lg border border-stone-200 w-full sm:w-auto">
              <button
                onClick={() => setActiveTab('shirts')}
                className={`px-4 py-1.5 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors flex-1 sm:flex-none ${
                  activeTab === 'shirts'
                    ? 'bg-stone-950 text-white font-bold shadow-sm'
                    : 'text-stone-600 hover:text-stone-950'
                }`}
              >
                Shirts & Polos
              </button>
              <button
                onClick={() => setActiveTab('suits')}
                className={`px-4 py-1.5 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors flex-1 sm:flex-none ${
                  activeTab === 'suits'
                    ? 'bg-stone-950 text-white font-bold shadow-sm'
                    : 'text-stone-600 hover:text-stone-950'
                }`}
              >
                Suits & Blazers
              </button>
              <button
                onClick={() => setActiveTab('trousers')}
                className={`px-4 py-1.5 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors flex-1 sm:flex-none ${
                  activeTab === 'trousers'
                    ? 'bg-stone-950 text-white font-bold shadow-sm'
                    : 'text-stone-600 hover:text-stone-950'
                }`}
              >
                Trousers & Jeans
              </button>
            </div>

            {/* Unit Toggle */}
            <div className="flex items-center gap-2 text-xs font-semibold">
              <span className="text-stone-500">Unit:</span>
              <button
                onClick={() => setUnit('in')}
                className={`px-3 py-1 rounded border text-xs font-mono transition-colors ${
                  unit === 'in'
                    ? 'bg-stone-950 text-white border-stone-950 font-bold'
                    : 'border-stone-200 text-stone-600 hover:text-stone-900'
                }`}
              >
                Inches (in)
              </button>
              <button
                onClick={() => setUnit('cm')}
                className={`px-3 py-1 rounded border text-xs font-mono transition-colors ${
                  unit === 'cm'
                    ? 'bg-stone-950 text-white border-stone-950 font-bold'
                    : 'border-stone-200 text-stone-600 hover:text-stone-900'
                }`}
              >
                Centimeters (cm)
              </button>
            </div>
          </div>

          {/* Measurements Table */}
          <div className="overflow-x-auto rounded-lg border border-stone-200 shadow-sm">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-50 text-stone-900 uppercase tracking-wider font-semibold border-b border-stone-200">
                {activeTab === 'shirts' && (
                  <tr>
                    <th className="p-3.5">Standard Size</th>
                    <th className="p-3.5">Chest ({unit})</th>
                    <th className="p-3.5">Shoulder ({unit})</th>
                    <th className="p-3.5">Length ({unit})</th>
                    <th className="p-3.5">Collar ({unit})</th>
                  </tr>
                )}
                {activeTab === 'suits' && (
                  <tr>
                    <th className="p-3.5">Suit Size</th>
                    <th className="p-3.5">Chest ({unit})</th>
                    <th className="p-3.5">Shoulder ({unit})</th>
                    <th className="p-3.5">Jacket Length ({unit})</th>
                    <th className="p-3.5">Trouser Waist ({unit})</th>
                  </tr>
                )}
                {activeTab === 'trousers' && (
                  <tr>
                    <th className="p-3.5">Size / Waist</th>
                    <th className="p-3.5">Waist ({unit})</th>
                    <th className="p-3.5">Hips ({unit})</th>
                    <th className="p-3.5">Outseam Length ({unit})</th>
                    <th className="p-3.5">Thigh Width ({unit})</th>
                  </tr>
                )}
              </thead>
              <tbody className="divide-y divide-stone-100 bg-white font-mono text-stone-800">
                {activeTab === 'shirts' &&
                  sizeData.shirts.map((row) => (
                    <tr key={row.size} className="hover:bg-stone-50 transition-colors">
                      <td className="p-3.5 font-bold text-stone-950 font-sans">{row.size}</td>
                      <td className="p-3.5">{row.chest}</td>
                      <td className="p-3.5">{row.shoulder}</td>
                      <td className="p-3.5">{row.length}</td>
                      <td className="p-3.5">{row.collar}</td>
                    </tr>
                  ))}
                {activeTab === 'suits' &&
                  sizeData.suits.map((row) => (
                    <tr key={row.size} className="hover:bg-stone-50 transition-colors">
                      <td className="p-3.5 font-bold text-stone-950 font-sans">{row.size}</td>
                      <td className="p-3.5">{row.chest}</td>
                      <td className="p-3.5">{row.shoulder}</td>
                      <td className="p-3.5">{row.jacketLength}</td>
                      <td className="p-3.5">{row.waist}</td>
                    </tr>
                  ))}
                {activeTab === 'trousers' &&
                  sizeData.trousers.map((row) => (
                    <tr key={row.size} className="hover:bg-stone-50 transition-colors">
                      <td className="p-3.5 font-bold text-stone-950 font-sans">{row.size}</td>
                      <td className="p-3.5">{row.waist}</td>
                      <td className="p-3.5">{row.hips}</td>
                      <td className="p-3.5">{row.length}</td>
                      <td className="p-3.5">{row.thigh}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>

          {/* Measuring Instructions */}
          <div className="bg-stone-50 border border-stone-200 rounded-lg p-4 space-y-2">
            <h4 className="text-xs font-serif uppercase tracking-widest text-[#8C6D14] font-bold flex items-center gap-1.5">
              <CheckCircle className="w-3.5 h-3.5" /> How to Measure for J SMARTZ Tailoring
            </h4>
            <ul className="text-[11px] text-stone-600 space-y-1 leading-relaxed">
              <li>• <strong>Chest</strong>: Measure under your arms around the fullest part of your chest, keeping tape horizontal.</li>
              <li>• <strong>Shoulder</strong>: Measure from the tip of one shoulder bone across the back to the other tip.</li>
              <li>• <strong>Waist</strong>: Measure around your natural waistline where you comfortably wear tailored trousers.</li>
              <li>• <em>Between sizes?</em> For tailored slim fits, we recommend ordering one size up.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
