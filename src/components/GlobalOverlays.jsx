import React from 'react';
import styles from '../styles/components/Chrome.module.css';

const markup = `
  <div id="ebook-modal" class="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 hidden flex items-center justify-center p-4">
    <div class="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] flex flex-col hc-bg border border-slate-200">
      <button onclick="closeEbookModal()" class="absolute top-5 right-5 text-slate-400 hover:text-slate-700 p-2 rounded-full hover:bg-slate-100 transition">
        <i data-lucide="x" class="w-6 h-6"></i>
      </button>
      <div id="ebook-modal-content" class="overflow-y-auto pr-2 space-y-6">
        <!-- Injected dynamically -->
      </div>
    </div>
  </div>

  <div id="stage-modal" class="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 hidden flex items-center justify-center p-3 sm:p-6">
    <div class="bg-white rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[95vh] flex flex-col hc-bg border border-slate-200 overflow-hidden">
      <button onclick="closeStageModal()" class="absolute top-5 right-5 text-slate-400 hover:text-slate-700 p-2 rounded-full hover:bg-slate-100 transition z-10">
        <i data-lucide="x" class="w-6 h-6"></i>
      </button>
      <div id="stage-modal-content" class="overflow-y-auto pr-1 space-y-6">
        <!-- Injected dynamically -->
      </div>
    </div>
  </div>

  <div id="toast" class="fixed bottom-6 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white px-6 py-3.5 rounded-2xl shadow-2xl border border-slate-800 transition-all duration-300 opacity-0 translate-y-12 z-50 flex items-center space-x-3 pointer-events-none">
    <i data-lucide="check-circle-2" id="toast-icon" class="w-5 h-5 text-emerald-400"></i>
    <span id="toast-message" class="text-sm font-semibold">Operação realizada com sucesso!</span>
  </div>
`;

export default function GlobalOverlays() {
  return <div className={styles.chrome} dangerouslySetInnerHTML={{ __html: markup }} />;
}
