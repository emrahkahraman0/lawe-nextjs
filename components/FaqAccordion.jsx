'use client';
import { useState } from 'react';

const faqData = [
  {
    q: 'Ilk danismanlik gorusmesi ucretli mi?',
    a: 'Ilk on degerlendirme gorusmemiz 30 dakika boyunca ucretsizdir.'
  },
  {
    q: 'Dava surecleri ortalama ne kadar surer?',
    a: 'Davanin turune ve mahkeme yogunluguna gore degismekle birlikte her asamada duzenli raporlama yapilir.'
  },
  {
    q: 'Sehir disindan veya yurt disindan temsil sagliyor musunuz?',
    a: 'Evet, vekaletname ile Turkiye genelinde ve uluslararasi sureclerde temsil sagliyoruz.'
  }
];

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="faq-list">
      {faqData.map((item, index) => (
        <div className="faq-item" key={index}>
          <button
            className="faq-question"
            onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
          >
            {item.q}
            <i className={`fa-solid ${openIndex === index ? 'fa-minus' : 'fa-plus'}`}></i>
          </button>
          {openIndex === index && (
            <div className="faq-answer">{item.a}</div>
          )}
        </div>
      ))}
    </div>
  );
}
