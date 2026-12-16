import React from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface HomeFaqSchemaProps {
  lang: 'en' | 'ru' | 'es';
}

const SECTION_COPY: Record<
  'en' | 'ru' | 'es',
  { badge: string; title: string; subtitle: string }
> = {
  en: {
    badge: 'FAQ',
    title: 'Frequently Asked Questions',
    subtitle: 'Clear answers on Florida mortgages, condo HOA laws, remote closings, and service areas.',
  },
  ru: {
    badge: 'Частые вопросы',
    title: 'Ответы на главные вопросы покупателей',
    subtitle: 'Коротко и по делу об ипотеке без SSN, законах HOA/SIRS, удалённых сделках и районах работы.',
  },
  es: {
    badge: 'Preguntas frecuentes',
    title: 'Preguntas Frecuentes sobre Comprar en Florida',
    subtitle: 'Respuestas claras sobre hipotecas sin SSN, leyes de condominios (SB 4-D / SIRS) y cierre remoto.',
  },
};

const FAQ_DATA: Record<'en' | 'ru' | 'es', { q: string; a: string }[]> = {
  en: [
    {
      q: 'Can a foreign national buy real estate in Miami or Florida without a US Social Security Number (SSN)?',
      a: 'Yes. Foreign nationals can buy Florida real estate either in cash or with a Non-QM Foreign National mortgage without a US SSN or US credit score. Typical lender requirements include a 30–35% down payment, a valid passport, a bank reference letter, CPA income verification, and 6–12 months of PITI reserves.',
    },
    {
      q: 'What should I check before buying a condominium in Miami under Florida SB 4-D and SIRS laws?',
      a: 'For Florida condo buildings 3 stories or higher, review the Milestone Inspection report (required at 30 years, or 25 years near the coast), the Structural Integrity Reserve Study (SIRS), the current HOA budget, and 12 months of Board Meeting Minutes. Florida Statutes §718.503 also gives resale condo buyers 3 business days after receiving condo documents to cancel with a 100% escrow refund.',
    },
    {
      q: 'Can I close on a Florida property remotely without flying to Miami?',
      a: 'Yes. Florida law permits remote closings via Remote Online Notarization (RON) through a licensed Florida title company, signing at a US Embassy/Consulate abroad, or using a lender-approved Power of Attorney (POA).',
    },
    {
      q: 'Which areas of South Florida does Elena Stazhkova serve?',
      a: 'Licensed Florida realtor Elena Stazhkova (License #3352133, Big Data Realty) serves Miami, Sunny Isles Beach, Aventura, Brickell, Hallandale Beach, Hollywood, and Fort Lauderdale, assisting buyers and investors in English, Russian, and Spanish.',
    },
  ],
  ru: [
    {
      q: 'Может ли иностранец купить недвижимость в Майами и Флориде в ипотеку без SSN?',
      a: 'Да. Иностранные граждане могут купить жильё во Флориде за наличные или по программе Non-QM Foreign National Mortgage без SSN и американской кредитной истории. Обычно требуется первоначальный взнос 30–35%, загранпаспорт, рекомендательное письмо из банка, справка о доходах от бухгалтера (CPA) и резервы на 6–12 месяцев платежей PITI.',
    },
    {
      q: 'Что нужно проверить при покупке квартиры (кондоминиума) в Майами по законам SB 4-D и SIRS?',
      a: 'Для зданий от 3 этажей необходимо проверить отчёт Milestone Inspection (30 лет или 25 лет у побережья), исследование резервов SIRS, бюджет HOA и протоколы собраний совета за 12 месяцев. По закону Флориды (§718.503) у покупателя вторичного кондо есть 3 рабочих дня после получения документов на расторжение сделки со 100% возвратом депозита.',
    },
    {
      q: 'Можно ли закрыть сделку с недвижимостью во Флориде удалённо, не прилетая в США?',
      a: 'Да. Законодательство Флориды позволяет полностью дистанционное закрытие сделки через онлайн-нотариат (Remote Online Notarization — RON) с лицензированной титульной компанией, подписание в консульстве США либо по доверенности (POA).',
    },
    {
      q: 'В каких районах Южной Флориды работает риелтор Елена Стажкова?',
      a: 'Лицензированный риелтор Флориды Елена Стажкова (лицензия #3352133, Big Data Realty) работает в Майами, Sunny Isles Beach, Aventura, Brickell, Hallandale Beach, Hollywood и Fort Lauderdale, сопровождая сделки на русском, английском и испанском языках.',
    },
  ],
  es: [
    {
      q: '¿Puede un extranjero comprar una propiedad en Miami o Florida con hipoteca sin SSN?',
      a: 'Sí. Los compradores extranjeros pueden financiar propiedades en Florida mediante préstamos Non-QM Foreign National sin Seguro Social (SSN) ni historial crediticio en EE. UU. Normalmente se requiere una cuota inicial del 30–35%, pasaporte vigente, carta de referencia bancaria, carta de ingresos de contador (CPA) y reservas de 6 a 12 meses de PITI.',
    },
    {
      q: '¿Qué debo revisar antes de comprar un condominio en Miami según las leyes SB 4-D y SIRS?',
      a: 'En edificios de 3 pisos o más, debe revisar el informe de Milestone Inspection (30 años o 25 años cerca de la costa), el estudio de reservas SIRS, el presupuesto de la HOA y las actas de la junta de los últimos 12 meses. El Estatuto de Florida §718.503 otorga 3 días hábiles tras recibir los documentos para cancelar con reembolso del 100% del depósito.',
    },
    {
      q: '¿Es posible cerrar la compra de una propiedad en Florida a distancia sin viajar a Miami?',
      a: 'Sí. La ley de Florida autoriza cierres remotos mediante Remote Online Notarization (RON) con una compañía de títulos licenciada, firma ante un Consulado o Embajada de EE. UU., o mediante un Poder Notarial (POA) aprobado.',
    },
    {
      q: '¿En qué zonas del sur de Florida trabaja la agente inmobiliaria Elena Stazhkova?',
      a: 'La agente licenciada en Florida Elena Stazhkova (Licencia #3352133, Big Data Realty) atiende Miami, Sunny Isles Beach, Aventura, Brickell, Hallandale Beach, Hollywood y Fort Lauderdale en español, inglés y ruso.',
    },
  ],
};

export default function HomeFaqSchema({ lang }: HomeFaqSchemaProps) {
  const items = FAQ_DATA[lang];
  const copy = SECTION_COPY[lang];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <section id="faq" className="py-14 sm:py-20 bg-white border-t border-gray-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            {copy.badge}
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#31312c] tracking-tight">
            {copy.title}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-gray-600 font-light max-w-2xl mx-auto">
            {copy.subtitle}
          </p>
        </div>

        <div className="space-y-3.5">
          {items.map((item, idx) => (
            <details
              key={idx}
              className="group rounded-2xl border border-gray-200 bg-[#f7fbfc]/60 open:bg-white open:border-emerald-300 open:shadow-md transition-all"
            >
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none px-5 sm:px-6 py-4 sm:py-5 text-left font-bold text-sm sm:text-base text-[#31312c] select-none [&::-webkit-details-marker]:hidden">
                <span>{item.q}</span>
                <ChevronDown className="w-5 h-5 text-emerald-600 shrink-0 transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <div className="px-5 sm:px-6 pb-5 pt-0 text-sm sm:text-base text-gray-700 font-light leading-relaxed border-t border-gray-100/80 mt-1 pt-3.5">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
